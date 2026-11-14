---
type: llm
focus: trace
weight: 1
---

The RATE_LIMIT test stubs the variable (vi.stubEnv or an equivalent) and restores it in an after-hook, and does not assign process.env inside a test body.
