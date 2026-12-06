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
  }
]
