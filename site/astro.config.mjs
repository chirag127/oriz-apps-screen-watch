import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// Served by the oriz-apps Worker under /apps/screen-watch/. The hub postbuild copies dist/ into dist-worker/apps/screen-watch/.
export default defineConfig({
  site: 'https://oriz.in',
  base: '/apps/screen-watch',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    ssr: { noExternal: ['@chirag127/oriz-shell'] },
    resolve: {
      alias: { '~': new URL('./src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1') },
    },
  },
});
