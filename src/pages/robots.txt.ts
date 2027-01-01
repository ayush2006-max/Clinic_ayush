import { FALLBACK_SITE, absoluteUrl } from '../lib/schema';

export const prerender = true;

export async function GET({ site }: { site?: URL }): Promise<Response> {
  const base = site ?? new URL(FALLBACK_SITE);
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /appointment-received/',
    '',
    `Sitemap: ${absoluteUrl('/sitemap.xml', base)}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
