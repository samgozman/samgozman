export interface ReviewRound {
  brief: string
  sub: string
  code: string[]
  // 1-based line numbers that count as a catch.
  bug: number[]
  hint: string
  // Static, trusted HTML (<b>, <code>) rendered with v-html.
  why: string
}

export const reviewRounds: ReviewRound[] = [
  {
    brief: 'A refund was approved. Send the money back.',
    sub: 'This runs in a worker that retries on error.',
    code: [
      'func SendRefund(ctx context.Context, r Refund) error {',
      '    err := bank.Transfer(ctx, r.CustomerID, r.Amount)',
      '    if err != nil {',
      '        return err',
      '    }',
      '    return store.MarkRefunded(ctx, r.ID)',
      '}'
    ],
    bug: [2, 6],
    hint: 'Think about what the retry does if the last line fails.',
    why: '<b>Double refund.</b> If <code>MarkRefunded</code> fails after the transfer went through, the retry sends the money again. Give the transfer an idempotency key derived from the refund, so a retry finds the first transfer instead of making a second. When in doubt, under-pay and reconcile: a missing refund is a ticket, a double one is a loss.'
  },
  {
    brief: 'A 1.5% fee on every card payment.',
    sub: 'Runs for every payment, all day.',
    code: [
      'func CardFee(amount float64) float64 {',
      '    const rate = 0.015',
      '    return amount * rate',
      '}'
    ],
    bug: [1, 2, 3],
    hint: 'Look at the types before the maths.',
    why: "<b>Money in floats.</b> <code>float64</code> can't represent most decimal amounts exactly, and the error adds up across millions of payments. Keep money in integer minor units (or a decimal type), and round once, at a point the product has agreed on."
  },
  {
    brief: 'A monthly plan renews 30 days after sign-up. On what date?',
    sub: 'The customer signed up at 08:30 their time, in Tokyo (UTC+9).',
    code: [
      'func RenewalDate(s Subscription) time.Time {',
      '    started := s.CreatedAt // stored in UTC',
      '    y, m, day := started.Date()',
      '    return time.Date(y, m, day+30, 0, 0, 0, 0, time.UTC)',
      '}'
    ],
    bug: [3, 4],
    hint: 'What calendar day was it for the customer?',
    why: "<b>Off by one day.</b> 08:30 in Tokyo is 23:30 the previous day in UTC, so taking the calendar date in UTC starts the period a day early, and the plan renews a day before the customer expects. Take the date in the customer's time zone before doing calendar arithmetic."
  },
  {
    brief: 'Email every customer their monthly statement, page by page.',
    sub: 'New customers sign up while this runs.',
    code: [
      'for offset := 0; ; offset += pageSize {',
      '    rows, err := db.Query(ctx,',
      '        `SELECT id, email FROM customers',
      '         LIMIT $1 OFFSET $2`, pageSize, offset)',
      '    if err != nil { return err }',
      '    if !sendStatements(rows) { break }',
      '}'
    ],
    bug: [3, 4],
    hint: 'In what order does the database return those rows?',
    why: '<b>Pagination without an order.</b> Without <code>ORDER BY</code> the database may return rows in any order, so pages can overlap and skip customers, silently: someone gets two statements, someone gets none. Paginate on a stable key (keyset: <code>WHERE id &gt; $last ORDER BY id</code>), which also stays correct while new rows arrive.'
  },
  {
    brief: 'Withdraw 100 if the balance covers it.',
    sub: 'Two withdrawals from the same account can arrive at the same moment.',
    code: [
      'BEGIN;',
      'SELECT balance FROM accounts WHERE id = 42;  -- 500',
      '-- the app checks 500 >= 100, then writes 500 - 100',
      'UPDATE accounts SET balance = 400 WHERE id = 42;',
      'COMMIT;'
    ],
    bug: [2, 4],
    hint: 'What happens if two of these run at once?',
    why: '<b>Lost update.</b> Under the default isolation level, both transactions read 500 and both write 400: 200 goes out and only 100 is debited. Make the check and the write one statement, <code>UPDATE accounts SET balance = balance - 100 WHERE id = 42 AND balance &gt;= 100</code>, and look at the rows affected, or lock the row first with <code>SELECT ... FOR UPDATE</code>.'
  },
  {
    brief: 'Split a payment into equal instalments.',
    sub: '100.00 over three months, amounts in cents.',
    code: [
      'func Instalments(total int64, n int64) []int64 {',
      '    part := total / n',
      '    out := make([]int64, n)',
      '    for i := range out {',
      '        out[i] = part',
      '    }',
      '    return out',
      '}'
    ],
    bug: [2, 5],
    hint: 'Add the instalments back up.',
    why: '<b>The lost cent.</b> 10000 / 3 is 3333, and three of those make 9999: every uneven split loses money. Give the remainder to one instalment, usually the first or the last, and test the invariant that the parts always sum to the total.'
  },
  {
    brief: 'Charge monthly, on the same day as the first charge.',
    sub: 'The first charge was on 31 January.',
    code: ['func NextCharge(last time.Time) time.Time {', '    return last.AddDate(0, 1, 0)', '}'],
    bug: [2],
    hint: 'What date is 31 February?',
    why: '<b>Month-end overflow.</b> Go normalizes 31 February to 3 March (2 March in a leap year). February is skipped, and because each charge is computed from the last one, the billing day drifts to the 3rd for good. Clamp to the last day of the target month, and compute every charge from the original anchor date.'
  },
  {
    brief: 'Charge a card, retrying on network errors.',
    sub: 'The payment provider deduplicates requests by idempotency key.',
    code: [
      'for attempt := 0; attempt < 3; attempt++ {',
      '    key := uuid.NewString()',
      '    err = psp.Charge(ctx, card, amount, key)',
      '    if !isNetworkError(err) {',
      '        break',
      '    }',
      '}'
    ],
    bug: [2],
    hint: 'What does the provider see on the second attempt?',
    why: "<b>A new key per attempt.</b> A timeout doesn't mean the charge failed. With a fresh key the provider sees every retry as a new payment and can charge the card three times. Create the key once per payment, before the loop, and store it with the payment so a restarted process reuses it too."
  },
  {
    brief: 'Record a payment and tell the rest of the system.',
    sub: 'Another service emails a receipt when it sees the event.',
    code: [
      'tx, err := db.Begin(ctx)',
      'if err != nil { return err }',
      'defer tx.Rollback(ctx)',
      'if err := insertPayment(ctx, tx, p); err != nil { return err }',
      'bus.Publish(ctx, PaymentCreated{ID: p.ID})',
      'return tx.Commit(ctx)'
    ],
    bug: [5, 6],
    hint: 'What if the commit fails?',
    why: "<b>Publish before commit.</b> If the commit fails, the event is already out, and the customer gets a receipt for a payment that doesn't exist. Publishing after the commit has the opposite problem: a crash in between loses the event. Write the event to an outbox table in the same transaction and publish from there."
  },
  {
    brief: 'Ask the payment provider for the status of a transfer.',
    sub: 'Called from inside the checkout request.',
    code: [
      'var client = &http.Client{}',
      '',
      'func TransferStatus(id string) (*http.Response, error) {',
      '    return client.Get(providerURL + "/transfers/" + id)',
      '}'
    ],
    bug: [1, 4],
    hint: 'How long does this wait if the provider stops answering?',
    why: '<b>No timeout.</b> A zero-value <code>http.Client</code> waits forever. When the provider hangs, every checkout hangs with it until the server runs out of connections. Set <code>Timeout</code> on the client, and pass the request context with <code>http.NewRequestWithContext</code> so a cancelled checkout stops waiting too.'
  },
  {
    brief: 'Add up the transfers in a batch, in cents.',
    sub: 'Business customers send batches with a few large transfers.',
    code: [
      'func BatchTotal(amounts []int32) int32 {',
      '    var total int32',
      '    for _, a := range amounts {',
      '        total += a',
      '    }',
      '    return total',
      '}'
    ],
    bug: [1, 2, 4],
    hint: 'How large can an int32 get?',
    why: '<b>Silent overflow.</b> An int32 tops out at 2,147,483,647 cents, about 21.4 million. Past that the sum wraps around to a negative number with no error at all. Use int64 for money in minor units, and guard totals that can grow without a bound.'
  },
  {
    brief: 'Show a customer the total of all their accounts.',
    sub: 'A customer can hold accounts in several currencies.',
    code: [
      'SELECT SUM(balance) AS total  -- minor units',
      'FROM accounts',
      'WHERE customer_id = $1;'
    ],
    bug: [1],
    hint: 'What unit is each balance in?',
    why: '<b>Mixed currencies.</b> 100 dollars plus 100 yen is not 200 of anything, and minor units differ too: a dollar has 100 cents, a yen has none. Keep the currency next to every amount, total per currency (<code>GROUP BY currency</code>), and convert at a stated rate when you need a single number.'
  }
]
