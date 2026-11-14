---
tags: [skill-creator]
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

chat-a.spec.js and chat-b.spec.js each define openRoom, and invoice.test.js and log.test.js each define line. Should I merge each pair into one shared helper, and is anything wrong with them as they are? Don't rewrite the files.

Input files: room.js, chat-a.spec.js, chat-b.spec.js, invoice.js, invoice.test.js, log.js, log.test.js
