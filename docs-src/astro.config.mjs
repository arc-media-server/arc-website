// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { shared } from './starlight.shared.mjs';

// Served by the website as https://arcmediaserver.org/docs/.
export default defineConfig({
  site: 'https://arcmediaserver.org',
  base: '/docs',
  // The Pages artifact serves this output alongside the static website.
  outDir: './dist',
  trailingSlash: 'always',
  integrations: [
    starlight({
      ...shared,
      title: 'Docs',
      description: 'Set up Arc Media Server, add your libraries and watch everywhere.',
      editLink: { baseUrl: 'https://github.com/arc-media-server/arc-website/edit/main/docs-src/' },
      sidebar: [
        { label: 'Start here', items: ['index', 'install', 'first-run', 'metadata-keys'] },
        { label: 'Your library', items: ['libraries/add', 'libraries/naming', 'libraries/episode-orders', 'libraries/fix-match', 'libraries/health', 'libraries/organise-and-queue'] },
        { label: 'Watching', items: ['watching/apps', 'watching/playback', 'watching/downloads', 'watching/watch-together', 'watching/hardware'] },
        { label: 'People', items: ['people/profiles', 'people/friends'] },
        { label: 'Away from home', items: ['remote/remote-access', 'remote/reverse-proxy', 'remote/same-address'] },
        { label: 'Looking after Arc', items: ['maintenance/backups', 'maintenance/move-server', 'maintenance/moving-from-plex-jellyfin', 'maintenance/troubleshooting'] },
      ],
    }),
  ],
});
