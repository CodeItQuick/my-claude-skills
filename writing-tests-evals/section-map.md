# Section map

This file maps each section of `writing-tests/SKILL.md`, and each file in
`writing-tests/references/`, to the eval cases that cover it. A case covers a
section when one of its graders checks a behavior that the section teaches.

The simplify loop never cuts a section that is marked **uncovered**. It cuts a
section marked **weak** only after the user says so. A weak section has a case,
but the prompt of that case already demands the behavior, so the case cannot
show a loss.

The case names are the folder names under `evals/`, shortened: `h03` is
`heuristic-03-control-flow-in-a-helper`, and `h03r` is its review variant.

## SKILL.md

| Section | Lines | Cases |
|---|---|---|
| Overview: every `expect` runs, driving against deciding | 8-38 | e2e-01, e2e-07, review-cart |
| The project file | 40-49 | **uncovered** |
| When to Use: the list | 51-56 | **uncovered** |
| When to Use: "Not for" a data file | 58-61 | e2e-07 |
| The seam with `writing-test-heuristics` | 63-70 | **uncovered** |
| Scope: In and Out | 72-81 | **uncovered** |
| Scope: Admitted by the evidence | 83-92 | **uncovered** |
| Scope: Still out, one assertion per test | 99-100 | h07 |
| Scope: Still out, other items | 94-103 | **uncovered** |
| Scope: Heuristics and their fields | 104-119 | **uncovered** |
| Invariants: the validator and its three levels | 121-143 | all e2e cases |
| Inv: every `expect` runs | 145-146 | e2e-01 |
| Inv: no `if`, ternary, `\|\|` or `??` | 147-152 | e2e-01, e2e-07 |
| Inv: no `try/catch` for a throw | 153-154 | e2e-01 |
| Inv: loops may drive, never assert | 155-157 | e2e-01 |
| Inv: parameterisation outside the test | 158-160 | e2e-01 |
| Inv: a driving loop is a named helper | 161-162 | e2e-01 |
| Inv: an e2e test does not branch on the screen | 163-168 | e2e-07 |
| Inv: no helper body in two spec files | 169-176 | e2e-06, h08 |
| Inv: helpers live in `support/` | 177-180 | e2e-06 |
| Inv: assert the exact value | 181-195 | e2e-02, review-cart |
| Inv: the expected value is a literal | 196-207 | e2e-02, triage |
| Inv: the expected value is not a formula | 208-212 | e2e-02, triage, h05, h05r |
| Inv: prefer `strictEqual` | 213-216 | **uncovered** |
| Inv: no ambient state | 217-220 | e2e-03, write-rate |
| Inv: no fixed sleep | 221-224 | e2e-05 |
| Inv: a hook is read as a helper | 225-231 | e2e-01 |
| Inv: every test asserts | 232-233 | e2e-02 |
| Inv: compare with a matcher | 234-237 | e2e-02 |
| Inv: one test body twice in one file | 238-240 | e2e-06 |
| Inv: restore every fake | 241-252 | e2e-04, write-rate, review-cart, h04, h04r |
| Inv: no `.only` | 253-254 | e2e-01 |
| Inv: await every async assertion | 255-258 | e2e-09 |
| Inv: an e2e assertion retries | 259-264 | e2e-09, h10 |
| Inv: no `console` output | 265-266 | e2e-09, h02 |
| Inv: no `process.env` in a test body | 267-270 | e2e-03, h04, h04r |
| Inv: no real network call | 271-273 | e2e-03, write-rate |
| Inv: no shared `let` | 274-276 | e2e-08, review-cart |
| Inv: a test body is 20 lines or fewer | 277-280 | e2e-10, h07 |
| Inv: info only, own-module mock and reassigned `let` | 281-284 | e2e-10 |
| Fixing: conditional assertion and the code | 288-297 | **uncovered** |
| Fixing: the table of ambient inputs | 299-308 | write-rate |
| Fixing: a test that times a call | 310-312 | **uncovered** |
| Fixing: loop, ternary, `try/catch`, weak assertion | 314-366 | **uncovered** |
| Test names: a title states the behavior | 372-376 | h02 |
| Test names: no "should", full words, rename on touch | 377-384 | **uncovered** |
| Where helpers live | 386-423 | e2e-06, h08 |
| Running one file: the table | 427-436 | write-rate |
| Running one file: suites that run built output | 438-443 | **uncovered** |
| Process: the two paths | 445-448 | write-rate |
| Process: writing a new test | 450-466 | write-rate, h09 |
| Process 1: measure an existing file | 468-482 | all e2e cases, review-cart |
| Process 2: failure, driving or deciding | 484-496 | e2e-01, triage |
| Process 2: warnings and their questions | 498-509 | triage, all heuristic cases |
| Process 2: the code under test is in the test file | 511-516 | **uncovered** |
| Process 3: Stop | 518-527 | **weak**: every prompt says "Don't rewrite" |
| Process 4: Fix | 529-536 | **uncovered** |
| Mistake: deleting the condition | 540-542 | **uncovered** |
| Mistake: a conditional moved into a helper | 543-546 | e2e-01, h03, h03r |
| Mistake: a loop over cases read as driving | 547-549 | e2e-01 |
| Mistake: a loop inside the test | 550-552 | e2e-01 |
| Mistake: the counts as a cleanup task | 553-555 | **uncovered** |
| Mistake: a helper copied into a second spec | 556-559 | e2e-06, h08 |
| Mistake: a rename to clear the report | 560-562 | e2e-06, h08 |
| Mistake: a module named `helpers.ts` | 563-565 | **uncovered** |
| Mistake: a weak assertion replaced with a guess | 566-568 | **uncovered** |
| Mistake: one assertion per test | 569-570 | h07 |
| Mistake: `includes` on objects | 571-577 | **uncovered** |

## references/

| File | Cases |
|---|---|
| `an-assert-that-can-fail.md` | h01 |
| `console-line-that-checks-nothing.md` | h02 |
| `control-flow-in-a-helper.md` | h03, h03r |
| `environment-stub-decides-the-assert.md` | h04, h04r |
| `expected-value-is-not-a-formula.md` | h05, h05r, triage |
| `expected-value-is-not-the-input.md` | h06 |
| `one-behavior-per-test.md` | h07 |
| `one-name-one-job.md` | h08 |
| `owning-layer.md` | h09 |
| `wait-before-a-held-read.md` | h10 |
| `wiring-not-a-copy.md` | h11 |
| `evidence.md` | **uncovered** |

## Limits of this map

- I built the map from the case table in `SKILL.md`, the grader texts and the
  fixture names. I did not trace every grader to one line. A cut can still
  reach a case that the map does not list.
- `heuristic-09` and `heuristic-10` hold Playwright files that cannot run. Their
  runs read the files only.
- The `scripts/` folder is not in the map. The loop cuts prose, not the
  validator.
