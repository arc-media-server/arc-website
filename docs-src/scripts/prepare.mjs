// Import the OpenAPI specification and client integration guide from the server repository.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const server = 'https://github.com/arc-media-server/arc-media-server/blob/main/docs/';

async function serverDoc(name) {
  if (process.env.ARC_SERVER_DOCS_DIR) {
    const file = resolve(process.env.ARC_SERVER_DOCS_DIR, name);
    console.log(`${name}: from ${file}`);
    return readFile(file, 'utf8');
  }
  const res = await fetch(`https://raw.githubusercontent.com/arc-media-server/arc-media-server/main/docs/${name}`, {
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`${name}: GitHub answered ${res.status}`);
  console.log(`${name}: from arc-media-server main`);
  return res.text();
}

// API reference.
const spec = JSON.parse(await serverDoc('openapi.json'));
// The server's own page links to its bundled guide; here the guide is a page of these docs.
spec.info.description = spec.info.description
  .replace(/\(\/docs\/client-integration\.html\)/g, '(/docs/developers/client-integration/)')
  .replace("The server's /docs/ page is an\ninteractive viewer of the generated OpenAPI contract.",
    'Every Arc server also serves this reference at its own /docs/ page.');
// The generated file has no tags; group endpoints by their first path segment so the reference's
// sidebar reads like the API's sections (Items, Series, Libraries...) instead of one long list.
const groups = new Set();
for (const [path, item] of Object.entries(spec.paths)) {
  const name = path.split('/')[1].replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
  for (const op of Object.values(item)) {
    if (!op || typeof op !== 'object' || !('responses' in op)) continue;
    op.tags = op.tags?.length ? op.tags : [name];
    for (const tag of op.tags) groups.add(tag);
  }
}
const definedTags = new Map((spec.tags ?? []).map((tag) => [tag.name, tag]));
spec.tags = [...groups].sort().map((name) => definedTags.get(name) ?? { name });
await writeFile(new URL('../openapi.json', import.meta.url), JSON.stringify(spec));

// Client integration guide: the server's document with its title moved into front matter and its
// links to other server documents pointed at GitHub (or at the reference here).
let guide = await serverDoc('CLIENT-INTEGRATION.md');
guide = guide
  .replace(/^# .*\n+/, '')
  .replace(/\]\(openapi\.json\)/g, '](/docs/developers/api/)')
  .replace(/\]\(API\.md\)/g, '](/docs/developers/api/)')
  .replace(/\]\(([A-Z][A-Z0-9-]*\.md(?:#[^)]*)?)\)/g, `](${server}$1)`)
  .replace(/`\/docs\/client-integration\.html`/g, '`/docs/client-integration.html` (this page)');
const editUrl = server.replace('/blob/', '/edit/') + 'CLIENT-INTEGRATION.md';
const page = `---
title: Client integration guide
description: Sign in, choose a profile, browse and play through Arc's stable /api/v1.
editUrl: ${editUrl}
---

:::note
This guide is kept with the server, in
[docs/CLIENT-INTEGRATION.md](${server}CLIENT-INTEGRATION.md), and copied here when the website is
built.
:::

${guide}`;
const dir = new URL('../src/content/docs/developers/', import.meta.url);
await mkdir(dir, { recursive: true });
await writeFile(new URL('client-integration.md', dir), page);
