/**
 * A plain, factual profile for machine readers (llms.txt, llms-full.txt). Keep it in step with
 * the homepage copy: same role, same public-safe facts, no employer name.
 */
export function profileMarkdown(baseUrl: string): string {
  return `# Sam Gozman

> Engineering manager and tech lead who builds fintech products in Go, and the teams that ship them.

## About

Sam Gozman leads engineering for the savings side of a digital bank with millions of users: savings and foreign-currency accounts, deposit products and referral programs. The role combines three hats: engineering manager (hiring, growth, team), tech lead (priorities with product and business, architecture reviews and decision records) and senior backend engineer (he still writes and reviews the code on the paths where money moves). He leads a cross-platform team across Go, Android and iOS.

- Close to a hundred interviews for mid-level, senior and engineering manager roles.
- Moved legacy services to Go, Temporal and event-driven AWS.
- Made AI-assisted development part of how his team works: repo-level agent instructions, skills and routines, read-only rules for production investigation.
- Writing code professionally since 2016, and since age 12 for fun.
- Main stack: Go, PostgreSQL, Redis, Temporal, AWS; also TypeScript, Rust and Swift.

Own products and open-source tools:
- [Recurred](${baseUrl}/apps/recurred): a native iOS and macOS subscription tracker in 24 languages, built and shipped solo in Swift.
- [temporalcheck-lint](https://github.com/samgozman/temporalcheck-lint): a golangci-lint plugin with 17 analyzers that catch Temporal Go SDK misuse at lint time.
- [moneycheck-lint](https://github.com/samgozman/moneycheck-lint): a golangci-lint plugin that catches money handled as binary floats in Go.
- [maxcomments-lint](https://github.com/samgozman/maxcomments-lint): a golangci-lint plugin that limits comment density, useful against the comment bloat of AI-written code.
- [refetch](https://github.com/samgozman/refetch): a Claude Code plugin that reads the web pages WebFetch can't.

Topics he writes and talks about: Go in production, Temporal, PostgreSQL, money-path correctness in fintech, engineering management, technical hiring, and AI in engineering teams.

Contact: sam@gozman.space · [LinkedIn](https://www.linkedin.com/in/samgozman/) · [GitHub](https://github.com/samgozman)
`
}
