---
name: writing-tests
description: Use when writing or revising a JavaScript or TypeScript test file, unit or end-to-end — especially when a test needs an if, a loop, a ternary or a try/catch to say what it means. Also use when a test passes but you cannot say which case it exercised, when a suite is green and a bug shipped anyway, or when reviewing a test file for shape rather than coverage.
---
# Writing Tests

## Run
1. Run `node $HOME/.claude/skills/writing-tests/scripts/validate-tests.mjs --info <file>`. Fix every error.
2. For each warning or info hit, read the matching file in `references/` and answer its question.
3. Run the test file with the project runner. Then read every test for the checks below, because the validator misses some.

## Checks
- A branch, a `try/catch`, an asserting loop, a conditional helper or hook, or `.only` stops an `expect` from running. A case table in `describe` is fine.
- No assert, a comparison folded into a boolean, `every()`, a weak matcher, or a named or computed expected value checks too little.
- A real clock, random draw, env value or network call is an uncontrolled input. A faked clock that is restored is fine.
- A timer, spy, env stub or assigned global that no after-hook restores is a leak, also when a `support/` helper sets it. A restored spy is fine.
- `waitForTimeout` or a `setTimeout` promise waits for time. Web-first and faked waits are fine.
- A helper copied under a new name, one name with two bodies, or one body twice is code written twice. A repeated one-line restore is fine.
- An expression body with `||`, a `function ()` callback, or a branch on `isVisible()` is a test that branches. A data file is not a test.
- A `let` assigned across tests, or a module-level mock whose call count crosses tests, is shared state. A `beforeEach` reset is fine.
- An un-awaited `resolves` or `rejects`, a one-time or held read, or a `console.log` asserts too early or not at all. `expect.poll` and `toHaveCount` are fine.
- A long body with two behaviors, a mock of an own module, or a reassigned `let` is hard to read or change.
- One `useFakeTimers()` or one `mockRestore()` in a file does not cover every test. Check each test.
- For each computed expected value, decide if it repeats the code under test. Use a literal if it does.
- A green spec can hide defects. Read every test, and do not flag a correct test.
- For new code with a clock, env value, random draw or fetch, control each input and restore it.

## Heuristics (`references/`)
- `an-assert-that-can-fail.md`: an assert such as `toContain('token=')` holds for an empty value. A format check is fine.
- `console-line-that-checks-nothing.md`: a printed value that no assert checks. A printed value that an assert checks is fine.
- `control-flow-in-a-helper.md`: a helper that returns quietly on a refusal lets a test pass with no check. A loud caller or a default is fine.
- `environment-stub-decides-the-assert.md`: an env stub that the expected value does not need. A stub that the value needs is fine.
- `expected-value-is-not-a-formula.md`: a formula that a wrong implementation also matches, such as `round` against `floor`. Index arithmetic is fine.
- `expected-value-is-not-the-input.md`: the expected value is the input itself. The same input with a literal expected value is fine.
- `one-behavior-per-test.md`: a test that also checks a second behavior. A setup step that the behavior needs is fine.
- `one-name-one-job.md`: two copies of a helper, one quiet, hide a failure. Two helpers with one name and two jobs are fine.
- `owning-layer.md`: a rule tested only in the browser belongs in a lower layer. A route test of an edge value is fine.
- `wait-before-a-held-read.md`: a read right after an action that starts a fetch. A locator read of a fixed value is fine.
- `wiring-not-a-copy.md`: route tests that copy the unit cases. One wiring case and one error case are fine.
