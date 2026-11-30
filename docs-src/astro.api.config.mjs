// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightOpenAPI, { openAPISidebarGroups } from 'starlight-openapi';
import { shared } from './starlight.shared.mjs';

export default defineConfig({
  site: 'https://arcmediaserver.org',
  base: '/api',
  srcDir: './api-src',
  outDir: './dist-api',
  trailingSlash: 'always',
  integrations: [
    starlight({
      ...shared,
      title: 'API docs',
      description: 'Build apps, scripts and tools with the Arc Media Server API.',
      editLink: { baseUrl: 'https://github.com/arc-media-server/arc-website/edit/main/docs-src/' },
      plugins: [
        starlightOpenAPI([
          {
            base: 'reference',
            schema: './openapi.json',
            sidebar: { label: 'API reference', collapsed: true, operations: { badges: true } },
          },
        ]),
      ],
      sidebar: [
        { label: 'Get started', items: ['index', 'client-integration'] },
        ...openAPISidebarGroups,
      ],
    }),
  ],
});
