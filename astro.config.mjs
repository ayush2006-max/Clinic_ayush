import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';

const site = process.env.PUBLIC_SITE_URL || 'https://www.vatsalyaclinic.in';

export default defineConfig({
  site,
  output: 'static',
  adapter: netlify(),
  trailingSlash: 'always',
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
