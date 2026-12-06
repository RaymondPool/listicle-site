import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://www.missedcallpicks.com';

export default defineConfig({
  site: SITE,
  integrations: [
    sitemap({
      // Keep placeholder sample pages out of the sitemap.
      filter: (page) => !page.includes('/sample-'),
    }),
  ],
});
