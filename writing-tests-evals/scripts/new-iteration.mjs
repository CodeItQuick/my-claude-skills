#!/usr/bin/env node
// Creates <workspace>/iteration-<n>/<case>/{with_skill,without_skill}/outputs and an
// eval_metadata.json for each case in ../evals, read from its prompt.md and graders/.
// Usage: node new-iteration.mjs <n> [workspace]
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const skillDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const evalsDir = join(skillDir, 'evals');
const [n, workspaceArg] = process.argv.slice(2);
if (!/^\d+$/.test(n ?? '')) {
    console.error('Usage: node new-iteration.mjs <n> [workspace]');
    process.exit(1);
}
const workspace = workspaceArg ?? join(homedir(), '.claude', 'skills', 'writing-tests-workspace');
const iteration = join(workspace, `iteration-${n}`);
if (existsSync(iteration)) {
    console.error(`${iteration} exists already. Pick the next number.`);
    process.exit(1);
}

// The settings block ends at the second "---"; the body is the prompt or the assertion.
const bodyOf = (text) => text.split(/^---$/m).slice(2).join('---').trim();

for (const name of readdirSync(evalsDir).sort()) {
    const caseDir = join(evalsDir, name);
    const prompt = bodyOf(readFileSync(join(caseDir, 'prompt.md'), 'utf8'));
    const assertions = readdirSync(join(caseDir, 'graders')).sort()
        .map((file) => bodyOf(readFileSync(join(caseDir, 'graders', file), 'utf8')));
    for (const config of ['with_skill', 'without_skill']) {
        mkdirSync(join(iteration, name, config, 'outputs'), { recursive: true });
    }
    writeFileSync(join(iteration, name, 'eval_metadata.json'),
        JSON.stringify({ eval_name: name, prompt, assertions }, null, 2));
    console.log(`${name}: ${assertions.length} assertions`);
}
console.log(iteration);
