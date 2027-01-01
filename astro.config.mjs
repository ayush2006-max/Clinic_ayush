import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import { doctors } from './src/data/doctors.ts';
import { services } from './src/data/services.ts';

const site = process.env.PUBLIC_SITE_URL || 'https://www.vatsalyaclinic.in';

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
].join('; ');

const staticSecurityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=()',
  },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
  { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
];

if (site.startsWith('https://')) {
  staticSecurityHeaders.push({
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  });
}

const staticHeaderPaths = [
  '/about/',
  '/appointment-received/',
  '/book/',
  '/contact/',
  '/doctors/',
  ...doctors.map((doctor) => `/doctors/${doctor.slug}/`),
  '/privacy/',
  '/reviews/',
  '/services/',
  ...services.map((service) => `/services/${service.slug}/`),
  '/',
];

const staticHeadersIntegration = {
  name: 'clinic-static-security-headers',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const entries = staticHeaderPaths.map((pathname) => ({
        pathname,
        headers: staticSecurityHeaders,
      }));
      await writeFile(new URL('../_experimentalHeaders.json', dir), JSON.stringify(entries, null, 2));
    },
  },
};

export default defineConfig({
  site,
  output: 'static',
  adapter: node({ mode: 'standalone', experimentalStaticHeaders: true }),
  trailingSlash: 'always',
  integrations: [staticHeadersIntegration],
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
  compressHTML: true,
  devToolbar: { enabled: false },
  security: {
    checkOrigin: true,
    allowedDomains: [
      (() => {
        const url = new URL(site);
        const domain = {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', ''),
        };
        if (url.port) domain.port = url.port;
        return domain;
      })(),
    ],
  },
  server: {
    host: true,
    port: 4321,
  },
});
