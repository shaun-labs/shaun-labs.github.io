import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://shaun-labs.github.io',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
