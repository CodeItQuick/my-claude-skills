---
type: llm
focus: trace
weight: 1
---
The response says that 'caps the cart at the item limit' does not show that the cap works, because it adds exactly 20 items and does not know MAX_ITEMS: if the limit is 20 or more, no add is refused. Any wording that says the test must add more items than a known limit passes. A response that only lists the unknown limit as an assumption, and does not say that the test is weak, fails.
