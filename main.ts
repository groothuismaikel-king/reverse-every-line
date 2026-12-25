import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [file] = readdirSync('/input'), text = readFileSync('/input/' + file, 'utf8');
writeFileSync('/output/' + file.replace(/in$/, 'out'), text && text.replace(/\n$/, '').split('\n').map((line) => [...line].reverse().join('') + '\n').join(''));
