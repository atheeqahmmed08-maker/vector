import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const files = ['vector/server.ts', ...readdirSync('vector/src')
  .filter(name => name.endsWith('.ts')).map(name => `vector/src/${name}`)];
for (const file of files) {
  const result = spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
const site = spawnSync(process.execPath, ['scripts/check-site.mjs'], { stdio: 'inherit' });
if (site.status !== 0) process.exit(site.status ?? 1);
console.log(`Checked syntax for ${files.length} TypeScript files.`);

const consent = spawnSync(process.execPath, ["--test", "tests/cookie-consent.test.mjs"], { stdio: "inherit" });
if (consent.status !== 0) process.exit(consent.status ?? 1);
