// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightOpenAPI, { openAPISidebarGroups } from 'starlight-openapi';

// Served by the website as https://arcmediaserver.org/docs/.
export default defineConfig({
  site: 'https://arcmediaserver.org',
  base: '/docs',
  // The Pages artifact serves this output alongside the static website.
  outDir: './dist',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Arc Docs',
      description: 'Set up Arc Media Server, add your libraries and watch everywhere.',
      logo: { src: './src/assets/arc-logo.svg', replacesTitle: true, alt: 'Arc Media Server' },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/arc.css'],
      components: {
        // Arc is dark only (owner, 1 November).
        ThemeProvider: './src/components/DarkOnly.astro',
        ThemeSelect: './src/components/Nothing.astro',
      },
      social: [
        { icon: 'external', label: 'Arc website', href: '/' },
        { icon: 'github', label: 'GitHub', href: 'https://github.com/arc-media-server/arc-media-server' },
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/wtJKFSrkAP' },
      ],
      editLink: { baseUrl: 'https://github.com/arc-media-server/arc-website/edit/main/docs-src/' },
      lastUpdated: false,
      plugins: [
        starlightOpenAPI([
          {
            base: 'developers/api',
            schema: './openapi.json',
            sidebar: { label: 'API reference', collapsed: true, operations: { badges: true } },
          },
        ]),
      ],
      sidebar: [
        { label: 'Start here', items: ['index', 'install', 'first-run', 'metadata-keys'] },
        { label: 'Your library', items: ['libraries/add', 'libraries/naming', 'libraries/episode-orders', 'libraries/fix-match', 'libraries/health', 'libraries/organise-and-queue'] },
        { label: 'Watching', items: ['watching/apps', 'watching/playback', 'watching/downloads', 'watching/watch-together', 'watching/hardware'] },
        { label: 'People', items: ['people/profiles', 'people/friends'] },
        { label: 'Away from home', items: ['remote/remote-access', 'remote/reverse-proxy', 'remote/same-address'] },
        { label: 'Looking after Arc', items: ['maintenance/backups', 'maintenance/moving-from-plex-jellyfin', 'maintenance/troubleshooting'] },
        { label: 'Developers', items: ['developers', 'developers/client-integration', ...openAPISidebarGroups] },
      ],
    }),
  ],
});
