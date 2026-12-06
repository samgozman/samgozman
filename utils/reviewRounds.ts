export interface ReviewRound {
  brief: string
  sub: string
  code: string[]
  // 1-based lines that are the root of the bug: clicking one answers "Yes."
  bug: number[]
  // Lines a reviewer could fairly flag for the same problem (where it surfaces, or where the
  // fix also lands). They count as a catch but answer "Close" and point at the root.
  near?: number[]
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
    bug: [2],
    near: [4, 6],
    hint: 'Think about what the retry does if the last line fails.',
    why: '<b>Double refund.</b> If the transfer times out after the bank executed it, or <code>MarkRefunded</code> fails afterwards, the retry sends the money again. Give the transfer an idempotency key derived from the refund ID, so a retry finds the first transfer instead of making a second. When the outcome is unknown, look it up before sending again: a late refund is a ticket, a duplicate one is a loss.'
  },
  {
    brief: 'A 1.5% fee on every card payment, rounded half up to the cent.',
    sub: 'A 67.00 payment should pay a 1.01 fee.',
    code: [
      'type Payment struct {',
      '    ID     string',
      '    Amount float64 // dollars',
      '}',
      '',
      'func CardFee(p Payment) float64 {',
      '    fee := p.Amount * 0.015',
      '    return math.Round(fee*100) / 100',
      '}'
    ],
    bug: [3],
    near: [6, 7, 8],
    hint: 'Look at the types before the maths.',
    why: '<b>Money in floats.</b> Binary floats can\'t hold most decimal amounts exactly: at runtime 67 × 0.015 is 1.00499999999999989…, just under 1.005, so this returns 1.00 instead of 1.01. Do money arithmetic with a decimal type (<code>shopspring/decimal</code> in Go, <code>NUMERIC</code> in Postgres), and round once, with a rounding rule the product has agreed on. (For the curious: <a href="https://0.30000000000000004.com" target="_blank" rel="nofollow noopener noreferrer">0.30000000000000004.com</a>.)'
  },
  {
    brief: 'A free trial ends 30 days after sign-up. On what date?',
    sub: 'The customer signed up at 08:30 their time, in Tokyo (UTC+9).',
    code: [
      'func TrialEnd(s Subscription) time.Time {',
      '    started := s.CreatedAt.UTC()',
      '    y, m, day := started.Date()',
      '    return time.Date(y, m, day+30, 0, 0, 0, 0, time.UTC)',
      '}'
    ],
    bug: [3],
    near: [2, 4],
    hint: 'Which calendar day did the trial start on, for the customer?',
    why: "<b>Off by one day.</b> 08:30 in Tokyo is 23:30 the previous day in UTC, so taking the calendar date in UTC starts the trial a day early, and it ends a day before the customer expects. Do calendar arithmetic in the customer's time zone: take the date from <code>s.CreatedAt.In(loc)</code> and build the end date in <code>loc</code> too."
  },
  {
    brief: 'Email every customer their monthly statement, page by page.',
    sub: 'Customers sign up and close their accounts while this runs.',
    code: [
      'for offset := 0; ; offset += pageSize {',
      '    page, err := queryCustomers(ctx,',
      '        `SELECT id, email FROM customers',
      '         LIMIT $1 OFFSET $2`, pageSize, offset)',
      '    if err != nil { return err }',
      '    if len(page) == 0 { break }',
      '    sendStatements(ctx, page) // queues emails; failures retried per customer',
      '}'
    ],
    bug: [3, 4],
    near: [1],
    hint: 'In what order does the database return those rows?',
    why: "<b>Pagination without an order.</b> Without <code>ORDER BY</code> the database may return rows in any order, so pages overlap and skip customers, silently: someone gets two statements, someone gets none. Even ordered, <code>OFFSET</code> shifts when rows are deleted mid-run. Paginate on a stable key instead (keyset: <code>WHERE id &gt; $last ORDER BY id LIMIT $n</code>), which deletes and inserts can't shift."
  },
  {
    brief: 'Withdraw 100 if the balance covers it.',
    sub: 'Two withdrawals from the same account can arrive at the same moment.',
    code: [
      'BEGIN;',
      'SELECT balance FROM accounts WHERE id = 42;  -- 500, the app checks >= 100',
      'UPDATE accounts SET balance = 400 WHERE id = 42;  -- the app wrote 500 - 100',
      'INSERT INTO ledger (account_id, amount) VALUES (42, -100);',
      'COMMIT;'
    ],
    bug: [3],
    near: [1, 2],
    hint: 'What happens if two of these run at once?',
    why: "<b>Lost update.</b> Under READ COMMITTED, Postgres's default, both transactions read 500 and both write 400: 200 goes out and only 100 is debited. Make the check and the write one statement, <code>UPDATE accounts SET balance = balance - 100 WHERE id = 42 AND balance &gt;= 100</code>, and look at the rows affected, or lock the row first with <code>SELECT ... FOR UPDATE</code>. Under REPEATABLE READ or SERIALIZABLE, Postgres aborts the second transaction instead, and the app has to retry it."
  },
  {
    brief: 'Split a payment into equal instalments.',
    sub: '100.00 over three months.',
    code: [
      'func Instalments(total decimal.Decimal, n int) []decimal.Decimal {',
      '    part := total.Div(decimal.NewFromInt(int64(n))).Round(2)',
      '    out := make([]decimal.Decimal, n)',
      '    for i := range out {',
      '        out[i] = part',
      '    }',
      '    return out',
      '}'
    ],
    bug: [2],
    near: [5],
    hint: 'Add the instalments back up.',
    why: "<b>Parts that don't add up.</b> A decimal type stops float errors, but 100.00 / 3 still has to round: 33.33 × 3 is 99.99. Over six months each part rounds up to 16.67 instead, and the customer pays 100.02. Round each part down, hand out the leftover cents one at a time, and test that the parts always sum to the total."
  },
  {
    brief: 'Plan a year of monthly charges from the first one.',
    sub: 'The first charge was on 31 January 2027.',
    code: [
      'func Schedule(first time.Time, months int) []time.Time {',
      '    dates := []time.Time{first}',
      '    for i := 1; i < months; i++ {',
      '        prev := dates[len(dates)-1]',
      '        dates = append(dates, prev.AddDate(0, 1, 0))',
      '    }',
      '    return dates',
      '}'
    ],
    bug: [5],
    near: [4],
    hint: 'Walk through the first three dates.',
    why: '<b>Month-end overflow.</b> <code>AddDate</code> normalizes 31 February 2027 to 3 March, so February has no charge and, because each date is built from the previous one, every later charge drifts to the 3rd. Compute each date from the first one and clamp to the last day of the month: 31 Jan, 28 Feb, 31 Mar, 30 Apr.'
  },
  {
    brief: 'Charge a card, retrying on network errors.',
    sub: 'The payment provider supports idempotency keys.',
    code: [
      'var err error',
      'for attempt := 0; attempt < 3; attempt++ {',
      '    key := uuid.NewString()',
      '    err = psp.Charge(ctx, ChargeRequest{',
      '        Card: card, Amount: amount, IdempotencyKey: key,',
      '    })',
      '    if err == nil || !isRetryable(err) {',
      '        break',
      '    }',
      '    if attempt < 2 { if err := sleepCtx(ctx, backoff(attempt)); err != nil { return err } }',
      '}',
      'return err'
    ],
    bug: [3],
    near: [5],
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
    bug: [5],
    near: [6],
    hint: 'What if the commit fails?',
    why: "<b>Publish before commit.</b> If the commit fails, the event is already out, and the customer gets a receipt for a payment that doesn't exist. Publishing after the commit has the opposite problem: a crash in between loses the event. Write the event to an outbox table in the same transaction and publish from there. Delivery is then at least once, so the receipt service dedupes on the payment ID."
  },
  {
    brief: 'Ask the payment provider for the status of a transfer.',
    sub: 'Called from inside the checkout request.',
    code: [
      'var client = &http.Client{}',
      '',
      'func TransferStatus(ctx context.Context, id string) (string, error) {',
      '    resp, err := client.Get(providerURL + "/transfers/" + id)',
      '    if err != nil {',
      '        return "", err',
      '    }',
      '    defer resp.Body.Close()',
      '    if resp.StatusCode != http.StatusOK {',
      '        return "", fmt.Errorf("provider: %s", resp.Status)',
      '    }',
      '    return decodeStatus(resp.Body)',
      '}'
    ],
    bug: [1],
    near: [3, 4],
    hint: 'How long does this wait if the provider stops answering?',
    why: '<b>No timeout.</b> <code>http.Client</code> has no overall timeout by default, and <code>ctx</code> is never passed on. If the provider accepts the connection and stops answering, the call waits as long as the connection stays open, and every checkout hangs with it. Set <code>Timeout</code> on the client and build the request with <code>http.NewRequestWithContext(ctx, ...)</code>, so a cancelled checkout stops waiting too.'
  },
  {
    brief: 'Find the payments that still need to be settled.',
    sub: 'A new payment has no settlement status until the settlement job first picks it up.',
    code: [
      'SELECT id, amount, currency',
      'FROM payments',
      "WHERE status = 'captured'",
      "  AND settlement_status <> 'settled'",
      'ORDER BY id;'
    ],
    bug: [4],
    hint: "What does this return for a payment the job hasn't touched yet?",
    why: "<b>NULL drops out.</b> <code>NULL &lt;&gt; 'settled'</code> is NULL, not true, so payments the job hasn't touched yet, the ones that most need settling, never show up. Make the column <code>NOT NULL DEFAULT 'pending'</code> and select the states you mean (<code>settlement_status IN ('pending', 'failed')</code>), or at least write <code>IS DISTINCT FROM 'settled'</code>."
  },
  {
    brief: "Show a customer's total balance on their home screen.",
    sub: 'They keep a current and a savings account at home, and a travel account in another currency.',
    code: [
      'SELECT c.name,',
      '       COALESCE(SUM(a.balance), 0) AS total',
      'FROM customers c',
      "LEFT JOIN accounts a ON a.customer_id = c.id AND a.status = 'open'",
      'WHERE c.id = $1',
      'GROUP BY c.id, c.name;'
    ],
    bug: [2],
    near: [6],
    hint: 'What unit is each balance in?',
    why: '<b>Mixed currencies.</b> Customers can hold accounts in several currencies, and 100 dollars plus 100 yen is not 200 of anything. Keep the currency next to every amount, total per currency (<code>SELECT a.currency, SUM(a.balance) ... GROUP BY a.currency</code>), and convert at a stated rate when you need a single number.'
  }
]
