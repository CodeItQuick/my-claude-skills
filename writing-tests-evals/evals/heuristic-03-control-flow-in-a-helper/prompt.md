---
tags: [skill-creator]
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

seats.test.js passes, but we shipped a bug where confirming a booking also recorded a cancellation. Why did this file not catch it? Don't rewrite it.

Input files: booking.js, seats.test.js
