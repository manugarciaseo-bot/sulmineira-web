// Mapa maestro de rutas. Vincula cada página ES con su equivalente EN (slugs traducidos).
// Lo usan: el componente SEO (hreflang + canonical), el selector de idioma y el sitemap.
// Agregar acá cualquier ruta nueva para que el SEO bilingüe la tome automáticamente.

export interface RouteEntry {
  key: string;
  es: string;
  en: string;
  // priority/changefreq para el sitemap
  priority?: number;
}

export const routes: RouteEntry[] = [
  { key: 'home', es: '/', en: '/en', priority: 1.0 },
  { key: 'empresa', es: '/empresa', en: '/en/about', priority: 0.8 },

  { key: 'servicios', es: '/servicios', en: '/en/services', priority: 0.9 },
  { key: 'servicios.despacho', es: '/servicios/despacho-aduanero', en: '/en/services/customs-brokerage', priority: 0.9 },
  { key: 'servicios.logistica', es: '/servicios/logistica-internacional', en: '/en/services/international-logistics', priority: 0.9 },
  { key: 'servicios.comercializacion', es: '/servicios/comercializacion', en: '/en/services/commercialization', priority: 0.8 },

  { key: 'exportacion', es: '/exportacion', en: '/en/export', priority: 0.9 },
  { key: 'exportacion.vino', es: '/exportacion/vino-granel-mosto', en: '/en/export/bulk-wine-grape-must', priority: 0.9 },
  { key: 'exportacion.aceite', es: '/exportacion/aceite-de-oliva', en: '/en/export/olive-oil', priority: 0.9 },
  { key: 'exportacion.frutas', es: '/exportacion/frutas-secas', en: '/en/export/dried-fruits', priority: 0.9 },
  { key: 'exportacion.agro', es: '/exportacion/agroindustria', en: '/en/export/agribusiness-machinery', priority: 0.8 },

  { key: 'despachante', es: '/despachante-de-aduana', en: '/en/customs-broker', priority: 0.9 },
  { key: 'despachante.mendoza', es: '/despachante-de-aduana/mendoza', en: '/en/customs-broker/mendoza', priority: 0.9 },
  { key: 'despachante.sanjuan', es: '/despachante-de-aduana/san-juan', en: '/en/customs-broker/san-juan', priority: 0.9 },
  { key: 'despachante.larioja', es: '/despachante-de-aduana/la-rioja', en: '/en/customs-broker/la-rioja', priority: 0.9 },
  { key: 'despachante.bsas', es: '/despachante-de-aduana/buenos-aires', en: '/en/customs-broker/buenos-aires', priority: 0.9 },

  { key: 'contacto', es: '/contacto', en: '/en/contact', priority: 0.7 },
  { key: 'blog', es: '/blog', en: '/en/blog', priority: 0.6 },
];

export type Lang = 'es' | 'en';

// Normaliza un path (quita trailing slash salvo raíz).
function norm(p: string): string {
  if (p === '/' || p === '/en') return p;
  return p.replace(/\/$/, '');
}

// Busca la entrada de ruta a partir de un path actual y su idioma.
export function findRoute(path: string, lang: Lang): RouteEntry | undefined {
  const p = norm(path);
  return routes.find((r) => norm(r[lang]) === p);
}

// Devuelve el path equivalente en el otro idioma (para el selector de idioma).
export function alternatePath(path: string, lang: Lang): string {
  const entry = findRoute(path, lang);
  if (!entry) return lang === 'es' ? '/en' : '/';
  return lang === 'es' ? entry.en : entry.es;
}
