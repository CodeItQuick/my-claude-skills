// Prints one sha256 per case: the hash of every file in evals/<case>/graders/, in name order.
// The simplify ledger records these lines; a changed line means the comparison is not valid.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const evals = join(dirname(fileURLToPath(import.meta.url)), '..', 'evals');

for (const name of readdirSync(evals).sort()) {
    const graders = join(evals, name, 'graders');
    const hash = createHash('sha256');
    for (const file of readdirSync(graders).sort()) {
        hash.update(file);
        hash.update(readFileSync(join(graders, file), 'utf8').replace(/\r\n/g, '\n'));
    }
    console.log(`${hash.digest('hex').slice(0, 16)}  ${name}`);
}
