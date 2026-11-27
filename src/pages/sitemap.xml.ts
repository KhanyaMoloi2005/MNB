import type { APIRoute } from 'astro';
import { services } from '../data/services';

const paths = ['/', '/about/', '/services/', ...services.map((s) => `/services/${s.slug}/`), '/industries/', '/contact/', '/privacy/'];

// Absolute URLs require SITE_URL to be set at build time (see astro.config.mjs).
export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n')
    : '  <!-- Set SITE_URL at build time to populate this sitemap -->';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
