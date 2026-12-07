// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Set `site` to the production URL once a domain is chosen (enables absolute canonical/hreflang URLs).
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: { layout: 'constrained' },
  // React islands for shadcn-style components in src/components/ui (Astro components stay the default).
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
