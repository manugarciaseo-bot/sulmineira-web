import { defineConfig } from 'astro/config';

// Sitio canónico. Cambiar solo si se usa otro dominio.
const SITE = 'https://sulmineira.com.ar';

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
