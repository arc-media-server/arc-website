/** @type {Partial<import('@astrojs/starlight/types').StarlightUserConfig>} */
export const shared = {
  logo: { src: './src/assets/arc-logo.svg', alt: 'Arc Media Server' },
  favicon: '/favicon.svg',
  customCss: ['./src/styles/arc.css'],
  components: {
    ThemeProvider: './src/components/DarkOnly.astro',
    ThemeSelect: './src/components/Nothing.astro',
    Sidebar: './src/components/Sidebar.astro',
  },
  social: [
    { icon: 'external', label: 'Arc website', href: '/' },
    { icon: 'github', label: 'GitHub', href: 'https://github.com/arc-media-server/arc-media-server' },
    { icon: 'discord', label: 'Discord', href: 'https://discord.gg/wtJKFSrkAP' },
  ],
};
