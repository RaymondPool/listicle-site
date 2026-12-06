import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: replace with your real domain once you have one (used for sitemap + canonical URLs).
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
