<img src="logo.png" width="120" alt="Review Lite logo">

# Code Review Lite: Catch the Bug Your PR Missed

**A 60-second traffic-light scan before the real review: secrets, empty catches, debug leftovers, TODOs, oversized files, long functions, missing tests — with `file:line` findings. Free, deterministic, no API key.**

**Free · Zero dependencies · Node 22+ · Fully offline**

## Run it free on Agensi

**Run it free on Agensi: https://www.agensi.io/skills/code-review-lite-catch-the-bug-your-pr-missed**

Code Review Lite is a free agent skill on Agensi. Connect your AI agent to Agensi once via MCP, then ask your agent to run Code Review Lite — no local install needed.

Affiliate link to the same listing: https://www.agensi.io/r/MASBOY?to=/skills/code-review-lite-catch-the-bug-your-pr-missed
Affiliate link — I earn a share if you buy through it. Links to Agensi on this page are affiliate links — if you join through them, I earn a commission on purchases for 6 months at no extra cost to you.

*(This repo is the public demo/showcase. To run the skill with your agent, use the Agensi listing above; the tool below also runs standalone from this repo.)*

## Proof on a real PR

Run on [ragleap-core PR #1666](https://github.com/ragleap/ragleap-core/pull/1666) (a fix for silently swallowed audit failures): on the pre-PR code Lite flagged all 4 silent error-swallows RED in under a second — the exact bug class the PR fixes. On the PR's own code, 3 were gone — and Lite still caught 1 remaining `except: pass` at `core/agent_loop.py:663` that the PR didn't touch. That's the point of a pre-flight scan: it reads every line, including the ones the fix missed.

## What it does

Reviewers waste their first minutes on the same mechanical problems: a leftover `console.log`, a `catch {}` that swallows errors, a TODO from March, a 900-line file with no test. Code Review Lite finds those in about a second and gives you a traffic light:

- 🔴 **RED — fix before merge:** a secret-pattern hit (reported by type + location only, values never stored or printed) or an empty/swallowing catch block.
- 🟡 **YELLOW — worth a look:** debug leftovers, TODO/FIXME markers, files over 500 lines, functions over 60 lines, source files without test siblings, files over 1 MB.
- 🟢 **GREEN — clean by this scan:** none of the above.

Every finding carries `file:line`, ranked red-first, with a machine-readable `lite.json` for tooling. The scan is deterministic (same code in, same report out), runs offline with zero dependencies, and records per-file read errors instead of silently skipping them. Scanning zero files reports "no files were scanned" — unscanned code is never called clean.

## Install as an agent skill

```sh
npx skills add masboyalexandria/review-lite
```

Or with the GitHub CLI:

```sh
gh skill install masboyalexandria/review-lite
```

Prefer zero setup? Run it free on Agensi instead — see the link at the top.

## Quick start

```sh
git clone https://github.com/masboyalexandria/review-lite.git
cd review-lite
node skills/review-lite/scripts/lite.mjs <dir-or-file> [more paths...] [--out <dir>]
```

Try the bundled examples:

```sh
node skills/review-lite/scripts/lite.mjs skills/review-lite/examples/messy-app   # 🔴 RED — planted issues
node skills/review-lite/scripts/lite.mjs skills/review-lite/examples/clean-app   # 🟢 GREEN — tidy + tested
```

To use it as an agent skill, load `skills/review-lite/SKILL.md` into your agent (Claude Code and other `SKILL.md`-compatible agents) — the agent runs the scanner first, then reports the traffic light with evidence.

## Real example results

Verbatim runs of the bundled examples (1 December 2026):

**`skills/review-lite/examples/messy-app` — 🔴 RED** (4 files, 665 lines scanned)

```text
Counts: secrets 1 · empty catches 1 · debug leftovers 4 · TODO/FIXME 2 · oversized files 1 · long functions 1 · missing test siblings 4 · large files 0

Top findings:
  🔴 Possible Stripe live secret key at src/config.js:3 (value redacted — rotate it if real)
  🔴 empty catch block at src/app.js:20 — errors disappear silently
  🟡 Oversized file src/reports.js (543 lines)
  🟡 Long function handleOrder() at src/handler.js:3 (80 lines)
  🟡 4 debug leftover(s) in src/app.js (first at line 4)
  🟡 2 TODO/FIXME marker(s) in src/app.js (first at line 21)
  🟡 4 source file(s) without a test sibling: src/app.js, src/config.js, src/handler.js, src/reports.js
```

Every planted issue was caught: the hardcoded credential (redacted — the fake demo value appears nowhere in any output), the empty catch, 3 `console.log`s + 1 `debugger`, a TODO and a FIXME, the 543-line file, the 80-line function, and zero tests.

**`skills/review-lite/examples/clean-app` — 🟢 GREEN** — 2 files, 33 lines, zero findings. Short functions, a catch that rethrows with context, and a test sibling. (The test file's own `console.log` is correctly not counted: logging in tests is normal.)

**A real production skill codebase — 🟡 YELLOW** — no red triggers, but a 95-line `main()` at `scripts/run.mjs:112` and one missing test sibling: exactly the notes a reviewer would otherwise spend their first minutes on. Yes, we ran it on our own code. It found things.

Full verbatim outputs: [`skills/review-lite/examples/example-output.md`](skills/review-lite/examples/example-output.md).

## Honest limits

This is a pattern scan, not a review. It cannot judge correctness, logic bugs, or security paths; secret patterns are heuristics (verify hits; a clean scan is not proof); function-length and catch checks use brace-tracking heuristics; test detection knows conventional names only. A green light means "no obvious pre-review problems", not "this code is right".

## Pro version: Code Review Pro ($14.99)

Want the deep pass? **Code Review Pro** does the evidence-first correctness review — findings proven with reproduction steps, injection-path analysis, and regression tests written against each finding. Run Code Review Lite for the 60-second quick wins; run Pro when the merge matters. Get it on Agensi: https://www.agensi.io/r/MASBOY?to=/skills/code-review-pro-blockers-risks-and-nits-line-by-line

## License

MIT — see [LICENSE](LICENSE). Free to use, fork, and ship.
