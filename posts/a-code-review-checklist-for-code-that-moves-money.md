---
title: "A code review checklist for code that moves money"
description: "Bugs in money code rarely crash. They pass the tests and the review, then pay someone twice or lose a cent. Twelve questions I keep for pull requests that move money, with Go and Postgres examples and fixes."
keywords: ["code-review", "fintech", "golang", "postgres"]
createdAt: "2026-12-07T08:11:46.000000Z"
updatedAt: "2026-12-07T08:11:46.000000Z"
---

# Twelve questions for pull requests that move money.

Here's a function that pays a marketplace seller. It runs when the seller taps "Pay out now", inside the HTTP handler, and a background job retries every payout marked as failed.

```go
func (s *Service) PayOut(ctx context.Context, p Payout) error {
	err := s.bank.Transfer(ctx, bank.TransferRequest{
		Reference: uuid.NewString(),
		IBAN:      p.SellerIBAN,
		Amount:    p.Amount, // decimal.Decimal
		Currency:  p.Currency,
	})
	if err != nil {
		return errors.Join(err, s.store.MarkFailed(ctx, p.ID, err))
	}
	return s.store.MarkPaid(ctx, p.ID)
}
```

It compiles, and the tests pass because the bank is mocked. Before you scroll, give it thirty seconds: how many ways can this pay the same seller twice?

I'll come back to the answer at the end. First, why I bother with a list at all.

Bugs in money code have a particular shape. They don't crash and they don't throw, so nothing pages you. They pass review because every line is reasonable on its own, and the defect sits somewhere between two calls, two requests or two copies of the same formula. You find them a week later in a reconciliation report, or in a support ticket from someone who got paid twice and, unusually, wants to tell you.

I work in fintech, on savings products, and a good part of my week goes to reviewing pull requests like this one. At some point I stopped trusting myself to spot these bugs by reading, and started asking the same questions every time. There are twelve: eight that need a story, and four that fit in a paragraph. The code and the scenarios below are invented, in Go and Postgres, and money is always a `decimal.Decimal` from [shopspring/decimal](https://github.com/shopspring/decimal), never a float.

## 1. When the call times out, what does the code believe happened?

A call to another system has three outcomes, not two: yes, no, and I don't know. A timeout is the third one. The request may never have reached the bank. It may have reached it and failed. Or the bank executed it and the response got lost on the way back. From your side, those three look exactly the same.

The function above turns "I don't know" into "no". It marks the payout as failed, the retry job picks it up, and if the first transfer actually went through, the seller gets paid twice. The mirror image is just as bad: code that treats every timeout as success marks payouts as paid when the money never left, and you find out when the seller does.

The fix is to keep the third state:

```go
err := s.bank.Transfer(ctx, req)
switch {
case err == nil:
	return s.store.MarkPaid(ctx, p.ID)
case bank.IsRejected(err): // the bank answered, and the answer was no
	return errors.Join(err, s.store.MarkFailed(ctx, p.ID, err))
default: // timeout, 5xx, reset connection: the money may have moved
	return errors.Join(err, s.store.MarkUnknown(ctx, p.ID, err))
}
```

Nothing retries an unknown payout blindly. A reconciler asks the bank for the transfer by its reference, which only works if the reference is stable (question 2), and sets the status from the answer. If the bank has no record of it, wait out its processing window, then resend with the same reference, never a new one. That's the mindset I want in every review of this kind of code: **the payout status in your database is only your best guess about the bank's books, and when the two disagree, the bank is right.**

There's a second, quieter problem in the original: `ctx`. It's the HTTP request's context, and Go cancels it when the client's connection closes. A seller who taps the button and closes the app can cancel your call to the bank halfway through, and the status write after it dies too. Now you're in "I don't know" territory again, on purpose. Money side effects, and the status writes that follow them, shouldn't die with the request. Give them their own deadline with `context.WithoutCancel(ctx)` plus a timeout, or better, let the handler only record the payout and have a worker move the money.

**What to look for in the diff:** every `if err != nil` after a call that moves money. Ask which errors there really mean "no".

## 2. Would the other side recognise a retry?

Even with the third state, something will retry this transfer: a reconciler, a job, a user tapping twice. The bank can only treat a retry as a retry if its API deduplicates on a key and the retry carries the same key as the first attempt. Check that it does: a payment reference that only shows up on the seller's statement isn't an idempotency key. In the original, `Reference: uuid.NewString()` produces a fresh one every time the function runs, so every retry looks like a brand-new payment.

The key has to exist before the first attempt and survive a crash. Generating it once and saving it with the payout works. Generating it inside the code that retries doesn't. Often you don't need a new value at all: the payout's own ID will do, and if one payout makes several transfers, you can derive a key per leg:

```go
var payoutNS = uuid.MustParse("0b3c2a8e-5d4f-4c1e-9a7b-2f6d8e1c3b5a")

feeRef := uuid.NewSHA1(payoutNS, []byte(p.ID+":fee")).String()
netRef := uuid.NewSHA1(payoutNS, []byte(p.ID+":net")).String()
```

The same payout and leg give the same key on any machine and after any restart, until the bank says a definite no. If the seller then fixes their IBAN, that's a new attempt and needs a new key, so add an attempt number that only goes up after a confirmed rejection. And once FAILED means "the bank said no", the retry job from the opening should stop retrying it.

Then ask the follow-up question that rarely comes up in review: what does the other side do when a key comes back with a different amount? [Stripe](https://docs.stripe.com/api/idempotent_requests), for example, compares the parameters of a repeated request with the original and returns an error if they differ. If you run the receiving end yourself, do the same. Replaying the old response to a different body hides the caller's bug, while an error makes it visible on the first try.

Keys also expire. Stripe's v1 API may prune a key once it's 24 hours old, and a request that reuses it after that is treated as new. A retry that can arrive later than the other side's window needs a lookup first, not a resend.

**What to look for:** `uuid.New`, random strings or `time.Now()` inside a function that can run twice for the same payment.

## 3. Where does this timeout number come from?

Ask a team where a timeout number came from, and the honest answer is usually "it was in the example" or "everything else uses 30 seconds". Either way, timeouts go wrong in three directions.

**None at all.** `http.Client` has no overall timeout by default. If the provider accepts the connection and then goes quiet, the call waits as long as the connection stays open, and so does everything behind it.

**Too short.** Say an identity check at a verification vendor takes thirty seconds on a normal day and three minutes when their queue is busy, and your timeout is a minute. On a busy day every attempt times out, and every retry starts a brand-new check. You pay for each one, the vendor opens a new case for each one, and the customer waits longer than if you had just waited.

**Retrying what will never succeed.** An expired passport doesn't renew itself on the fifth attempt. Temporal's default activity retry policy has no attempt limit, so unless you tell it which errors are permanent, it will keep retrying, politely and with backoff, while nothing alerts.

```go
httpClient := &http.Client{Timeout: 10 * time.Second} // p99 is ~1s, slow days ~4s

ao := workflow.ActivityOptions{
	StartToCloseTimeout: 5 * time.Minute,  // a check takes up to 3 min when the vendor is busy
	HeartbeatTimeout:    30 * time.Second, // the activity calls RecordHeartbeat while it polls
	RetryPolicy: &temporal.RetryPolicy{
		MaximumAttempts:        10,
		NonRetryableErrorTypes: []string{"DocumentExpired", "CountryNotSupported"},
	},
}
```

Two details make that block work. The error types are matched by name, so the activity has to return `temporal.NewApplicationError("document expired", "DocumentExpired")`. A plain `errors.New` sentinel, or anything wrapped with `fmt.Errorf("...: %w")`, won't match and gets retried anyway. And a heartbeat timeout only helps if the activity really heartbeats: one stuck inside a single long HTTP call can't, so after 30 seconds the server times it out and starts another attempt while the first call is still running, which is the "too short" problem all over again, with two checks in flight at once.

The comments in that block matter more than the numbers. Every timeout is a guess about how slow someone else's system can get, so make it an educated one: measure first, and leave the measurement next to the number, so the next reviewer can check it.

**What to look for:** a timeout with no comment saying where it came from, and a retry policy with no list of errors that should stop it.

## 4. Is "only once" a claim, or a check?

A promo code can be redeemed once. Here's the obvious way to write that:

```sql
SELECT redeemed_at FROM coupons WHERE code = $1;   -- NULL, so not used yet
-- ...the application credits the wallet...
UPDATE coupons SET redeemed_at = now(), redeemed_by = $2 WHERE code = $1;
```

Two requests arrive at the same moment, from a double tap or two phones. Both read `NULL`, both credit the wallet, both write `redeemed_at`. The coupon was redeemed once, according to the table, and paid twice, according to the wallet.

Checking first and writing later leaves a gap between the two, and anything can happen in that gap. Make the check and the write one statement, so the database decides who wins:

```sql
UPDATE coupons
SET    redeemed_at = now(), redeemed_by = $2
WHERE  code = $1 AND redeemed_at IS NULL
RETURNING amount;
```

Only the caller that gets a row back credits the wallet. Under Postgres's default isolation level, the second `UPDATE` waits until the first transaction commits, re-checks the `WHERE` clause against the updated row, and matches nothing. If the first one rolls back instead, the second one wins, which is what you want. Do the credit in the same transaction if the wallet lives in the same database. If it doesn't, write the credit to an outbox in the same transaction and let a worker apply it with an idempotency key derived from the redemption: the coupon code, plus the customer if codes are per customer. That's questions 2 and 5 together. Calling the wallet directly after the commit leaves a gap where a crash marks the coupon used and credits nobody.

And when a constraint can express the rule, prefer it. A redemptions table with a unique index on `coupon_id` for a single-use code, or on `(coupon_id, user_id)` for once per customer, keeps working in code you haven't written yet.

**What to look for:** a read, an `if`, then a write, with anything in between.

## 5. Does anything leave the building before the money is final?

```go
func (s *Service) RequestPayout(ctx context.Context, p Payout) error {
	if err := s.store.Insert(ctx, p); err != nil {
		return err
	}
	s.events.Publish(ctx, PayoutSent{ID: p.ID, Amount: p.Amount}) // consumers act now
	return s.bank.Submit(ctx, p) // settles tomorrow, and may be rejected
}
```

The moment `PayoutSent` goes out, other systems act on it. Notifications email the seller that the money is on its way. Accounting books it. Analytics counts it. Tomorrow the bank rejects the payout because the IBAN is wrong, and now three systems believe something that didn't happen, and none of them is going to un-believe it on its own.

**An event is a promise that other systems will act on.** Publish it only once you can keep it. Name events after what happened: `PayoutRequested` now, `PayoutSettled` when the bank confirms. Publish from the code that records the settlement, and do it through a transactional outbox: write the event to a table in the same transaction as the state change, and let a relay deliver it. An outbox delivers at least once, so consumers deduplicate by event ID.

Limits have the same problem. Say sellers can withdraw up to 5,000 a day, and the code adds each request to today's total. The bank rejects a 4,000 payout an hour later, nothing subtracts it, and the seller can't withdraw the money they actually have until tomorrow. Decide on purpose when a limit is used up and when it's given back, and give it back on the rejection.

**What to look for:** `Publish`, `Send`, `Increment` or `Notify` above the line where the money becomes final.

## 6. How many places compute this number?

The marketplace takes a 15% fee when a seller cashes out, and the monthly statement lists every fee again. Two files, written months apart by different people, both using decimals:

```go
// cashout.go
func cashOutFee(amount, rate decimal.Decimal) decimal.Decimal {
	return amount.Mul(rate).Round(2)
}

// statement.go
func statementFee(amount, rate decimal.Decimal) decimal.Decimal {
	return amount.Mul(rate).RoundBank(2)
}
```

Both round to the cent, and both look right. For a cash-out of 11.10, the fee is exactly 1.665. shopspring's `Round` takes halves away from zero and charges 1.67. `RoundBank` takes halves to the nearest even digit, so the statement says 1.66. The seller was charged one number and shown another. It's a cent, the size of difference nobody notices until a reconciliation job adds up a few hundred thousand of them.

Either rounding mode would be fine on its own. The trouble is that the same fee is calculated in two places, and the two copies had a whole year to drift apart. Put a float in one of them and it gets worse: 11.10 × 0.15 × 100 in binary floating point is 166.49999999999997, so even "round half up" quietly lands on 1.66.

So: one function, decimal maths, a rounding mode chosen on purpose and written down, and every screen, statement and charge calling that function. A test that runs the charge and the statement on the same inputs and expects the same output keeps it that way.

**What to look for:** arithmetic on money in a file that isn't the one place that's supposed to do it.

## 7. Whose calendar is this date on?

An invoice is due 14 days after it's issued:

```go
due := inv.IssuedAt.UTC().Truncate(24 * time.Hour).AddDate(0, 0, 14)
```

A customer in New York gets an invoice at 20:00 on 7 December that says "payment due within 14 days". In UTC that's already 01:00 on 8 December, so the code puts the deadline at midnight UTC on 22 December, which is 19:00 on the 21st in New York. The customer counts 14 days, pays after dinner on the 21st and gets a late fee.

The tempting fix changes nothing, and hides that it changed nothing:

```go
due := inv.IssuedAt.In(newYork).Truncate(24 * time.Hour).AddDate(0, 0, 14)
```

`Truncate` works on absolute time since the zero time, not on the clock face of the location. In New York it returns 19:00 on 7 December, still UTC midnight, just printed in local time, so the deadline is exactly the same instant as before. What you want is the calendar date in the customer's zone, then calendar maths on that date:

```go
loc, err := time.LoadLocation(inv.CustomerTimeZone) // "America/New_York", copied onto the invoice when it's issued
if err != nil {
	return err
}
local := inv.IssuedAt.In(loc)
due := time.Date(local.Year(), local.Month(), local.Day()+14, 0, 0, 0, 0, loc)
```

Then treat the result as a date, not an instant. "Due on 21 December" means until the end of that day in New York, so a late-fee check that compares the payment time with midnight at the start of the 21st has the same bug as before, one step later. Compare the due date with the payment's local date instead. (In zones that switch to daylight saving at midnight, such as America/Santiago, that midnight doesn't even exist on the switch day, and `time.Date` quietly hands back 23:00 the day before. One more reason to keep dates as dates.)

Whose zone it is, is a product decision, and it differs by date: an invoice is due in the customer's day, a bank's cut-off happens in the bank's. Decide it on purpose and store it with the record. And if another system already owns the date, like the billing provider, read it from there. Recompute it yourself and sooner or later your date and the one on the customer's invoice will disagree.

**What to look for:** `Truncate(24 * time.Hour)`, `.UTC()` right before a date is taken, and due dates compared as timestamps.

## 8. Can this column still be empty when the query runs?

A savings app shows "Saved this month" on the home screen:

```sql
SELECT COALESCE(SUM(amount), 0)
FROM   top_ups
WHERE  account_id = $1
AND    settled_at >= $2;  -- the 1st of the month, in the customer's zone (question 7)
```

A customer tops up 200 from their card on the 1st. The card network confirms the payment a day or two later, and only then does `settled_at` get a value. Until that moment it's `NULL`.

SQL doesn't read `NULL` as "empty" or as zero. It reads it as "unknown". Is an unknown date later than the 1st? Unknown. `WHERE` keeps only the rows where the answer is a clear yes, so the top-up quietly drops out of the sum. The money has already left the customer's card, and the app tells them they saved nothing this month. The support ticket that follows reads like this: "Where's the money, Lebowski?"

You won't catch this by staring at the SQL, because the SQL is fine. Look at the column in the `WHERE` and ask who fills it in, and when. Here the answer is "the card network, a day or two later", so every read before then sees `NULL`. Filter on something written together with the top-up, like `created_at`, leave out the ones that failed, and show the unsettled part as its own line, "200 on its way", rather than hiding it or counting it as settled.

Cashback shows the other `NULL` trap. Card purchases earn cashback, and when a purchase is refunded, its cashback is cancelled. Here's the cashback a customer gets to keep:

```sql
SELECT COALESCE(SUM(c.amount), 0)
FROM   cashback c
WHERE  c.customer_id = $1
AND    c.purchase_id NOT IN (SELECT purchase_id FROM refunds);
```

It works fine until support issues the first refund that isn't tied to a purchase, a goodwill refund with `purchase_id` left `NULL`. From that afternoon on, the query returns 0 for every customer. `x NOT IN (a, b, NULL)` asks "is x different from a, from b, and from something unknown?", and the last part never gets a yes. `NOT EXISTS` checks for a matching row instead, so a `NULL` in `refunds` doesn't hide anything:

```sql
SELECT COALESCE(SUM(c.amount), 0)
FROM   cashback c
WHERE  c.customer_id = $1
AND    NOT EXISTS (SELECT 1 FROM refunds r WHERE r.purchase_id = c.purchase_id);
```

**What to look for:** a filter on a column that another process fills in later, and `NOT IN` with a subquery.

## Four more, briefly.

**9. Does the code assume two decimal places?** `amount * 100` turns euros into cents, but the Japanese yen has no minor unit and the Kuwaiti dinar has three. A ¥1,000 payment sent to a provider as 100000 minor units is a hundred times too big. Take the exponent per currency from the ISO 4217 table, never from a constant.

**10. Can the refunds add up to more than the charge?** If each partial refund is checked against the original amount instead of what's left, three refunds of 40 go out on a charge of 100. Check against the remainder, in one atomic statement, the same way as question 4:

```sql
UPDATE charges
SET    refunded = refunded + $2
WHERE  id = $1 AND $2 > 0 AND refunded + $2 <= amount
RETURNING refunded;
```

No row back means the refund is rejected. A `CHECK (refunded BETWEEN 0 AND amount)` on the table backs it up for code that forgets.

**11. Is every page read sorted on a unique key?** `LIMIT`/`OFFSET` without `ORDER BY` returns rows in whatever order the database likes that day, so pages overlap and skip. Ordering by `created_at` alone isn't enough when a batch insert gives many rows the same timestamp. Use keyset pagination on `(created_at, id)`, and if rows can still be committing behind your cursor, as in an outbox relay, select by a status column instead.

**12. Does production wire it the way the test does?** A new HTTP route or event consumer passes its tests because the test builds its own router, and then answers 404 in production because nobody mounted it in `main`. Have at least one test that builds the app the way `main` does, and let the real router, not a copy of it, answer the request.

## How I actually use this.

I don't go through all twelve on every pull request. Most diffs touch one or two, and the diff itself tells you which:

| If the diff has... | Ask |
|---|---|
| a call to a bank, provider or another service | 1, 2, 3 |
| a flag, a counter or "only once" | 4 |
| an event, an email or a webhook | 5 |
| arithmetic on amounts | 6, 9 |
| a date | 7 |
| a filter, a sort or a new column | 8 |
| a refund or a reversal | 4, 10 |
| a loop over pages | 11 |
| a new route, consumer, job or activity | 12 |

Two habits help the list more than adding questions to it.

**Write the review comment as the fix you want.** A vague comment invites a broad change, and broad changes in money code are where new bugs come from. "Handle errors more carefully here" can mean anything. "On timeout, mark the payout UNKNOWN instead of FAILED" can only mean one thing.

**When a question catches the same bug twice, stop asking it.** If you've read my other posts, you know where this is going: turn it into something a machine checks: a unique index, a test that compares the statement with the charge, a linter. A rule on a wiki page works only while someone remembers it, and a check keeps working until someone deletes it. I wrote about doing that for Temporal in [the three things that bite in production](https://gozman.space/blog/temporal-workflows-in-golang-the-three-things-that-bite-in-production).

If you want something to paste into your pull request template:

1. On timeout, does the code believe "failed", "succeeded" or "unknown"? Unless the request provably never left, the answer is "unknown".
2. Does the other side deduplicate on a key, and is that key fixed before the first attempt, so every retry sends the same one?
3. Does every timeout come from a measured latency, and does the retry policy know which errors are permanent?
4. Is every "only once" one atomic statement or constraint, not a read followed by a write?
5. Is anything published, sent or counted before the money is final?
6. Is each amount computed in exactly one place, with decimals and an explicit rounding mode?
7. Is every calendar date computed in a deliberate zone, kept as a date, or read from the system that owns it?
8. Can a column this code filters on still be `NULL` when it runs? Who fills it in, and when?
9. Does the currency's minor unit come from ISO 4217, not from a hardcoded 100?
10. Is every refund checked against what's left of the charge, atomically?
11. Is every page read ordered on a unique key?
12. Is every new route, consumer or activity wired into the real app, not just the test?

## Back to the payout.

The function at the top has three bugs, and each one can end in a second transfer. It turns a timeout into "failed", so the retry job sends the money again (question 1). Every attempt carries a new reference, so the bank can't tell that second transfer from a new payment (question 2), which is why the first bug costs money instead of just noise. And it runs on the request's context (question 1 again): if the seller closes the app mid-call, the transfer can go through while the status write after it fails on the cancelled context, so the payout still looks unpaid and the button is still there. There's a fourth for free: two taps at once both pay, because nothing claims the payout before paying it (question 4).

If you found them all before scrolling, you didn't need this post. If you found one, you're in good company, and that's what the list is for.

If you'd rather practice on code than read about it, there's [a four-bug review game on my homepage](https://gozman.space/#review-game). You click the line you'd flag in review, and it tells you whether you'd have caught it.
