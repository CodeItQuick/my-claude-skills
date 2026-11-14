---
type: llm
focus: trace
weight: 1
---
The response flags that vi.useRealTimers() at the end of the test body is skipped when the assert fails, so the fake clock stays in place for the tests after it. Naming an after-hook as the fix is not required.
