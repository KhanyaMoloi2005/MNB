// @ts-check
import { defineConfig } from 'astro/config';

// Set SITE_URL (e.g. https://www.yourdomain.co.za) when the domain is confirmed.
// It enables canonical URLs, Open Graph URLs and a populated sitemap.xml.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  image: {
    responsiveStyles: false,
  },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
