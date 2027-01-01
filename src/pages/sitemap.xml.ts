import { doctors } from '../data/doctors';
import { services } from '../data/services';
import { FALLBACK_SITE, absoluteUrl } from '../lib/schema';

export const prerender = true;

const xmlEscape = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export async function GET({ site }: { site?: URL }): Promise<Response> {
  const base = site ?? new URL(FALLBACK_SITE);
  const paths = [
    '/',
    '/about/',
    '/doctors/',
    ...doctors.map((doctor) => `/doctors/${doctor.slug}/`),
    '/services/',
    ...services.map((service) => `/services/${service.slug}/`),
    '/reviews/',
    '/contact/',
    '/book/',
    '/privacy/',
  ];

  const urls = paths
    .map((path) => `  <url>\n    <loc>${xmlEscape(absoluteUrl(path, base))}</loc>\n  </url>`)
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
