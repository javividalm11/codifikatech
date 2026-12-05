import { readdir, readFile, copyFile } from 'node:fs/promises';
import path from 'node:path';

// Next.js on Windows can emit nested RSC segment files instead of dot-separated
// names. Preserve those files and add the names requested by the Next router.
// https://github.com/vercel/next.js/issues/92339
const output = path.resolve('out');
let copied = 0;
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) await walk(source);
    else if (entry.name.endsWith('.txt')) {
      const parts = path.relative(output, source).split(path.sep);
      const index = parts.findIndex((part) => part.startsWith('__next.'));
      if (index === -1 || index === parts.length - 1) continue;
      const target = path.join(output, ...parts.slice(0, index), parts.slice(index).join('.'));
      try { await copyFile(source, target, 1); copied++; }
      catch (error) {
        if (error.code !== 'EEXIST') throw error;
        const [existing, original] = await Promise.all([readFile(target), readFile(source)]);
        if (!existing.equals(original)) throw new Error('Conflicting exported segment files.');
      }
    }
  }
}
await walk(output);
console.log(`Static segment filenames normalized: ${copied}`);
