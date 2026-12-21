# GEMAK Corporate Website (`gemak.dev`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `gemak.dev` from a single static HTML welcome page into the complete, light-minimalist corporate website for **GEMAK · Desarrollo de Software** using Next.js App Router on Vercel, serving companies, entrepreneurs, and individuals in República Dominicana.

**Architecture:** Static-first Next.js App Router site with TypeScript and Tailwind CSS v4. All brand copy, active contact channels, and the 6 custom-software catalog solutions live in two typed repository files (`src/data/site.ts` and `src/data/systems.ts`), which statically generate `/`, `/nosotros`, `/sistemas`, `/sistemas/[slug]`, `/contacto`, `/sitemap.xml`, and `/robots.txt` at build time (`$0` on Vercel Hobby) with strict HTTP security headers in `next.config.ts`.

**Tech Stack:** Next.js 16 (App Router, SSG), React 19, TypeScript, Tailwind CSS v4, `lucide-react`, `next/font/google` (`Plus Jakarta Sans` + `JetBrains Mono`), `vitest` (unit testing), Vercel Hosting.

**Spec:** [docs/superpowers/specs/2026-12-21-homegemak-corporate-site-design.md](../specs/2026-12-21-homegemak-corporate-site-design.md)

## Global Constraints

- Domain & canonical origin: `https://gemak.dev` (`www.gemak.dev` 308 redirect stays managed at Vercel domain level).
- Geographic focus & locale: República Dominicana (`lang="es-DO"`, `locale: "es_DO"`, `areaServed: "República Dominicana"`).
- Audience tone: welcoming and serious for **empresas, emprendedores y particulares** (anyone wanting a custom system, not only companies).
- Visual direction: corporate light & minimalist (`#FFFFFF` / `#F8FAFC` surfaces, `#E2E8F0` borders, `#0A1120` primary ink, `#475569` secondary ink, `#0B63E5` accessible brand blue, `#1B82FF` / `#38C9FF` accents, `#060B14` dark contrast bands for hero visual card, final CTA, and footer).
- Active contact channels ONLY: WhatsApp `+1 (809) 965-5507` (`https://wa.me/18099655507?text=...`), email `administracion@gemak.dev`, GitHub `https://github.com/gemak-dev`. Do NOT expose uncreated emails (`info@`, `clientes@`, `incidencias@`) in rendered UI, JSON-LD, `security.txt`, or `llms.txt` — keep them inactive in `src/data/site.ts`.
- Honesty constraint: all 6 catalog entries are clearly labeled as custom-built solutions (`A medida`), never fake live SaaS products or fabricated prices/trials; data model also supports future `"producto-propio"` entries.
- Security headers in `next.config.ts`: HSTS (`max-age=63072000; includeSubDomains; preload`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `X-DNS-Prefetch-Control: off`, `X-Permitted-Cross-Domain-Policies: none`, and Next.js-compatible CSP (`default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'; upgrade-insecure-requests`).
- Preserve existing brand assets (`favicon.ico`, `site.webmanifest`, `assets/*`) under `public/` and keep `public/.well-known/security.txt` and `public/llms.txt` updated.
- Repo & deploy target: `github.com/gemak-dev/homeGemak` (`main`) → Vercel project `prj_mziumg8gQ6bS8StsUVV6B2hAskZx` (`team_GsEfgYcW5HwlI5CjO2YyeIT2`, updated to `framework: "nextjs"`).

## Review Focus

- **Unknown `/sistemas/[slug]` routes**: requesting `/sistemas/no-existe` must invoke `notFound()` and render the custom 404 page with HTTP 404 rather than throwing a 500 or rendering an empty shell (pinned in Task 5 test).
- **WhatsApp URL encoding with Spanish accents/punctuation**: `buildWhatsAppUrl(message)` must RFC-3986 encode accented Spanish text (`ó`, `ñ`, `¿`, `?`) and never produce double-encoded URLs or malformed phone formatting (pinned in Task 2 test).
- **Inactive department emails leakage**: `getActiveEmails()` and serialized JSON-LD / `llms.txt` / `security.txt` must exclude `info@`, `clientes@`, and `incidencias@gemak.dev` while `active: false` so visitors never email non-existent mailboxes (pinned in Task 2 & Task 3 tests).
- **Static asset & CSP/CORP regression on Next.js migration**: moving root static files into `public/` must keep `/favicon.ico`, `/assets/og-gemak.jpg`, `/assets/favicon-512x512.png`, `/.well-known/security.txt`, `/llms.txt`, `/robots.txt`, and `/sitemap.xml` returning `200 OK` without breaking Next.js hydration under the configured CSP (pinned in Task 1 & Task 6 verification).
- **Catalog filter empty/all state**: selecting every category in `/sistemas` must return at least one solution, and switching back to `Todas` must restore all 6 solutions without stale state (pinned in Task 5 test).

---

## File Structure

- **Config & root**:
  - `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `.gitignore`, `vercel.json` (trimmed/aligned for Next.js), `README.md`
- **Public static assets (`public/`)**:
  - `public/favicon.ico`, `public/site.webmanifest`, `public/.well-known/security.txt`, `public/llms.txt`, `public/assets/*` (migrated from root `assets/`)
- **Data & domain logic**:
  - `src/data/site.ts` — brand identity, active/inactive emails, WhatsApp, socials, Misión/Visión/Valores, work process
  - `src/data/systems.ts` — typed `SystemSolution[]` catalog (6 solutions) + query helpers
  - `src/lib/contact.ts` — `buildWhatsAppUrl`, `buildMailtoUrl`, `getActiveEmails`
  - `src/lib/seo.ts` — JSON-LD builders (`organizationJsonLd`, `websiteJsonLd`, `serviceJsonLd`, `breadcrumbJsonLd`)
- **Shared UI (`src/components/`)**:
  - `src/components/BrandLogo.tsx` — light/dark GEMAK logo lockup
  - `src/components/Header.tsx` — sticky minimalist header + responsive mobile menu
  - `src/components/Footer.tsx` — obsidian dark corporate footer with internal catalog links
  - `src/components/JsonLd.tsx` — safe JSON-LD script renderer
  - `src/components/SystemCard.tsx` — reusable solution card (`A medida` / `Producto propio`)
  - `src/components/SystemCatalogClient.tsx` — interactive category filter for `/sistemas`
  - `src/components/CopyEmailButton.tsx` — one-click copy for `administracion@gemak.dev`
  - `src/components/CtaBand.tsx` — reusable obsidian CTA section (WhatsApp + email)
- **App Router pages (`src/app/`)**:
  - `src/app/globals.css` — Tailwind v4 theme tokens & base styles
  - `src/app/layout.tsx` — fonts, global metadata (`es-DO`), Header, Footer, global JSON-LD
  - `src/app/page.tsx` — Home (`/`)
  - `src/app/nosotros/page.tsx` — Nosotros, Misión, Visión, Valores (`/nosotros`)
  - `src/app/sistemas/page.tsx` — Catalog index (`/sistemas`)
  - `src/app/sistemas/[slug]/page.tsx` — Dedicated static SEO page per solution (`/sistemas/[slug]`)
  - `src/app/contacto/page.tsx` — Direct contact channels (`/contacto`)
  - `src/app/not-found.tsx` — Branded 404 page
  - `src/app/sitemap.ts` & `src/app/robots.ts` — automatic `/sitemap.xml` & `/robots.txt`
- **Tests (`tests/`)**:
  - `tests/data-and-contact.test.ts`
  - `tests/seo-and-routes.test.ts`
  - `tests/catalog-filter.test.ts`

---

### Task 1: Next.js App Router Scaffold, Security Headers, and Asset Migration

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `src/app/globals.css`, `src/app/layout.tsx` (minimal shell), `src/app/page.tsx` (minimal shell)
- Move/Create: `public/favicon.ico`, `public/site.webmanifest`, `public/.well-known/security.txt`, `public/llms.txt`, `public/assets/*`
- Modify: `.gitignore`, `vercel.json`
- Remove: legacy static root files (`index.html`, `404.html`, `styles.css`, `app.js`, `robots.txt`, `sitemap.xml`, root `assets/`, root `.well-known/`, root `favicon.ico`, root `site.webmanifest`, root `llms.txt`)

**Interfaces:**
- Produces: runnable `npm run dev`, `npm run build`, `npm test`; Next.js security headers in `next.config.ts`; brand assets served from `public/assets/*`.

- [ ] **Step 1: Initialize Next.js + React + TypeScript + Tailwind v4 + Vitest dependencies**
  Create `package.json` with scripts (`dev`, `build`, `start`, `lint`, `test: "vitest run"`), dependencies (`next`, `react`, `react-dom`, `lucide-react`), and devDependencies (`typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `tailwindcss`, `@tailwindcss/postcss`, `vitest`). Run `npm install`.

- [ ] **Step 2: Configure TypeScript, PostCSS, Vitest, `.gitignore`, and `next.config.ts`**
  - `tsconfig.json`: Next.js strict TypeScript with `@/*` → `./src/*` path alias.
  - `postcss.config.mjs`: `@tailwindcss/postcss` plugin.
  - `vitest.config.ts`: alias `@` → `./src`, `environment: "node"`.
  - `.gitignore`: include `node_modules`, `.next`, `out`, `.vercel`, `.env*`.
  - `next.config.ts`: `poweredByHeader: false`, `images: { unoptimized: true }` (clean static rendering for local brand assets without runtime image proxy overhead), and `async headers()` applying all security headers from Global Constraints, plus `Cross-Origin-Resource-Policy: cross-origin` for `/assets/og-gemak.jpg` and favicon assets, and `Content-Type: text/plain; charset=utf-8` for `/.well-known/security.txt` and `/llms.txt`.
  - Remove obsolete static `vercel.json` (Next.js handles clean URLs and `next.config.ts` owns all headers cleanly without duplicating rules).

- [ ] **Step 3: Migrate static brand assets to `public/` and remove legacy root static files**
  - Move `favicon.ico`, `site.webmanifest`, `assets/*` into `public/`.
  - Write updated `public/.well-known/security.txt` (`Contact: mailto:administracion@gemak.dev`, `Expires: 2027-12-31T23:59:59.000Z`, `Preferred-Languages: es, en`, `Canonical: https://gemak.dev/.well-known/security.txt`).
  - Write updated `public/llms.txt` referencing `https://gemak.dev`, `/nosotros`, `/sistemas`, the 6 custom solutions, `https://github.com/gemak-dev`, WhatsApp `+1 (809) 965-5507`, and `administracion@gemak.dev` only.
  - Delete legacy root `index.html`, `404.html`, `styles.css`, `app.js`, `robots.txt`, `sitemap.xml`, `llms.txt`, `favicon.ico`, `site.webmanifest`, `.well-known/`, `assets/`.

- [ ] **Step 4: Create minimal `src/app/globals.css`, `src/app/layout.tsx`, and `src/app/page.tsx` and verify build**
  Define GEMAK Tailwind v4 `@theme` color and font tokens in `src/app/globals.css`.
  Run: `npm run build`
  Expected: exits 0 with clean Next.js static build.

- [ ] **Step 5: Commit**
  ```bash
  git add -A
  git commit -m "chore: migrate homeGemak scaffold to Next.js App Router with Tailwind v4 and security headers"
  ```

---

### Task 2: Brand & Catalog Data Layer (`site.ts`, `systems.ts`, `contact.ts`)

**Files:**
- Create: `src/data/site.ts`, `src/data/systems.ts`, `src/lib/contact.ts`
- Test: `tests/data-and-contact.test.ts`

**Interfaces:**
- Consumes: TypeScript config (`@/*` alias) from Task 1.
- Produces:
  - `SITE_CONFIG`, `MISSION_VISION_VALUES`, `WORK_PROCESS` from `src/data/site.ts`
  - `SystemCategory`, `DeliveryType`, `SystemSolution`, `SYSTEM_CATEGORIES`, `SYSTEMS`, `getSystemBySlug(slug: string): SystemSolution | undefined`, `getRelatedSystems(slug: string, limit?: number): SystemSolution[]`, `filterSystemsByCategory(category: SystemCategory | "Todas"): SystemSolution[]` from `src/data/systems.ts`
  - `buildWhatsAppUrl(message: string): string`, `buildMailtoUrl(subject: string, body?: string, email?: string): string`, `getActiveEmails(): DepartmentEmail[]` from `src/lib/contact.ts`

- [ ] **Step 1: Write failing unit tests in `tests/data-and-contact.test.ts`**
  Assert:
  - `SYSTEMS` has 6 entries with exact slugs (`gestion-empresarial-erp`, `reservas-y-citas`, `portal-clientes-crm`, `control-operativo-logistica`, `plataformas-web-ecommerce`, `automatizacion-integraciones-ia`), all unique, all `deliveryType: "a-medida"`, each with `modules.length >= 5`, `idealFor.length >= 3`, `benefits.length >= 3`.
  - Every category in `SYSTEM_CATEGORIES` returns at least 1 item via `filterSystemsByCategory`, and `"Todas"` returns all 6.
  - `getSystemBySlug("no-existe")` returns `undefined`; `getRelatedSystems("gestion-empresarial-erp", 2)` returns 2 distinct systems not including the current slug.
  - `buildWhatsAppUrl("Hola GEMAK, quiero cotizar: Gestión Empresarial (¿disponible?)")` starts with `https://wa.me/18099655507?text=` and properly encodes accented characters and punctuation without double-encoding.
  - `getActiveEmails()` returns ONLY `administracion@gemak.dev` (`length === 1`) and does NOT include `info@`, `clientes@`, or `incidencias@gemak.dev`.

- [ ] **Step 2: Run tests to verify they fail**
  Run: `npm test`
  Expected: FAIL (modules do not exist yet).

- [ ] **Step 3: Implement `src/data/site.ts`, `src/data/systems.ts`, and `src/lib/contact.ts`**
  - `src/data/site.ts`: populate exact approved copy for Quiénes somos, Misión, Visión, 5 Valores, 4-step process, RD coverage, hours (`Lunes a Viernes, 9:00 a.m. – 6:00 p.m. (AST)`), WhatsApp `18099655507`, `primaryEmail: "administracion@gemak.dev"`, `departmentEmails` (only `administracion` has `active: true`), and `socials` (`github: "https://github.com/gemak-dev"`, optional fields empty/omitted).
  - `src/data/systems.ts`: populate all 6 solutions with concrete, honest Spanish copy for both individuals/entrepreneurs and companies in República Dominicana, clear modules, benefits, architecture highlights, and system-specific WhatsApp prompts.
  - `src/lib/contact.ts`: implement `buildWhatsAppUrl`, `buildMailtoUrl`, `getActiveEmails`.

- [ ] **Step 4: Run tests to verify they pass**
  Run: `npm test`
  Expected: PASS (all tests in `tests/data-and-contact.test.ts` green).

- [ ] **Step 5: Commit**
  ```bash
  git add src/data/site.ts src/data/systems.ts src/lib/contact.ts tests/data-and-contact.test.ts
  git commit -m "feat: add typed GEMAK site config, 6-solution catalog data, and contact helpers"
  ```

---

### Task 3: SEO Engine, Global Layout, Navigation Header, Footer, and Shared Brand Components

**Files:**
- Create: `src/lib/seo.ts`, `src/components/JsonLd.tsx`, `src/components/BrandLogo.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/CtaBand.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/not-found.tsx`
- Modify: `src/app/layout.tsx`, `src/app/globals.css`
- Test: `tests/seo-and-routes.test.ts`

**Interfaces:**
- Consumes: `SITE_CONFIG`, `SYSTEMS` from Task 2; `buildWhatsAppUrl`, `buildMailtoUrl`, `getActiveEmails` from Task 2.
- Produces:
  - `organizationJsonLd()`, `websiteJsonLd()`, `serviceJsonLd(system: SystemSolution)`, `breadcrumbJsonLd(items: Array<{ name: string; url: string }>)` from `src/lib/seo.ts`
  - `JsonLd`, `BrandLogo`, `Header`, `Footer`, `CtaBand` reusable components
  - `sitemap()` and `robots()` Next.js metadata routes

- [ ] **Step 1: Write failing tests in `tests/seo-and-routes.test.ts`**
  Assert:
  - `organizationJsonLd()` contains `name: "GEMAK"`, `url: "https://gemak.dev/"`, `email: "administracion@gemak.dev"`, `telephone: "+1-809-965-5507"`, `areaServed.name: "República Dominicana"`, `sameAs: ["https://github.com/gemak-dev"]`, and serialized JSON never contains `info@gemak.dev`, `clientes@gemak.dev`, or `incidencias@gemak.dev`.
  - `serviceJsonLd(SYSTEMS[0])` has `@type: "Service"`, `provider["@id"]: "https://gemak.dev/#organization"`, and `url: "https://gemak.dev/sistemas/gestion-empresarial-erp"`.
  - `sitemap()` returns 10 entries (`/`, `/nosotros`, `/sistemas`, `/contacto`, plus all 6 `/sistemas/[slug]`), all starting with `https://gemak.dev`.
  - `robots()` allows `/` and sets `sitemap: "https://gemak.dev/sitemap.xml"`.

- [ ] **Step 2: Run tests to verify they fail**
  Run: `npm test`
  Expected: FAIL (`src/lib/seo.ts`, `sitemap.ts`, `robots.ts` not found).

- [ ] **Step 3: Implement `src/lib/seo.ts`, `sitemap.ts`, `robots.ts`, shared components, `layout.tsx`, and `not-found.tsx`**
  - `BrandLogo.tsx`: renders `favicon.svg` (32×32 rounded dark mark) + crisp `GEMAK` wordmark with `variant: "light" | "dark"`.
  - `Header.tsx` (Client Component for mobile drawer + active link highlight): fixed light frosted bar, links (`Inicio`, `Sistemas`, `Nosotros`, `Contacto`), primary blue `Cotizar por WhatsApp` button, accessible mobile toggle.
  - `Footer.tsx`: obsidian `#060B14` corporate band with logo, RD description, site navigation, links to all 6 `/sistemas/[slug]` solutions, active email `administracion@gemak.dev`, WhatsApp `+1 (809) 965-5507`, GitHub `gemak-dev`, copyright, and `/.well-known/security.txt` link.
  - `CtaBand.tsx`: obsidian `#060B14` conversion banner with electric-blue highlight, WhatsApp CTA, and `administracion@gemak.dev` secondary button.
  - `src/app/layout.tsx`: loads `Plus Jakarta Sans` and `JetBrains Mono` via `next/font/google`, sets `lang="es-DO"`, full `metadata` (`metadataBase: new URL("https://gemak.dev")`, `es_DO`, favicons, OG/Twitter with `/assets/og-gemak.jpg`), injects `organizationJsonLd()` + `websiteJsonLd()` via `JsonLd`, and wraps pages with `Header` + `<main>` + `Footer`.
  - `src/app/not-found.tsx`: clean light corporate 404 page with navigation back to `/` and `/sistemas`.

- [ ] **Step 4: Run tests and build check**
  Run: `npm test; npm run build`
  Expected: all tests PASS, Next.js build exits 0.

- [ ] **Step 5: Commit**
  ```bash
  git add src/lib/seo.ts src/components/ src/app/layout.tsx src/app/globals.css src/app/sitemap.ts src/app/robots.ts src/app/not-found.tsx tests/seo-and-routes.test.ts
  git commit -m "feat: add corporate layout, navigation, SEO JSON-LD, sitemap, and robots"
  ```

---

### Task 4: Home Page (`/`) and Nosotros Page (`/nosotros`)

**Files:**
- Create: `src/components/SystemCard.tsx`, `src/app/nosotros/page.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `SITE_CONFIG`, `MISSION_VISION_VALUES`, `WORK_PROCESS`, `SYSTEMS` from Task 2; `buildWhatsAppUrl`, `buildMailtoUrl` from Task 2; `CtaBand`, `JsonLd`, `breadcrumbJsonLd` from Task 3.
- Produces: `SystemCard` component (reused in Task 5), complete Home page (`/`), complete Nosotros page (`/nosotros`).

- [ ] **Step 1: Build `src/components/SystemCard.tsx`**
  Minimalist light card (`#FFFFFF`, `border-slate-200`, subtle blue hover accent) displaying Lucide icon, category label, modality badge (`A medida` / `Producto propio`), title, 2-line summary, top 3 module highlights, and action links (`Ver detalles →` to `/sistemas/[slug]` + optional quick WhatsApp quote button).

- [ ] **Step 2: Build complete Home page (`src/app/page.tsx`)**
  Implement all 6 sections from the spec:
  1. Asymmetric light hero with RD badge, H1 *"Software sólido y a la medida para tus ideas y tu negocio"*, copy welcoming companies, entrepreneurs, and individuals, CTAs (`Explorar catálogo` + `Cotizar por WhatsApp`), and obsidian `#060B14` right-hand GEMAK brand/standards panel showcasing `/assets/gemak-mark.jpg` seamlessly masked + key engineering pillars.
  2. Trust & standards strip (100% adaptable a tu idea o negocio, seguridad desde el diseño, acompañamiento cercano en RD y remoto).
  3. 6-solution catalog preview grid (`SystemCard` × 6) + link to `/sistemas`.
  4. 4-step process section (`WORK_PROCESS`).
  5. Brief "Sobre GEMAK" highlight block with link to `/nosotros`.
  6. `CtaBand` dark conversion footer lead-in.

- [ ] **Step 3: Build complete Nosotros page (`src/app/nosotros/page.tsx`)**
  Export dedicated `metadata` (title, description, canonical `https://gemak.dev/nosotros`) + `BreadcrumbList` JSON-LD. Include:
  1. Editorial hero ("Sobre GEMAK" — quiénes somos, enfoque para personas, emprendedores y empresas en RD).
  2. Clean 2-column Misión & Visión cards (using exact approved copy from `MISSION_VISION_VALUES`).
  3. 5 Valores grid with clean architectural numbering (`01`–`05`).
  4. Capacidades técnicas & metodología de trabajo (web, plataformas operativas, arquitectura en la nube, automatización e IA, seguridad).
  5. `CtaBand` to invite conversations.

- [ ] **Step 4: Verify TypeScript & static build**
  Run: `npm run build`
  Expected: `/` and `/nosotros` statically generated with 0 TypeScript or lint errors.

- [ ] **Step 5: Commit**
  ```bash
  git add src/components/SystemCard.tsx src/app/page.tsx src/app/nosotros/page.tsx
  git commit -m "feat: build Home and Nosotros pages with corporate light design and GEMAK identity"
  ```

---

### Task 5: Interactive Catalog (`/sistemas`) and Dedicated Solution Pages (`/sistemas/[slug]`)

**Files:**
- Create: `src/components/SystemCatalogClient.tsx`, `src/app/sistemas/page.tsx`, `src/app/sistemas/[slug]/page.tsx`
- Test: `tests/catalog-filter.test.ts`

**Interfaces:**
- Consumes: `SYSTEMS`, `SYSTEM_CATEGORIES`, `getSystemBySlug`, `getRelatedSystems`, `filterSystemsByCategory` from Task 2; `buildWhatsAppUrl`, `buildMailtoUrl` from Task 2; `serviceJsonLd`, `breadcrumbJsonLd`, `JsonLd`, `CtaBand` from Task 3; `SystemCard` from Task 4.
- Produces: static `/sistemas` page and 6 statically pre-rendered `/sistemas/[slug]` pages.

- [ ] **Step 1: Write failing test in `tests/catalog-filter.test.ts`**
  Assert:
  - `generateStaticParams()` from `src/app/sistemas/[slug]/page.tsx` returns all 6 slugs.
  - `generateMetadata({ params: Promise.resolve({ slug: "gestion-empresarial-erp" }) })` returns canonical `https://gemak.dev/sistemas/gestion-empresarial-erp` and title mentioning `GEMAK`.
  - `generateMetadata({ params: Promise.resolve({ slug: "no-existe" }) })` returns fallback metadata without throwing; rendering the page component for `"no-existe"` calls `notFound()`.
  - `filterSystemsByCategory` cycling through every category and back to `"Todas"` always returns non-empty results and restores all 6 items.

- [ ] **Step 2: Run tests to verify they fail**
  Run: `npm test`
  Expected: FAIL (`src/app/sistemas/[slug]/page.tsx` not found).

- [ ] **Step 3: Implement `SystemCatalogClient.tsx`, `src/app/sistemas/page.tsx`, and `src/app/sistemas/[slug]/page.tsx`**
  - `SystemCatalogClient.tsx` (`"use client"`): category pill buttons (`Todas` + `SYSTEM_CATEGORIES`), accessible `aria-pressed`, live count badge, renders `SystemCard` grid.
  - `src/app/sistemas/page.tsx`: dedicated metadata + `BreadcrumbList` JSON-LD, clear intro stating every solution is built to order for companies, entrepreneurs, or personal projects, `SystemCatalogClient`, and *"¿Tienes otra idea o proyecto propio?"* custom-idea CTA band.
  - `src/app/sistemas/[slug]/page.tsx`: `dynamicParams = false`, `generateStaticParams`, `generateMetadata`, calls `notFound()` when slug is unknown, renders `Service` + `BreadcrumbList` JSON-LD, breadcrumb trail, hero with prefilled WhatsApp & email CTAs, *"El desafío que resuelve & Para quién es ideal"* (individuals + companies), 6 customizable modules grid, operational & security standards block, 2 related systems (`getRelatedSystems`), and `CtaBand`.

- [ ] **Step 4: Run tests and full static build**
  Run: `npm test; npm run build`
  Expected: all tests PASS; Next.js build output lists `/sistemas` and all 6 `/sistemas/<slug>` routes as statically pre-rendered (`●`).

- [ ] **Step 5: Commit**
  ```bash
  git add src/components/SystemCatalogClient.tsx src/app/sistemas/page.tsx src/app/sistemas/[slug]/page.tsx tests/catalog-filter.test.ts
  git commit -m "feat: add interactive systems catalog and 6 dedicated SEO solution pages"
  ```

---

### Task 6: Contact Page (`/contacto`), Vercel Next.js Deploy, and Live Verification

**Files:**
- Create: `src/components/CopyEmailButton.tsx`, `src/app/contacto/page.tsx`
- Modify: `README.md`

**Interfaces:**
- Consumes: `SITE_CONFIG`, `buildWhatsAppUrl`, `buildMailtoUrl`, `getActiveEmails` from Task 2; `JsonLd`, `breadcrumbJsonLd` from Task 3.
- Produces: complete `/contacto` page, updated `README.md`, live production deployment on `https://gemak.dev`.

- [ ] **Step 1: Implement `CopyEmailButton.tsx` and `src/app/contacto/page.tsx`**
  - `CopyEmailButton.tsx` (`"use client"`): copies `administracion@gemak.dev` to clipboard with accessible confirmation state ("Copiado") and safe fallback.
  - `src/app/contacto/page.tsx`: dedicated metadata + `BreadcrumbList` JSON-LD, 3 clean cards:
    1. **WhatsApp directo (`+1 (809) 965-5507`)** with 3 prefilled intent links (*Cotizar un sistema o idea personal a medida*, *Agendar una reunión / demo*, *Consultas generales o soporte*).
    2. **Correo corporativo (`administracion@gemak.dev`)** with `CopyEmailButton` and direct `Enviar correo` button (rendered dynamically from `getActiveEmails()` so activating future Zoho mailboxes in `src/data/site.ts` automatically surfaces them).
    3. **Presencia oficial y atención**: República Dominicana (presencial y remoto), horario L–V 9:00 a.m. – 6:00 p.m. (AST / UTC-4), GitHub `https://github.com/gemak-dev` (any other socials rendered only when configured).
  - Update `README.md` documenting how to run locally (`npm run dev`, `npm test`, `npm run build`) and how to add a new system in `src/data/systems.ts` or activate new emails in `src/data/site.ts`.

- [ ] **Step 2: Run full test suite and production build locally**
  Run: `npm test; npm run build`
  Expected: all Vitest suites PASS, `next build` exits 0 with all routes statically generated.

- [ ] **Step 3: Commit and push to `gemak-dev/homeGemak`**
  ```bash
  git add src/components/CopyEmailButton.tsx src/app/contacto/page.tsx README.md
  git commit -m "feat: add Contact page with WhatsApp intents and corporate contact cards"
  git push origin main
  ```

- [ ] **Step 4: Update Vercel project framework to `nextjs` and deploy to production**
  - Call `vercel-plugin_vercel` `update_project` on `prj_mziumg8gQ6bS8StsUVV6B2hAskZx` (`team_GsEfgYcW5HwlI5CjO2YyeIT2`) setting `framework: "nextjs"`.
  - Call `create_deployment` from `gemak-dev/homeGemak` (`main`) targeting `production`.
  - Poll `get_deployment` until `state === "READY"`.

- [ ] **Step 5: Verify live site, all routes, assets, SEO, and security headers on `https://gemak.dev`**
  Run `curl.exe` verification script checking:
  - `200 OK` on `/`, `/nosotros`, `/sistemas`, `/contacto`, all 6 `/sistemas/<slug>`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/.well-known/security.txt`, `/favicon.ico`, `/assets/og-gemak.jpg`, `/assets/favicon-512x512.png`.
  - `404` on `/sistemas/no-existe` and `/ruta-inexistente`.
  - `308` redirect on `https://www.gemak.dev`.
  - Presence of `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` headers on `/`.
  - Confirm `administracion@gemak.dev` and `+1 (809) 965-5507` appear live and inactive emails (`info@`, `clientes@`, `incidencias@`) do NOT appear on `/`, `/contacto`, `/.well-known/security.txt`, or `/llms.txt`.
