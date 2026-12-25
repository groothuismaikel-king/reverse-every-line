import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const [file] = readdirSync('/input'), data = readFileSync('/input/' + file, 'utf8');
writeFileSync('/output/' + file.replace(/in$/, 'out'), data ? data.replace(/\n$/, '').split('\n').map((line) => [...line].reverse().join('') + '\n').join('') : '');
