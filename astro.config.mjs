// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://tecnolabmza.com',
  integrations: [sitemap(), react()],
  vite: {
    css: {
      postcss: './postcss.config.js',
    },
  },
});