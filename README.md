# GEMAK — Sitio Web Corporativo (`gemak.dev`)

Sitio web oficial de **GEMAK · Desarrollo de Software** en República Dominicana, construido con **Next.js (App Router)**, **React**, **TypeScript** y **Tailwind CSS v4**, desplegado en Vercel sobre [`https://gemak.dev`](https://gemak.dev).

## Rutas principales

- `/` — Inicio corporativo, propuesta de valor, vista del catálogo y proceso de trabajo
- `/nosotros` — Historia, Misión, Visión, Valores y capacidades técnicas
- `/sistemas` — Catálogo interactivo de soluciones a medida con filtro por categoría
- `/sistemas/[slug]` — 6 páginas SEO dedicadas generadas estáticamente (`SSG`)
- `/contacto` — Canales directos por WhatsApp (`+1 (809) 965-5507`) y correo corporativo (`administracion@gemak.dev`)
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/.well-known/security.txt`

## Comandos locales

```bash
npm install
npm run dev       # Desarrollo local en http://localhost:3000
npm test          # Pruebas unitarias (Vitest)
npm run typecheck # Verificación de tipos TypeScript
npm run build     # Build de producción estático
```

## Cómo actualizar contenido y catálogo sin CMS

- **Agregar o editar un sistema del catálogo**: edita `src/data/systems.ts`. Cada entrada nueva genera automáticamente su tarjeta en `/sistemas`, su página SEO dedicada `/sistemas/<slug>`, sus datos estructurados `Service` + `BreadcrumbList` y su entrada en `/sitemap.xml`.
- **Activar nuevos correos corporativos (`info@`, `clientes@`, `incidencias@`) o redes sociales**: edita `src/data/site.ts` cambiando `active: true` en el correo correspondiente o agregando URLs al arreglo `socials`.
- **Cabeceras de seguridad**: configuradas en `next.config.ts` (HSTS, CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`).
