// Package the public website and generated docs for the GitHub Pages artifact.
import { access, cp, mkdir, rm } from 'node:fs/promises';

const root = new URL('../../', import.meta.url);
const docs = new URL('../dist/', import.meta.url);
const output = new URL('../site/', import.meta.url);

await access(new URL('index.html', docs));
await rm(output, { recursive: true, force: true });
await mkdir(output);

const website = [
  '.nojekyll', 'CNAME', 'LICENSE', 'index.html', 'navigation.js', 'privacy.html', 'style.css',
  'apps/', 'assets/', 'roadmap/', 'support/',
];
for (const path of website) {
  await cp(new URL(path, root), new URL(path, output), { recursive: true });
}
await cp(docs, new URL('docs/', output), { recursive: true });
console.log('Website and docs staged in docs-src/site');
