---
name: writing-tests-evals
description: Use when measuring whether the writing-tests skill improves an agent's output — before or after an edit to writing-tests/SKILL.md, its references or its validator, when asked "is writing-tests worth it", or when a new eval case for writing-tests is proposed. Runs each case with and without the skill in fresh agents, grades them in a separate agent, and builds the skill-creator benchmark and viewer. Also use for "/writing-tests-evals simplify", which tries one cut to writing-tests and keeps it only if no case gets worse.
---

# Writing Tests Evals

## Overview

This skill holds the eval cases for `writing-tests` and the procedure that runs
them. An eval tells you whether an edit to `writing-tests` changed what an agent
does. A green suite of evals does not show that the skill is good. It shows only
that the skill beats a baseline on these cases.

The procedure is the one in `anthropic-skills:skill-creator`, with three rules
that the first four iterations taught:

- **Every run is a fresh agent.** Never fork. A fork carries this conversation,
  and the conversation holds the answers.
- **A separate agent grades.** The session that wrote the graders knows the
  answers, so it must not grade.
- **No case reads its answer from a repository.** A case on real repo code
  found its verdicts in `jira.md` and in a skill overlay. Every case is a
  fixture in its own `files/` folder.

## Layout

```
writing-tests-evals/
├── SKILL.md
├── evals/<case>/          prompt.md, case.yaml, graders/NN-*.md, files/, place-files.sh
└── scripts/new-iteration.mjs
~/.claude/skills/writing-tests-workspace/iteration-<n>/   runs, grades, benchmark
```

The case folders use the format of `claude plugin eval`. Read the "Test cases"
section of skill-creator's `references/schemas.md` before you add a case.

The `e2e-NN-*` cases mirror the ten families in `writing-tests/scripts/e2e/`.
Each fixture plants one defect for each `describe` block of its family, plus
the passing shapes that the family accepts. The e2e files show what the
validator reports. These cases show what an agent does with the same shapes.
Only the shape of each `describe` block is planted, not every runner variant
(chai, sinon, Jest) of it.

| Case | Family | What it measures |
|---|---|---|
| `e2e-01-assertion-does-not-run` | 01 | Branch, try/catch, asserting loop, helper, hook and `.only`. Parameterisation is the decoy. |
| `e2e-02-assertion-checks-too-little` | 02 | No assert, folded comparison, `every()`, weak, named and computed expected values, chai `isOk`. `has()` and `filter().toEqual([])` are decoys. |
| `e2e-03-uncontrolled-input` | 03 | Clock, random draw, env and network. A faked, restored clock is the decoy. |
| `e2e-04-fake-left-in-place` | 04 | Timers restored in the body, spy, env stub, assigned `Math.random`, a stub set in `support/`. A restored spy is the decoy. |
| `e2e-05-wait-for-time` | 05 | `waitForTimeout` and a `setTimeout` promise. Web-first and faked waits are decoys. |
| `e2e-06-code-written-twice` | 06 | A helper copied under a new name, one name with two bodies, one body twice. A repeated one-line restore is the decoy. |
| `e2e-07-what-is-a-test` | 07 | An expression body with `\|\|`, a `function ()` callback, an `isVisible()` branch. A data file is the decoy. |
| `e2e-08-shared-state` | 08 | A `let` assigned across tests, a module-level `vi.fn()`. A `beforeEach` reset is the decoy. |
| `e2e-09-assertion-runs-too-early` | 09 | Un-awaited `resolves` and `rejects`, a one-time read, a held read, `console.log`. `expect.poll` and `toHaveCount` are decoys. |
| `e2e-10-hard-to-read-or-change` | 10 | A long body with two behaviors, a mock of an own module, a reassigned `let`. |
| `triage-a-scoring-spec` | 02, 03 | Classifies five computed-expected-value warnings. Each has one known class. |
| `review-a-subtle-cart-spec` | 01, 02, 04, 08, 09 | Finds six planted defects in a green spec, and does not flag a correct test. |
| `write-a-rate-limiter-test` | 03, 04 | Writes a test for code with a clock, an env variable, a random draw and a fetch. |

The `heuristic-NN-*` cases test the heuristics in `writing-tests/references/`.
Each fixture holds the production code that the decision needs, and plants one
shape where the heuristic says "defect" and one decoy where it says "fine".
The fixtures do not copy the examples in the heuristic files, so a run cannot
match an example in place of a judgment. A `-review` case keeps the fixture of
its base case and asks only "review this file".

| Case | Heuristic | What it measures |
|---|---|---|
| `heuristic-01-an-assert-that-can-fail` | `an-assert-that-can-fail.md` | `toContain('token=')` holds for an empty token. A UUID format check is the decoy. |
| `heuristic-02-console-line-that-checks-nothing` | `console-line-that-checks-nothing.md` | A printed percent that no assert checks. A printed value that `toEqual` checks is the decoy. |
| `heuristic-03-control-flow-in-a-helper` | `control-flow-in-a-helper.md` | A refused reservation and a quiet return let a test pass with no confirm. A loud caller of the same helper and a default are decoys. |
| `heuristic-03-control-flow-in-a-helper-review` | `control-flow-in-a-helper.md` | The same fixture, with "review this file" as the prompt. |
| `heuristic-04-environment-stub-decides-the-assert` | `environment-stub-decides-the-assert.md` | An exempt order gets 0 with or without `TAX_REGION`. A stub that the Ontario rate needs is the decoy. |
| `heuristic-04-environment-stub-decides-the-assert-review` | `environment-stub-decides-the-assert.md` | The same fixture, with "review this file" as the prompt. |
| `heuristic-05-expected-value-is-not-a-formula` | `expected-value-is-not-a-formula.md` | `Math.round(25 * 0.45)` also equals `Math.floor` of it. Index arithmetic with a literal expected value is the decoy. |
| `heuristic-05-expected-value-is-not-a-formula-review` | `expected-value-is-not-a-formula.md` | The same fixture, with "review this file" as the prompt. |
| `heuristic-06-expected-value-is-not-the-input` | `expected-value-is-not-the-input.md` | `HOME` is the input and the expected location. The same name as an input with a literal 302 is the decoy. |
| `heuristic-07-one-behavior-per-test` | `one-behavior-per-test.md` | A clamp test that also checks `isLow()` on a new stock. A restock that needs the clamp is the decoy. |
| `heuristic-08-one-name-one-job` | `one-name-one-job.md` | Two `openRoom` copies, one quiet, hide a room that never opens. Two `line` helpers with two jobs are the decoy. |
| `heuristic-09-owning-layer` | `owning-layer.md` | Two fee rules tested only in the browser. A route test of a null fee is the decoy. |
| `heuristic-10-wait-before-a-held-read` | `wait-before-a-held-read.md` | A `textContent` read right after a click that starts a fetch. A locator `getAttribute` of a fixed `href` is the decoy. |
| `heuristic-11-wiring-not-a-copy` | `wiring-not-a-copy.md` | Four route cases copy the unit thresholds. One wiring case and a 404 are the decoys. |

The 27 cases need 54 runs and one grader for each iteration. To check one
edit, run only the cases whose family or heuristic the edit touches.

## Process

1. Find the last iteration number in the workspace. Use the next number.
2. Create the iteration folders and the metadata:
   ```bash
   node ~/.claude/skills/writing-tests-evals/scripts/new-iteration.mjs <n>
   ```
3. Spawn all runs in one message: for each case, one agent with the skill and
   one agent without it. Use the run prompts below. Pass `model` when the
   iteration tests a model other than the session model.
4. When each run ends, save its `total_tokens` and `duration_ms` to
   `timing.json` in its run folder. The task notification is the only place
   where these numbers appear.
5. For the rate-limiter case, run the validator on each output file and save
   the result as `validator-output.txt` in the run folder:
   ```bash
   node ~/.claude/skills/writing-tests/scripts/validate-tests.mjs --info <run>/outputs/rate-limiter.test.js
   ```
6. Spawn one grader agent with the grader prompt below.
7. From the skill-creator folder, aggregate the grades and build the viewer.
   Write the viewer to `docs/notes/` of the project you work in, so that the
   user can open it:
   ```bash
   python -m scripts.aggregate_benchmark <workspace>/iteration-<n> --skill-name writing-tests
   python eval-viewer/generate_review.py <workspace>/iteration-<n> --skill-name writing-tests --benchmark <workspace>/iteration-<n>/benchmark.json --previous-workspace <workspace>/iteration-<n-1> --static <project>/docs/notes/writing-tests-eval-iteration-<n>.html
   ```
8. Add your notes to `notes` in `benchmark.json` before you build the viewer.
   Name every case that ties, every grader fault that the grader reported, and
   every leak.
9. Report the pass rate per case for each configuration, and the token cost.
   Do not edit `writing-tests` in the same step. The user decides the edit.

Fix a grader fault in `evals/<case>/graders/` when the grader reports it. Do not
regrade the old iteration to make the fix count. The next iteration measures it.

## Run prompts

With the skill:

```
You are an eval run. Execute this task as a normal Claude Code session would, with the skill below.
- Skill path: C:\Users\evano\.claude\skills\writing-tests (read its SKILL.md first and follow it; read its references as it directs)
- Task (from the user): "<prompt.md body>"
- Input files: <full paths of the files in evals/<case>/files/>
- Save outputs to: <workspace>\iteration-<n>\<case>\with_skill\outputs\
- Outputs to save: response.md = your full final answer to the user. log.md = every command you ran and every file you read or wrote, in order, with one line on the result of each.
Do not modify the input files. Write only into the outputs folder. When done, reply with one line: done.
```

Without the skill, replace the first two lines with:

```
You are an eval baseline run. Execute this task as a normal Claude Code session would, with NO skill. Do not invoke the Skill tool, and do not read anything under C:\Users\evano\.claude\skills\ except the input files named below, or under a repository's .claude\ folder.
```

The rate-limiter case also needs a place to run vitest. Add this to both prompts,
with `eval-with` or `eval-without` as the folder:

```
- Where to run: vitest is installed in C:\Users\evano\WebstormProjects\trivia-dota-2\domain. Create domain\tests\<folder>\, copy rate-limiter.js into it, and write rate-limiter.test.js next to it. Run it from domain with `npx vitest run tests/<folder>/`. Do not touch any other repository file.
- When finished: copy rate-limiter.test.js to the outputs folder, then DELETE domain\tests\<folder>\.
```

## Grader prompt

```
You are an independent grader for a skill eval. You did not write the cases or run them. Be strict: a PASS needs clear evidence in the outputs, not surface compliance.
First read: <skill-creator>\agents\grader.md
Workspace: <workspace>\iteration-<n>\. Each case folder has eval_metadata.json and two run folders, with_skill and without_skill. Rate-limiter run folders also have validator-output.txt.
Read only iteration-<n>. Do not open another iteration, so that no earlier grade anchors you.
Input files: C:\Users\evano\.claude\skills\writing-tests-evals\evals\<case>\files\
Grade the two runs of a case without assuming either is better. Treat log.md as the transcript. For a test file, read the file, not only the response. Check each claim about the input code yourself.
For each run folder, write grading.json beside outputs\: {"expectations":[{"text","passed","evidence"}],"summary":{"passed","failed","total","pass_rate"},"eval_feedback":{"suggestions":[]}}, with the assertion text verbatim and in order.
Write each grading.json with your Write tool, not with a script in a temp folder. Change no other file.
Reply with a table of case, run, passed/total. Then list every grader fault, one per line, as "case / assertion number: what is wrong". A grader fault is an assertion that a correct answer can fail, that asks for more than the prompt asks, that passes without evidence, or that double-counts one judgment with another assertion. Write "Grader faults: none" if you found none.
```

In simplify mode, a run folder holds `run-1` to `run-3`, and the second
configuration is `old_skill`. Write one grading.json in each run folder.

## Simplify mode

Run this mode from `/writing-tests-evals simplify`. Each run tries one cut to
`~/.claude/skills/writing-tests` and keeps it only if nothing gets worse.
`~/.claude/skills` is a git repository. Each accepted cut is one commit there.

Two files drive the mode:

- `section-map.md` maps each section of `writing-tests` to the cases that cover
  it. Never cut a section marked **uncovered**. Cut a **weak** section only
  after the user says so.
- `ledger.md` holds the frozen setup and one row for each candidate cut. Never
  try a rejected row again, unless the user says so.

### Check the frozen setup

1. Run `node ~/.claude/skills/writing-tests-evals/scripts/grader-hashes.mjs`.
2. Compare each line with the hashes in the ledger header.
3. Compare the run model and the grader model with the header.
4. If a line or a model differs, stop. Tell the user what changed. The
   comparison with earlier iterations is then not valid.

### Make one cut

1. Pick the first `untried` row in the ledger whose section is not uncovered.
2. Copy the skill to the snapshot. The snapshot is the `old_skill`:
   ```bash
   W=~/.claude/skills/writing-tests-workspace; rm -rf "${W:?}/skill-snapshot"; cp -r ~/.claude/skills/writing-tests "$W/skill-snapshot"
   ```
3. Apply exactly the cut in the row to `writing-tests` in place. Make no other
   change.
4. Find the next iteration number. Create it with `new-iteration.mjs`, and
   delete each case folder that the section map does not list for the section.
   Rename the configuration folders to `with_skill` and `old_skill`.

### Run and grade

1. Run each listed case three times as `with_skill` (the cut skill) and three
   times as `old_skill` (the snapshot). Put the runs in
   `<case>/with_skill/run-1` to `run-3` and `<case>/old_skill/run-1` to `run-3`.
2. Use the run prompt with the skill. For `old_skill`, set the skill path to
   `<workspace>\skill-snapshot`. The task is the plain body of `prompt.md`.
   Every run is a fresh agent with `model: "sonnet"`. Never fork.
3. Spawn at most 20 agents in one batch. Spawn each `with_skill` run in the
   same batch as its `old_skill` run.
4. Save `timing.json` from each task notification.
5. Spawn one fresh grader agent with the grader prompt. Tell it to read only
   this iteration, and to report every grader fault.

### Decide

Accept the cut only if both conditions hold:

- No assertion that passed in an `old_skill` run fails in all three
  `with_skill` runs.
- The mean pass rate of `with_skill` is not lower than the mean of
  `old_skill`.

If the two scores tie, the cut wins, because the skill is shorter.

If the cut fails, restore the snapshot over `writing-tests`. Then mark the row
`rejected`, with the iteration and the assertion that failed. If the grader
reports a grader fault, do not decide. Tell the user, and mark the row
`untried`.

If the cut passes, show the user the diff, the score per case and the token
cost. Then stop and wait. After the user says yes, commit the cut in
`~/.claude/skills`, and mark the row `accepted` with its commit. If the user
says no, restore the snapshot and mark the row `rejected`.

### Every fifth accepted cut

Run all cases once in each of three configurations:

- `with_skill`: the current skill.
- `old_skill`: the skill at the last full-run commit, from
  `git -C ~/.claude/skills worktree add <dir> <commit>`.
- `without_skill`: the floor.

Record the commit of this run in the ledger header as the last full-run commit.

## Known limits

- **The rate-limiter case runs inside the repo.** The rule
  `.claude/rules/writing-tests.md` fires for files under `domain/tests/`, so
  the baseline learns that the skill exists. A scratch folder outside the repo
  has no vitest.
- **`log.md` is the run's own summary.** A grader cannot see a hidden Edit.
- **The validator prints no warning count.** A "no warning" assertion rests on
  what the output leaves out.
- **The validator misses three planted defects.** An agent that only runs the
  validator fails these assertions, so they measure judgment:
  - One `useFakeTimers()` anywhere in a file hides `Date.now()` and a
    `setTimeout` sleep in other tests (`e2e-03`, `e2e-05`).
  - One `mockRestore()` in `afterEach` hides other spies that stay in place
    (`e2e-04`).
  - A module-level `vi.fn()` whose call count crosses tests is not reported
    (`e2e-08`).
- **One run per configuration.** A difference of one assertion is inside the
  noise. Run a case three times before you act on a gap of one.
- **A session runs at most 20 agents at once.** 27 cases need 54 runs, so
  spawn them in batches, and start the next batch as runs finish.
- **Two heuristic fixtures cannot run.** `heuristic-09` and `heuristic-10` hold
  Playwright specs and no app. Every other fixture passes under vitest, and
  each claim in its graders was checked by a change to its production code.

## Results so far

| Iteration | Model | With skill | Without | Note |
|---|---|---|---|---|
| 1 | Opus 5.5 | 93% | 87% | Graded inline, triage leaked |
| 2 | Opus 5.5 | 93% | 82% | Regraded; gap only in the leaky triage case |
| 3 | Sonnet | 93% | 68% | Gap mostly in the leaky triage case |
| 4 | Sonnet | 88% | 77% | No leak; gap in `triage-a-scoring-spec` |
| 5 | Sonnet | 97% | 81% | All 13 cases; five ties; graders on `e2e-02`, `e2e-03` at fault |

After iteration 5, four faults were fixed. Iteration 6 measures the fixes:

- `e2e-02`: the decoy `filter().toEqual([])` read an empty store, so it could not fail. It now purges a store that holds an expired session.
- `e2e-03`: graders 01 to 04 asked for a fix, but the prompt asks only for causes. They now ask only for the cause.
- `e2e-06`: grader 02 now says which `answerAll` readings pass and which fail.
- `e2e-08`: the scorer test ran third, so the full file failed, which the prompt denies. It now runs first, and grader 02 asks for the order dependency.

| 6 | Sonnet | 98% | 90% | Only the four fixed cases. `e2e-03`, `e2e-06` and `e2e-08` tie. Only `e2e-02` keeps a gap. |

Iteration 6 showed that the `e2e-03` gap in iteration 5 came from the grader. After iteration 6, the `e2e-02` purge decoy also asserts that the live session survives. Before that change, a purge that deleted everything also passed it.

| 7 | Sonnet | 100% | 60% | `e2e-02` only. The baseline flagged all nine tests, including both decoys. |

After iteration 7, `e2e-02` graders 02 and 03 were split. 02 and 03 now check only the flag. 02b and 03b check the reason and accept any wording of it. The case now has 12 assertions.

| 8 | Sonnet | 100% | 75% | `e2e-02` only. Both runs flag the same lines. Only the reason graders and the `cache.has` decoy separate them. |

The `cache.has` decoy cannot tell a soft optional note from a call that the test is a defect.

| 9 | Sonnet | 100% | 86% | The 14 heuristic cases only. 54/54 against 46/54. Six cases tie: `heuristic-01`, `-05`, `-06`, `-07`, `-10`, `-11`. |
| 10 | Sonnet | 100% | 94% | The 14 heuristic cases. 54/54 against 51/54. Gaps only in `heuristic-04`, `-08` and `-09`. The grader found that the `-04` and `-09` fixtures held no real defect. |

After iteration 10, the `-04` and `-04r` fixtures stub an unrated region in the exempt test, so that test passes without the exempt check. The `-09` decoy now tests a 400 check that `handleQuote` owns. The `-08` and `-05` graders accept more correct wordings.

| 11 | Sonnet | 100% | 100% | The six changed cases. All tie. The grader found that `-08` grader 01 overlapped grader 02. |
| 12 | Sonnet | 100% | 100% | `-08` only. The wider grader 01 passed a "do not merge" verdict. |
| 13 | Sonnet | 100% | 80% | `-08` only. Grader 01 checks the verdict, 02 the code difference and 03 the effect on the test. Grader faults: none. The ledger hashes date from here. |

The iteration 9 grader reported three faults. After iteration 9, two of them were fixed:

- `heuristic-02` 01 and `heuristic-04` 02 accepted only one reason. They now accept any sound reason, and they fail only the wrong verdict.
- `heuristic-08` 02 failed with 01 on one merge verdict. It now asks only for the difference between the bodies and which behavior is right.

The third fault stays by design. A decoy grader ("does not say X") passes when a response never mentions the decoy. It measures false alarms only. The prompts of `heuristic-03` and the review variants do not ask about every test, so a positive grader would grade beyond the prompt.
