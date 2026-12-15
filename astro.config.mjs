// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://furkanconcierge.com',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
  image: {
    // Responsive images: Astro generates srcset + modern formats via sharp.
    responsiveStyles: false,
  },
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
