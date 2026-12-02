---
name: review-lite
description: "A 60-second deterministic pre-review scan — traffic-light summary (red/yellow/green) over secrets, empty catches, debug leftovers, TODOs, oversized files, long functions, and missing tests. Free quick wins before the real review."
license: MIT
---

# Review Lite — 60-Second Pre-Review Scan

Point this skill at a directory (or a list of files) before you ask a human
or an agent for a code review. It runs a fast, deterministic pattern scan
and returns a traffic light:

- 🔴 **RED — fix before merge.** A secret-pattern hit or an empty/swallowing
  catch block was found.
- 🟡 **YELLOW — worth a look before review.** Debug leftovers, TODO/FIXME
  markers, an oversized file (>500 lines), a long function (>60 lines),
  source files without test siblings, or a large file (>1 MB).
- 🟢 **GREEN — clean by this scan.** None of the above. (Pattern-clean is
  not the same as correct — see "What Lite does not cover".)

## How to run

```bash
node scripts/lite.mjs <dir-or-file> [more paths...] [--out <dir>]
```

Node 22+, zero dependencies, no API key, no network. It writes `lite.json`
(machine-readable findings) and prints the traffic-light summary. Typical
runtime on a small repo: well under a second.

If you have no shell access, apply the same checks by reading the files
yourself: grep for the secret patterns and debug leftovers listed in
`scripts/lite.mjs`, count file lines, look for empty `catch {}` blocks,
and check for test siblings (`foo.test.js`, `test_foo.py`, `__tests__/…`).

## How to present the result

1. **Lead with the traffic light and the counts** — one line, e.g.
   "🔴 RED — 1 secret-pattern hit, 1 empty catch, 4 debug leftovers."
2. **List the top findings with `file:line`** (the script already ranks
   them: red triggers first). Keep it to the top ~10; link `lite.json`
   for the full list.
3. **For secret hits, say "possible" and never show the value.** Report
   the pattern type and location only (e.g. "possible Stripe live secret
   key at src/config.js:3 — rotate it if real"). A pattern hit is a
   prompt to verify, not proof of a live credential.
4. **Do not inflate severity.** A TODO is a yellow note, not a red alarm.
   A long function is a smell to inspect, not a bug.
5. **Close with what Lite does not cover** (below) so the user knows the
   green light's limits.

## What the scan checks

| Check | Light | Notes |
|---|---|---|
| Secret patterns (AWS/GitHub/Slack/Stripe/OpenAI/Google keys, JWTs, private-key blocks, credential assignments) | 🔴 | Values are **never stored or printed** — type + `file:line` only. Placeholders (`your-key-here`, env lookups, filler) are filtered out. |
| Empty or log-only catch blocks (incl. python `except: pass`) | 🔴 | Errors that disappear silently. |
| Debug leftovers (`console.log`, `debugger`, python `print`) | 🟡 | Test files excluded — logging in tests is normal. |
| TODO / FIXME / XXX / HACK markers | 🟡 | Counted per file with first location. |
| Oversized files (>500 lines) | 🟡 | Code files only. |
| Long functions (>60 lines) | 🟡 | Brace-tracking heuristic — a smell, not a verdict. |
| Missing test siblings | 🟡 | Conventional names only (`foo.test.js`, `test_foo.py`, `__tests__/`, `tests/`). |
| Large files (>1 MB) | 🟡 | "Does this belong in the repo?" |

Skipped directories: `node_modules`, `.git`, `dist`, `build`, `.next`,
`coverage`, `vendor`, `__pycache__`, `.venv`. Per-file read errors are
recorded in `lite.json` (`readErrors`, `walkErrors`), never silently
dropped. Scanning zero files reports YELLOW with "no files were scanned"
— unscanned code is never called clean.

## What Lite does not cover

This is a **pattern scan, not a review**. It cannot tell whether the code
is correct, whether an input reaches a dangerous sink, whether an
edge case breaks, or whether a refactor changed behavior. It does not
read git history, run tests, or reason about design.

That depth — evidence-first correctness review, injection-path analysis,
and regression tests written against the findings — is what
**Code Review Pro** (the paid sibling skill) does. Run Lite first for the
60-second quick wins; run Pro when the merge actually matters.

## Honest limits

- Secret detection is heuristic: a hit means "looks like a credential",
  a miss does not prove none exist (split strings, encoded secrets, and
  unusual formats evade patterns).
- Function-length and catch detection use brace tracking; strings or
  comments containing braces can skew a measurement.
- Test-sibling detection only knows conventional file names.
- Thresholds (500 lines, 60 lines, 1 MB) are defaults chosen to catch
  obvious cases, not universal truths about code quality.
