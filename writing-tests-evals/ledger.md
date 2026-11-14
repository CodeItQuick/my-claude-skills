# Simplify ledger

This file holds the candidate cuts to `writing-tests` and the frozen setup that
makes their scores comparable. `SKILL.md`, section "Simplify mode", says how to
use it.

## Frozen setup

If one line below differs from the current state, the loop stops. The
comparison is then not valid, and the user decides what to do.

- Run model: sonnet
- Grader model: sonnet
- Last full-run commit: none yet. The first every-fifth run uses the commit
  that holds this ledger as its old_skill.
- Grader hashes, from `node scripts/grader-hashes.mjs`:

```
cc77b90b5dc1f669  e2e-01-assertion-does-not-run
bea64149e226d040  e2e-02-assertion-checks-too-little
d48be9c716291b55  e2e-03-uncontrolled-input
c3ae1723c33b8070  e2e-04-fake-left-in-place
43064c0c6434d9ac  e2e-05-wait-for-time
b7342cdd6ca22137  e2e-06-code-written-twice
8adca039caf39151  e2e-07-what-is-a-test
c8654e145295a1d8  e2e-08-shared-state
390bca73cdd6a671  e2e-09-assertion-runs-too-early
ef6920579bb5a22b  e2e-10-hard-to-read-or-change
de19c798a354d60d  heuristic-01-an-assert-that-can-fail
a9aefb04ae069c4b  heuristic-02-console-line-that-checks-nothing
ed38db9d1a4fdbbf  heuristic-03-control-flow-in-a-helper
f06664846cdc7a2d  heuristic-03-control-flow-in-a-helper-review
61d50cf619102882  heuristic-04-environment-stub-decides-the-assert
d37a5e92052c3a03  heuristic-04-environment-stub-decides-the-assert-review
43c82cfe95b31279  heuristic-05-expected-value-is-not-a-formula
3332a5e4aea96fcf  heuristic-05-expected-value-is-not-a-formula-review
2a4c15aa8b6609ed  heuristic-06-expected-value-is-not-the-input
f325f7f0d7c26ece  heuristic-07-one-behavior-per-test
64ece97566c393f0  heuristic-08-one-name-one-job
360f1da6003a5a46  heuristic-09-owning-layer
0020a43df6f4736f  heuristic-10-wait-before-a-held-read
218faea5364540eb  heuristic-11-wiring-not-a-copy
b39221e72292d5a5  review-a-subtle-cart-spec
94c0d3136336ebd4  triage-a-scoring-spec
3f5b78b89bbf6ff9  write-a-rate-limiter-test
```

The user approved one change to the frozen graders. After iteration 14, review-cart dropped grader 04 and rewrote 05 and 06. The hash above is the new one.

## Candidates

The evidence is a tie: the case scored the same with the skill and without it.
A tie shows that the skill adds nothing on that case. It does not show that
the section is idle, because one run per configuration is noisy.

Rows are in order of the strength of the evidence. The loop takes the first
`untried` row whose section the map does not mark **uncovered**. A `rejected`
row is never tried again unless the user says so. "Mixed" means that a case
for the section showed a gap in another iteration. Rows 1 to 7 have no gap.

| # | Section | Proposed cut | Evidence | Status | Iteration |
|---|---|---|---|---|---|
| 1 | Inv: no shared `let` | Delete the bullet "No `let` that tests share" | e2e-08 tied in iterations 5 and 6. review-cart tied in iteration 4. | accepted 50f2c42 | 14: no decision, grader faults. 15: e2e-08 12/12 both, review-cart 25/27 against 24/27 |
| 2 | Inv: info only | Delete the bullet "Info only" | e2e-10 tied in iteration 5. | untried | |
| 3 | Inv: 20 lines | Delete the measurement sentences. Keep "A test body is 20 lines or fewer. Warning." | e2e-10 tied in iteration 5. h07 tied in iterations 9 and 10. | untried | |
| 4 | Inv: an e2e assertion retries | Delete the last two sentences, on the held `const` and on `toPass` | e2e-09 tied in iteration 5. h10 tied in iterations 9 and 10. | untried | |
| 5 | Inv: await every async assertion | Delete the bullet "Await every async assertion" | e2e-09 tied in iteration 5. | untried | |
| 6 | `references/an-assert-that-can-fail.md` | Delete the "Example" block | h01 tied in iterations 9 and 10. | untried | |
| 7 | `references/expected-value-is-not-the-input.md` | Delete the "Example" block | h06 tied in iterations 9 and 10. | untried | |
| 8 | Inv: no `console` output | Delete the bullet "No `console` output inside a test" | e2e-09 tied in iteration 5. h02 tied in iteration 10. Mixed: h02 showed a gap in iteration 9. | untried | |
| 9 | Inv: no helper body in two spec files | Delete the second half of the bullet, after the first example | e2e-06 tied in iterations 5 and 6. Mixed: h08 showed a gap in iterations 10 and 13. | untried | |
| 10 | Inv: restore every fake | Delete the list of restore calls per runner | e2e-04 tied in iteration 5. review-cart tied in iteration 4. h04 and h04r tied in iteration 11. Mixed: write-rate showed a gap in iteration 5. | untried | |
| 11 | Inv: no real network call | Delete the bullet "No real network call inside a test" | e2e-03 tied in iteration 6. write-rate tied in iteration 4. Mixed: write-rate showed a gap in iteration 5. | untried | |

## Not candidates

- A section that the map marks **uncovered**. No case can show a loss there.
- Process 3 (Stop). The map marks it **weak**. Every prompt says "Don't
  rewrite", so the case cannot show a loss.
- `scripts/`. The loop cuts prose, not the validator.
- A field of a heuristic file. `writing-test-heuristics` requires all six:
  Rule, Apply it, Backed in code, Evidence, Found by and Why no script. Only a
  block outside the six fields, such as "Example", is a candidate.
