import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
const findings = [];
let scanned = 0;
const secret =
  /\bsk-[A-Za-z0-9_-]{24,}|\bAKIA[A-Z0-9]{16}\b|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|(?:api_key|password|client_secret)\s*[:=]\s*["'][^"'\n]{12,}["']/i;
async function scan(path) {
  const entries = await readdir(path, { withFileTypes: true });
  for (const entry of entries) {
    const target = join(path, entry.name);
    if (entry.isDirectory()) await scan(target);
    else if (/\.(?:tsx?|mjs|css|svg|json|txt)$/.test(entry.name)) {
      scanned++;
      const lines = (await readFile(target, 'utf8')).split('\n');
      lines.forEach((line, index) => {
        if (secret.test(line))
          findings.push({
            file: target,
            line: index + 1,
            reason: 'Potential credential; value redacted',
          });
      });
    }
  }
}
for (const path of ['app', 'components', 'lib', 'public', 'scripts', 'tests']) await scan(path);
const report = {
  date: new Date().toISOString(),
  scanned,
  findings,
  limitations:
    'Pattern-based scan of application and public text assets. Does not replace secret rotation, repository history scanning or a penetration test.',
};
await mkdir('test-results', { recursive: true });
await writeFile('test-results/secret-scan.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (findings.length) process.exitCode = 1;
