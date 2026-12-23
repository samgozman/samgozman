---
title: "Mine your sessions for linters"
description: "The rules I keep repeating to agents and reviewers were already written down in my Claude Code history, so I had an agent mine 40 days of it. How to find your repeated corrections, why a line in CLAUDE.md won't enforce them, which ones should become a linter, and a template and a skill to build that linter with AI."
keywords: ["ai", "claude", "golang", "linter", "code-review"]
createdAt: "2026-12-23T12:00:00.000000Z"
updatedAt: "2026-12-23T12:00:00.000000Z"
---

# Mine your sessions for linters.

If you use Temporal with Go, you probably have a line like this somewhere in your `AGENTS.md`:

> Don't forget to register new activities in the worker's `main.go`.

We had one too, worded a bit more broadly. Then an activity was called from a workflow and never registered, and every run of that workflow failed in production. CI was green, because Temporal's test environment registers activities by itself. A few weeks later it broke in the opposite direction: two pull requests added the same registrations a few lines apart, git merged them without a conflict, and the worker panicked on startup because the activity was already registered.

Agents write a lot of our code, and every pull request gets reviewed by an agent and a human in parallel. The agent looks for the things people are bad at spotting. The human checks the business side: where the money moves, what has to be locked and when. All of them could read that line, and nobody can tell you whether any of them did. That's my problem with rules in markdown: **you can skip one and leave no trace**. The build is green, the review is approved, and the first sign that a rule was ignored is the thing it was supposed to prevent.

A linter doesn't let you do that quietly. It fails, or somebody writes a `//nolint` that everyone sees in the diff. And if the agent runs it before finishing, the mistake is gone before I open the pull request.

So I went looking for the other rules like this one. I didn't have to come up with them, because they were already written down in a place I'd never thought to look: my Claude Code sessions.

## Your sessions are a backlog.

Claude Code keeps every session on disk as JSONL files, under `~/.claude/projects`. If you've been working with it for a month, there's a month of you saying "no, not like that" in there. My idea was simple: have an agent read all of it, find every correction I typed more than once, and turn those into linters.

I ran it over 40 days of work. That's hundreds of sessions and hundreds of code reviews, and I clean up my machine often enough that it only saw a part of them.

It found 27 rules about code that kept coming back, and all 27 were in the reports of my review agents.

That's how I set it up. The rules those agents check are the ones I put in the repository, the questions they answer are the ones I ask on every review, and I decide which of their comments get fixed. A reviewer without that context gives you generic advice. With it, the reports turn into a log of what I care about and how often we break it. So **mine both: your own messages and what your reviewers keep repeating.** Both come from the same person, and if you only grep for "I told you", you'll miss most of them.

My own messages were mostly about how to work: verify this before you report it, show me the comment before you post it, only critical issues please. You can't lint that, but it's good material for hooks.

## Prose had its chance.

This is the part that bothered me most. Thirteen repeated rules were already written down, either in `AGENTS.md` or in the agent's memory, and they were still broken after the date I wrote them. Nine of those were about code. One of them, an explicit sort on every paginated call, we added after a bug had already taught us that lesson. It was broken in three more pull requests.

I don't blame the model much. An instructions file is a suggestion that competes with everything else in the context, and every line you add makes the other lines a little weaker. People aren't any better at it. I don't re-read our contribution guide before each commit, and neither do you.

There's a cost on the review side too. When a rule lives in prose, the reviewer has to check it by hand every single time. In the last 112 reviews, agents wrote some version of "confirmed, this follows the house rule" 87 times. I pay for that in tokens and in reading time, and a linter would answer the same question for free.

I [wrote in the Temporal post](https://gozman.space/blog/temporal-workflows-in-golang-the-three-things-that-bite-in-production) that when you catch yourself piling rule after rule into `AGENTS.md`, the rule wants to be a linter. That came from experience, because I'd already watched written rules get ignored until I turned them into a check. Now I have 40 days of history that say the same, and it matters more today than it did in July, because agents produce more code than anyone can check by eye.

I still keep a `AGENTS.md`, and you should too. It's the right place for context: what the project is, how big the data gets, why a strange decision was made. I just try not to put anything there that a machine can check.

## Not everything is a linter.

Out of 27 rules, 10 could be linters. The rest needed somewhere else to live, and it mostly depends on what the rule is about:

| The rule is about... | Where it goes | Example |
|---|---|---|
| the shape of the code or its types | linter | money converted through `float64` |
| something you only see by running it | test | the handler returns a status the OpenAPI spec doesn't declare |
| what the agent does, not what it writes | hook | posting a comment before I've seen it |
| an outcome across systems | decision record, review checklist | money left in transit after a failed step |

The last row is why I keep [a review checklist for code that moves money](https://gozman.space/blog/a-code-review-checklist-for-code-that-moves-money). No static check will tell you that a refund never happened.

And some rules stay as plain instructions, because they're judgment calls. The most frequent finding of all was comments that no longer match the code. I'd love a linter for that one. I don't know how to write it.

Before you write anything new, check what you already have. One of my ten was covered by `exhaustive`, which ships with golangci-lint and complains when a `switch` over an enum misses a value. We just never turned it on.

## Local or shared.

If the rule is tied to the business logic of one repository, keep the check in that repository. If other repositories could use it unchanged, give it its own repo and release it with tags. Simple as that.

"Business dates go through our timezone helper" is local, since nobody else has our helper. "Register every Temporal activity your workflows call" is shared, because it's true for anyone who uses the SDK.

The code is the same in both cases. With golangci-lint plugins the difference is one line in `.custom-gcl.yml`: a local plugin has a `path`, a shared one has a `version`.

## My recipe for a new linter.

The rule itself is usually small. Here's one that flags `time.Now()` in code that should use an injected clock:

```go
var Analyzer = &analysis.Analyzer{
	Name: "nowcall",
	Doc:  "flag time.Now in code that should use an injected clock",
	Run:  run,
}

func run(pass *analysis.Pass) (any, error) {
	for _, file := range pass.Files {
		ast.Inspect(file, func(n ast.Node) bool {
			call, ok := n.(*ast.CallExpr)
			if !ok {
				return true
			}
			fn, ok := typeutil.Callee(pass.TypesInfo, call).(*types.Func)
			if ok && fn.FullName() == "time.Now" {
				pass.Reportf(call.Pos(), "time.Now reads the wall clock: use the injected clock")
			}
			return true
		})
	}
	return nil, nil
}
```

It works on types and not on text, so `import clock "time"` doesn't fool it, and calling `Now()` on your own clock is fine. The test is a Go file with the expected message in a comment:

```go
func Stamp() time.Time {
	return time.Now() // want `time.Now reads the wall clock`
}
```

That's the easy part. A linter you can trust in CI also needs settings, tests for everything it must not flag, a plugin shell, a coverage gate and a custom golangci-lint build. Done properly it's a real project, and most of it is boilerplate that's tedious to write by hand, the tests included.

Which makes it a great job for AI. The rule is narrow, and the fixtures say exactly what's right and what's wrong, so a current flagship model has very little room for error. And you only pay for it once. After that the check runs the same way on every commit, without a model, and it keeps the agents that write the rest of your code in line.

So here's the recipe I use. I moved everything my first two linters had in common into a template, [golangci-plugin-template](https://github.com/samgozman/golangci-plugin-template):

1. Create a repository from the template and run `scripts/init.sh` with your module path and plugin name. You get the plugin shell, settings, CI and a small example rule that already works.
2. Ask your agent to use the `new-analyzer` skill that ships with it, and describe the rule. It makes the agent settle what should be flagged and what only looks similar before it writes any code, then walks it through the analyzer, the fixtures and the settings.
3. Read the fixtures. They're the spec, and it's much faster to review a list of examples than the AST code behind them.

A simple rule takes minutes this way.

## What came out of it.

The new checks run in our CI on every pull request. Registering an activity, picking a stable workflow ID, keeping an amount out of a float: each of those used to depend on somebody noticing it in the diff. Now the pull request goes red and points at the line, whoever wrote the code, and reviewers can spend their time on the business logic.

The registration problem became a new check in [temporalcheck-lint](https://github.com/samgozman/temporalcheck-lint). It follows what each workflow executes across packages and compares that with what the worker registers:

```
main.go:14  RegisterWorkflow: workflow "RenewalWorkflow" executes activity "Refund" (renewals/renewals.go:33) that is not registered on worker "w"; every execution fails with ActivityNotRegisteredError (require-complete)
```

I ran it against our code as it was during both of those failures, and it flags both. If you write a linter because of a bug, try it on the commit that had the bug. I wouldn't trust it before that.

It also got a check for random workflow IDs. Temporal deduplicates starts by workflow ID, so if you build the ID from `uuid.New()`, two requests for the same thing happily run side by side. That one found real cases on the first run.

Money got its own linter, [moneycheck-lint](https://github.com/samgozman/moneycheck-lint). It was also the first one generated from the template. It looks for decimals that pass through a float on their way somewhere:

```go
amount := price.InexactFloat64() // price is a decimal, 19.99
cents := int64(amount * 100)     // 1998
```

We had three places that multiplied a float amount by 100 and cut off the rest. That comes out one cent short for about 6% of amounts with two decimals. All three had passed review and sat there until the linter's first run. They're fixed now.

Some of the list is still waiting. The most frequent candidate was Temporal timeouts that don't add up, like a child workflow that's allowed less time than its own activities need for their retries. An `http.Client` without a `Timeout` is on there as well. It's a backlog, and I pick from it one rule at a time.

## Watch the blind spots.

A linter can be skipped too, it just takes a comment. We had 274 `//nolint` directives in one repository. I turned on `nolintlint`, which checks the directives themselves, and 148 of them weren't suppressing anything. All they could do was hide the next real problem on that line. Turn it on, and require a reason for every `//nolint`.

I made my own mess here as well. My analyzers used to read `//nolint` themselves and stay silent when they found one. It seemed polite. But golangci-lint does that job already, and since it never saw the finding, `nolintlint` decided the directive was unused and offered to delete it. If you write a plugin, report everything and let golangci-lint do the filtering.

Agents will also find the cheapest way to make a linter happy. I wrote [maxcomments-lint](https://github.com/samgozman/maxcomments-lint) because no instruction could stop them from narrating every line of code. The cap worked, and then an agent got under it by deleting a doc comment that was actually useful. So look at how a finding got fixed, at least in the first weeks.

## Try it on yours.

I packed the mining part into a Claude Code skill, [mine-sessions](https://github.com/samgozman/mine-sessions). Copy the folder into `~/.claude/skills/` and run `/mine-sessions`. It pulls your messages and the review reports out of the transcripts, counts what repeats, suggests a home for each rule, and writes a report. It doesn't change your code or your config.

Three things to know first:

- Claude Code deletes old transcripts, after 30 days by default. Raise `cleanupPeriodDays` in the settings if you want more history to work with.
- An agent reads the transcripts, so run it under the same account they came from. The full report quotes them, so treat it like internal code. The skill writes a second, sanitized one for sharing. Read that one before you share it too.
- Don't build everything it finds. Take the rule that annoyed you the most, and check that no existing linter covers it.

I'll keep running it every month or so. Each time, one more rule can move out of `AGENTS.md` and into CI.

See you in the next post 👾

Sources:

- mine-sessions, the skill: [https://github.com/samgozman/mine-sessions](https://github.com/samgozman/mine-sessions)
- golangci-plugin-template: [https://github.com/samgozman/golangci-plugin-template](https://github.com/samgozman/golangci-plugin-template)
- temporalcheck-lint: [https://github.com/samgozman/temporalcheck-lint](https://github.com/samgozman/temporalcheck-lint)
- moneycheck-lint: [https://github.com/samgozman/moneycheck-lint](https://github.com/samgozman/moneycheck-lint)
- maxcomments-lint: [https://github.com/samgozman/maxcomments-lint](https://github.com/samgozman/maxcomments-lint)
- golangci-lint module plugins: [https://golangci-lint.run/docs/plugins/module-plugins/](https://golangci-lint.run/docs/plugins/module-plugins/)
- How long Claude Code keeps transcripts: [https://code.claude.com/docs/en/data-usage](https://code.claude.com/docs/en/data-usage)
