import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://erickagrazal.com',
  output: 'static',
  build: {
    assets: '_assets',
  },
});
