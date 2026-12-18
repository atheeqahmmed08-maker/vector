import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, resolve, extname } from 'node:path';
import { Script } from 'node:vm';

const root = resolve('vector');
const pages = readdirSync(root).filter(name => name.endsWith('.html'));
let failures = 0;
function fail(message) { console.error(message); failures++; }
for (const page of pages) {
  const source = readFileSync(resolve(root, page), 'utf8');
  for (const match of source.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = match[1].split(/[?#]/)[0];
    if (!url || /^(?:[a-z]+:|\/|\{)/i.test(url)) continue;
    if (!existsSync(resolve(root, url))) fail(`${page}: missing ${url}`);
  }
  for (const match of source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc=/.test(match[1]) || /application\/ld\+json/.test(match[1])) continue;
    try { new Script(match[2], { filename: page }); }
    catch (error) { fail(`${page}: ${error.message}`); }
  }
}
for (const name of readdirSync(root).filter(name => extname(name) === '.js')) {
  try { new Script(readFileSync(resolve(root, name), 'utf8'), { filename: name }); }
  catch (error) { fail(`${name}: ${error.message}`); }
}
if (failures) process.exitCode = 1;
else console.log(`Checked ${pages.length} HTML pages and local JavaScript successfully.`);
