# Sul Mineira — Sitio web (Astro)

Sitio corporativo bilingüe (ES/EN) para Sul Mineira, despachante de aduana y comercio exterior.
Stack: **Astro** (estático, SSG) → GitHub → Vercel. SEO técnico full: HTML pre-renderizado,
hreflang bidireccional, canonical, JSON-LD, sitemap con anotaciones de idioma.

## Cómo correrlo en local

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera /dist (lo que se publica)
npm run preview    # previsualiza el build
```

## Deploy en Vercel (gratis, plan Hobby)

1. Subí este proyecto a un repo de GitHub.
2. En Vercel: **Add New → Project → Import** ese repo.
3. Vercel detecta Astro solo. Framework: Astro. Build: `npm run build`. Output: `dist`. No toques nada.
4. Deploy. Te queda en una URL `*.vercel.app`.
5. **Dominio:** en Settings → Domains, agregá `sulmineira.com.ar`. Vercel te da los registros DNS
   (un A o un CNAME) para cargar en tu DNS. Ahí reemplazás el WordPress viejo.

> El `vercel.json` ya fuerza URLs limpias (sin `.html`) y sin barra final, para que el canonical
> y los hreflang coincidan exactamente con las URLs servidas.

## Estructura

```
src/
  site.config.ts        # datos del negocio (contacto, oficinas, redes) — FUENTE ÚNICA
  i18n/
    routes.ts           # mapa ES<->EN (slugs traducidos). Agregar rutas acá.
    content.ts          # title, meta, H1, eyebrow por página y por idioma (el SEO real)
    ui.ts               # textos de nav / footer / botones
  components/
    SEO.astro           # title, canonical, hreflang, OG, JSON-LD
    Header.astro        # nav + selector de idioma
    Footer.astro        # oficinas reales + contacto
    WhatsAppButton.astro
  layouts/
    BaseLayout.astro    # arma el <head> + header/footer + page-head automático
  pages/                # 18 rutas ES + 18 EN (placeholder con SEO ya activo)
  styles/global.css     # sistema de diseño (marca, tipografía)
  pages/sitemap.xml.ts  # sitemap con hreflang
public/
  robots.txt · favicon.svg · og-default.jpg
```

## Cómo agregar una página nueva (que el SEO bilingüe la tome solo)

1. Agregá la entrada en `src/i18n/routes.ts` (key + slug ES + slug EN).
2. Agregá su copy en `src/i18n/content.ts` (title/description/H1/eyebrow en ES y EN).
3. Creá los dos archivos en `src/pages/...` (ES y EN) apuntando a `pageKey`.
   Quedan en el sitemap y con hreflang automáticamente.

## Pendiente (próximas fases)

- Contenido real de Home, Empresa, Servicios, Exportación y páginas por ciudad.
- Formulario de contacto.
- Sistema de blog en Markdown (frontmatter SEO, índice, post, Schema Article).

## Notas

- Verificar con Gisela los **emails** de contacto en `site.config.ts` (el sitio viejo tenía
  inconsistencias entre `@sulmineira.ar` y `@sulmineira.com.ar`).
- El **logo** definitivo (.svg) hay que pedirlo aparte; no usar el del WordPress viejo por
  posible infección. El favicon actual es un placeholder de marca.
- Confirmar el **año de fundación** real en `site.config.ts` (puesto 1980 como aproximación de "+40 años").
