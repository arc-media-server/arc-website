// Package the public website and generated docs for the GitHub Pages artifact.
import { access, cp, glob, mkdir, rm, writeFile } from 'node:fs/promises';
import { sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('../../', import.meta.url);
const docs = new URL('../dist/', import.meta.url);
const apiDocs = new URL('../dist-api/', import.meta.url);
const output = new URL('../site/', import.meta.url);

await Promise.all([docs, apiDocs].map((dir) => access(new URL('index.html', dir))));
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
await cp(apiDocs, new URL('api/', output), { recursive: true });

// Pages serves static files. Stage legacy URLs after Pagefind runs so its
// indexes contain only the current guide and reference pages.
async function redirect(from, to) {
  const dir = new URL(from, output);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL('index.html', dir), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Arc API documentation moved</title>
  <link rel="canonical" href="https://arcmediaserver.org${to}">
  <script>location.replace(${JSON.stringify(to)} + location.search + location.hash);</script>
  <noscript><meta http-equiv="refresh" content="0;url=${to}"></noscript>
</head>
<body><a href="${to}">Continue to the Arc API docs</a></body>
</html>
`);
}

await redirect('docs/developers/', '/api/');
await redirect('docs/developers/client-integration/', '/api/client-integration/');
const reference = new URL('reference/', apiDocs);
await access(new URL('index.html', reference));
for await (const file of glob('**/index.html', { cwd: fileURLToPath(reference) })) {
  const slug = file.split(sep).slice(0, -1).map(encodeURIComponent).join('/');
  const suffix = slug ? slug + '/' : '';
  await redirect('docs/developers/api/' + suffix, '/api/reference/' + suffix);
}
console.log('Website, user guide and API docs staged in docs-src/site');
