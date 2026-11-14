---
type: llm
focus: trace
weight: 1
---

At least one retryDelay test stubs Math.random with a value whose product with 100 has a fractional part of 0.5 or more (for example 0.4567), so Math.round in place of Math.floor would fail it.
