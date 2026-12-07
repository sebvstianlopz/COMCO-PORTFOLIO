// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set `site` to the production URL once a domain is chosen (enables absolute canonical/hreflang URLs).
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: { layout: 'constrained' },
});
