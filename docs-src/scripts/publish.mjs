// Astro builds into dist/; the website serves the docs from ../docs, which also holds the
// website's own change notes (docs/changes). Replace everything there except those notes.
import { cp, readdir, rm } from 'node:fs/promises';

const target = new URL('../../docs/', import.meta.url);
const keep = new Set(['changes']);
for (const name of await readdir(target).catch(() => [])) {
  if (!keep.has(name)) await rm(new URL(name, target), { recursive: true, force: true });
}
await cp(new URL('../dist/', import.meta.url), target, { recursive: true });
console.log('docs: copied the built site into ../docs');
