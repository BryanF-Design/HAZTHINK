# HAZTHINK — sitio web

Next.js 16 (App Router) + React 19 · GSAP ScrollTrigger · Lenis · React Three Fiber.
Dominio: https://www.hazthink.com (Vercel).

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
npm run typecheck
```

## Qué incluye

- **Preloader** con el loto SVG transparente y un degradado crema. Solo se muestra en la primera carga de Inicio por pestaña.
- **Hero 3D** (`components/three/LotusScene.tsx`): el loto reconstruido en 3D; la cámara se encuadra sola a cualquier proporción (sin recortes). Arrastra para girarlo; con scroll se abre.
- **Scroll**: portada con posición sticky en CSS, manifiesto animado y servicios que se apilan si hay espacio suficiente. El proceso se adapta a 1, 2 o 4 columnas y la navegación usa Next Link.
- **Footer animado**: telón, marquee reactivo a la velocidad, pétalos que siguen el cursor, wordmark gigante con letras que saltan, reloj CDMX.
- **Idiomas MX / ES / EN** (`lib/dictionaries.ts`): se elige solo según el idioma del dispositivo y la zona horaria; se puede cambiar en el header, en el menú y en el panel de accesibilidad.
- **Accesibilidad**: tamaño de texto, alto contraste, reducir movimiento, subrayar enlaces, fuente legible, más espaciado y cursor del sistema. Respeta `prefers-reduced-motion`.
- **SEO**: metadatos por página, canonical, Open Graph/Twitter con imagen generada, JSON-LD (Organization, WebSite, ProfessionalService, FAQPage, Breadcrumbs), `sitemap.xml`, `robots.txt`, manifest.
- **Seguridad**: CSP, HSTS (preload), X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP (`next.config.ts`).

## Variables de entorno (Vercel → Settings → Environment Variables)

| Variable | Para qué |
|---|---|
| `NEXT_PUBLIC_GA_ID` | ID de Google Analytics 4 (`G-XXXXXXXXXX`). Activa GA con aviso de cookies y Consent Mode v2. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Código de verificación de Google Search Console (método "etiqueta HTML"). Opcional si verificas por DNS. |

Después de agregarlas, vuelve a desplegar.

## Google Search Console

1. Agrega la propiedad `https://www.hazthink.com` (o dominio `hazthink.com` verificando por DNS).
2. En *Sitemaps* envía: `https://www.hazthink.com/sitemap.xml`.

## Estructura

- `app/` — rutas (`/`, `/nosotros`, `/proyectos`, `/contacto`, `/terminos`, `/privacidad`), sitemap, robots, OG image.
- `components/` — layout global (header, footer, preloader, cursor, transiciones, accesibilidad, analytics) y secciones.
- `lib/` — textos por idioma, textos legales, SEO, estado compartido.
- `public/brand/` — logotipo y loto vectorial sin fondo para las superficies claras.
- `public/cotizacion/` — cotización estática original (`/cotizacion`).

## Portafolio

- Piezas reales de HAZTHINK en `public/work/` (WebP optimizado, máx. 1600 px; reels en MP4 mudo 720 px).
- Datos y orden en `lib/work.ts` (cliente, título ES/EN, categoría, medidas). Las 5 piezas de la portada se eligen en `featured`.
- `/proyectos` muestra la galería con filtros por disciplina y visor a pantalla completa (teclado, swipe y botón de WhatsApp por pieza).
- Para agregar una pieza: exporta la imagen a WebP en `public/work/<slug>.webp` y añade su entrada en `lib/work.ts`.
