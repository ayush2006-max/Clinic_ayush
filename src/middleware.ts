import { defineMiddleware } from 'astro:middleware';

const FALLBACK_SITE = 'https://www.vatsalyaclinic.in';

const siteOrigin = (): string => {
  try {
    return new URL(process.env.PUBLIC_SITE_URL || FALLBACK_SITE).origin;
  } catch {
    return FALLBACK_SITE;
  }
};

const isHttpsRequest = (request: Request): boolean => {
  try {
    if (new URL(request.url).protocol === 'https:') return true;
  } catch {
  }
  return (request.headers.get('x-forwarded-proto') ?? '').split(',')[0].trim().toLowerCase() === 'https';
};

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const { request } = context;

  const headers = new Headers(response.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=()');
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Cross-Origin-Resource-Policy', 'same-origin');
  headers.set('X-Permitted-Cross-Domain-Policies', 'none');

  if (import.meta.env.PROD) {
    const csp = [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self'",
      "img-src 'self' data:",
      "font-src 'self'",
      "connect-src 'self'",
      "manifest-src 'self'",
      "frame-src https://www.google.com https://maps.google.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
      "worker-src 'none'",
    ];

    if (isHttpsRequest(request)) {
      csp.push('upgrade-insecure-requests');
    }

    headers.set('Content-Security-Policy', csp.join('; '));

    if (siteOrigin().startsWith('https://')) {
      headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
  }

  const url = new URL(request.url);
  const pathname = url.pathname;

  if (pathname.startsWith('/api/')) {
    headers.set('Cache-Control', 'no-store');
  } else if (!headers.has('Cache-Control')) {
    if (pathname.startsWith('/_astro/') || pathname.startsWith('/fonts/')) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (/\.(?:woff2|png|jpe?g|webp|avif|svg|ico|webmanifest)$/i.test(pathname)) {
      headers.set('Cache-Control', 'public, max-age=86400');
    } else {
      headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
    }
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
