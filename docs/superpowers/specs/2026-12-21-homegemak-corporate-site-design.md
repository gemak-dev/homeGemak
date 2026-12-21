# Diseño del Sitio Web Corporativo de GEMAK (`gemak.dev`)

- **Fecha**: 2026-12-21
- **Repositorio**: `github.com/gemak-dev/homeGemak`
- **Dominio de producción**: `https://gemak.dev` (con redirección `308` desde `https://www.gemak.dev`)
- **Estado**: Aprobado para implementación

---

## 1. Propósito y el porqué

`gemak.dev` hoy funciona como una ventana estática de bienvenida ("Próximamente"). El objetivo es evolucionarlo al **sitio web oficial de GEMAK · Desarrollo de Software**, enfocado principalmente en **República Dominicana** y abierto tanto a **empresas y negocios** como a **emprendedores y particulares** que quieran construir un sistema a la medida para cualquier necesidad o idea.

El sitio cumple dos propósitos centrales:
1. **Generar confianza y seriedad** frente a clientes particulares, emprendedores, empresas, socios y aliados que evalúan construir su proyecto con GEMAK.
2. **Convertir visitas en conversaciones reales** (solicitudes de cotización, consultas de ideas a medida y demos) canalizadas de forma directa y sin fricción hacia **WhatsApp** (`+1 (809) 965-5507`) y el correo corporativo operativo (`administracion@gemak.dev`).

Como GEMAK aún no comercializa productos SaaS prefabricados, el catálogo debe presentar con **total honestidad** las soluciones que la empresa diseña y desarrolla **a la medida**, pero con una estructura de datos preparada para sumar futuros *Productos Propios* cuando se lancen.

---

## 2. Objetivos, No-Objetivos y Anti-Objetivos

### Objetivos
- Comunicar con claridad quién es GEMAK, su enfoque de ingeniería y su **Misión, Visión y Valores** (presentados como marca/estudio profesional).
- Ofrecer un **catálogo de 6 soluciones a medida** con **página dedicada por cada sistema** (`/sistemas/[slug]`) optimizada para SEO local en República Dominicana y con llamada a la acción directa por WhatsApp (mensaje contextual prellenado por sistema).
- Adoptar una **estética corporativa clara y minimalista** (fondos blancos y pizarra muy limpios, tipografía oscura sobria y acentos en obsidiana y azul eléctrico GEMAK) que integre de forma natural el emblema hexagonal metálico de la marca.
- Mantener la administración del catálogo en un **único archivo tipado en el repositorio** (`src/data/systems.ts`), desplegable gratis (`$0`) en Vercel Hobby con latencia instantánea.
- Mantener un estándar alto de **SEO técnico/local** (`sitemap.xml` automático, `robots.txt`, `llms.txt`, JSON-LD `Organization`/`WebSite`/`Service`/`BreadcrumbList`, favicons existentes) y **seguridad HTTP** (HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, CSP).

### No-Objetivos (fuera de alcance en esta versión)
- Sin backend de formulario de contacto ni base de datos (el contacto va directo por WhatsApp y correo).
- Sin precios públicos ni calculadoras de cotización automatizadas.
- Sin registro/inicio de sesión de usuarios, pasarela de pagos ni panel de administración visual (CMS).
- Sin fotos ni biografías personales de fundadores/miembros del equipo por ahora.
- Sin publicar en la web los buzones aún no creados (`info@`, `clientes@`, `incidencias@gemak.dev`); hoy solo está operativo `administracion@gemak.dev` (la configuración central queda lista para activarlos en una sola línea cuando existan).

### Anti-Objetivos (qué haría fracasar el proyecto aunque funcione técnicamente)
- **Fingir productos inexistentes**: no usar capturas falsas ni botones engañosos de "Crear cuenta gratis" o "Probar demo en vivo" en sistemas a medida. Toda ficha debe dejar claro que se construye y adapta a las necesidades de cada cliente (sea particular, emprendedor o empresa).
- **Perder la identidad de GEMAK al pasar a modo claro**: el logo hexagonal tiene base oscura; pegarlo sin tratamiento sobre un fondo blanco plano se vería improvisado. Debe integrarse mediante contenedores/bandas oscuras cuidadas o su versión vectorial limpia (`favicon.svg` / wordmark adaptado).
- **Romper integraciones o SEO ya verificados**: no perder los assets de marca, `favicon.ico`, `site.webmanifest`, `/.well-known/security.txt`, `/llms.txt`, ni las rutas canónicas en `https://gemak.dev`.

---

## 3. Enfoques Técnicos Evaluados

| Enfoque | Cómo funciona | Trade-offs |
|---|---|---|
| **A. Astro (estático multipágina)** | Un archivo `systems.ts` genera HTML estático puro (0 KB JS por defecto), layout compartido y `sitemap.xml` automático. | Máxima ligereza y CSP ultra estricta sin excepciones; no usa React por defecto si luego se quieren componentes React complejos. |
| **B. Next.js (App Router + React en Vercel)** *(Elegido)* | Next.js App Router con generación estática (`generateStaticParams`) desde `src/data/systems.ts`, TypeScript y Tailwind CSS, desplegado nativamente en Vercel. | Integración de primera clase con Vercel, ecosistema React listo para crecer (componentes interactivos, futuros módulos), `sitemap.ts`/`robots.ts`/`generateMetadata` nativos. Como contrapartida, pesa algo más que Astro y su hidratación estática requiere ajustar `script-src` en la CSP. |
| **C. HTML + CSS + JS puro (como la landing actual)** | Archivos `.html` escritos manualmente sin paso de build. | Cero build, pero duplicar header/footer/SEO en ~10 archivos HTML y mantener `sitemap.xml` manualmente se vuelve frágil al escalar el catálogo. |

**Decisión del usuario**: **Enfoque B — Next.js (App Router) con React en Vercel**.

---

## 4. Restricciones Técnicas y Decisiones de Arquitectura

### Stack y despliegue *(decisión de arquitectura)*
- **Framework**: Next.js (App Router, última versión estable compatible con Node 24 y Vercel), React, TypeScript.
- **Estilos**: Tailwind CSS (con tokens de color GEMAK definidos en CSS para garantizar consistencia entre superficies claras, bandas oscuras y acentos azules).
- **Tipografía**: `Plus Jakarta Sans` (títulos y cuerpo) + `JetBrains Mono` (etiquetas técnicas, códigos de categoría y detalles de arquitectura) cargadas con `next/font/google` (auto-hospedadas en build, cero peticiones externas de fuentes en runtime).
- **Iconografía**: `lucide-react` para iconos limpios y consistentes en UI y tarjetas de catálogo.
- **Generación estática (SSG)**: todas las páginas (`/`, `/nosotros`, `/sistemas`, `/sistemas/[slug]`, `/contacto`) se pre-renderizan estáticamente en build (`generateStaticParams` en `/sistemas/[slug]`). Cero llamadas a base de datos en runtime, carga instantánea desde Vercel Edge y consumo mínimo en Vercel Hobby (`$0`).
- **Configuración del proyecto en Vercel**: al migrar de HTML estático (`framework: null`) a Next.js, actualizar la configuración del proyecto `home-gemak` (`prj_mziumg8gQ6bS8StsUVV6B2hAskZx`) a `framework: "nextjs"` antes o durante el despliegue.

### Seguridad HTTP y compatibilidad con Next.js *(decisión de arquitectura)*
- Se mantienen todas las cabeceras de seguridad en `next.config.ts` (y se retiran reglas obsoletas de `vercel.json` que entren en conflicto con el routing de Next.js, conservando `cleanUrls` implícito de Next.js):
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` (sensores/APIs sensibles deshabilitados)
  - `Cross-Origin-Opener-Policy: same-origin`
  - `X-DNS-Prefetch-Control: off`
  - `X-Permitted-Cross-Domain-Policies: none`
- **Content-Security-Policy (CSP)**: en Next.js App Router pre-renderizado estáticamente, el runtime inyecta scripts inline de hidratación (`__next_f`). Para no romper la interactividad en páginas estáticas ni forzar renderizado dinámico SSR en cada request, se aplica:
  `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'; upgrade-insecure-requests`
  *(Nota: seguimos bloqueando completamente dominios externos de scripts, iframes, objetos y formularios; si en el futuro se añaden funcionalidades sensibles o login, se puede migrar a CSP con `nonce` por request).*
- **Recursos estáticos existentes**: mover los archivos actuales a `public/` (`public/favicon.ico`, `public/site.webmanifest`, `public/llms.txt`, `public/.well-known/security.txt`, `public/assets/*`), actualizando `security.txt` y `llms.txt` para usar `administracion@gemak.dev` como contacto operativo vigente.

---

## 5. Identidad Visual (Diseño Corporativo Claro y Minimalista)

- **Principio rector**: transmitir **claridad, solidez empresarial y precisión de ingeniería** (referencia visual: sobriedad de Stripe / Linear Light / Vercel Light), preservando los códigos de marca de GEMAK.
- **Paleta de colores**:
  - Fondo principal: blanco puro (`#FFFFFF`) y superficies suaves (`#F8FAFC`).
  - Bordes sutiles: `#E2E8F0` (hover acentuado `#BFDBFE`).
  - Texto principal: obsidiana profunda (`#0A1120`).
  - Texto secundario: gris pizarra (`#475569`) y etiquetas técnicas (`#64748B`).
  - Acento de marca: azul eléctrico GEMAK (`#0B63E5` para texto/botones con contraste WCAG AA sobre blanco; `#1B82FF` / `#38C9FF` en detalles y sobre bandas oscuras).
  - Bandas de contraste oscuras (`#060B14`): usadas puntualmente en la tarjeta visual del emblema/arquitectura del Hero, en el bloque final de llamado a la acción ("¿Tienes un proyecto en mente?") y en el Footer corporativo. Esto crea ritmo visual y permite exhibir el emblema hexagonal oscuro de GEMAK de forma impecable.
- **Logo en barra de navegación clara**: isotipo geométrico limpio (`favicon.svg` en tamaño compacto 32×32 con bordes redondeados oscuros) acompañado de la tipografía **`GEMAK`** en `#0A1120` con tracking limpio (más nítido y legible sobre fondo blanco que el wordmark plateado original pensado para fondo negro).

---

## 6. Arquitectura de Información y Contenido

### Navegación Global
- **Header fijo minimalista (claro con blur sutil)**:
  - Izquierda: Logo **GEMAK** (`/`).
  - Centro: `Inicio` (`/`), `Sistemas` (`/sistemas`), `Nosotros` (`/nosotros`), `Contacto` (`/contacto`).
  - Derecha: botón principal azul **`Cotizar por WhatsApp`** (abre WhatsApp con mensaje prellenado) + menú responsive en móvil.
- **Footer corporativo (banda oscura `#060B14`)**:
  - Logo + descripción breve de GEMAK (República Dominicana).
  - Enlaces rápidos (Inicio, Sistemas, Nosotros, Contacto).
  - Enlaces directos a las 6 soluciones del catálogo (excelente para enlazado interno SEO).
  - Contacto directo: `administracion@gemak.dev`, WhatsApp `+1 (809) 965-5507`, GitHub `github.com/gemak-dev`.
  - Copyright dinámico + enlace discreto a `/.well-known/security.txt`.

---

### Página 1: Inicio (`/`)

```text
+------------------------------------------------------------------+
| [G] GEMAK        Inicio   Sistemas   Nosotros   Contacto   [WA]  |
+------------------------------------------------------------------+
|  REPÚBLICA DOMINICANA · DESARROLLO DE SOFTWARE A MEDIDA          |
|  Software sólido y a la medida     +---------------------------+ |
|  para tus ideas y tu negocio.      |  [Panel oscuro GEMAK]     | |
|                                    |  Emblema G + métricas de  | |
|  Diseñamos y construimos sistemas  |  estándar técnico:        | |
|  para empresas, emprendedores y    |  • Arquitectura modular   | |
|  particulares...                   |  • Seguridad HTTPS / Edge | |
|  [Explorar catálogo] [WhatsApp]    |  • 100% adaptable         | |
|                                    +---------------------------+ |
+------------------------------------------------------------------+
|  CONFIANZA / ESTÁNDARES: 100% a medida · Código propio · Soporte |
+------------------------------------------------------------------+
|  CATÁLOGO DE SOLUCIONES (Grid 3x2 — las 6 soluciones)            |
|  [Card 1: ERP]      [Card 2: Reservas]   [Card 3: CRM]           |
|  [Card 4: Control]  [Card 5: Web/Ecom]   [Card 6: IA/Auto]       |
|  Cada tarjeta -> /sistemas/<slug>                                |
+------------------------------------------------------------------+
|  CÓMO TRABAJAMOS EN GEMAK (4 pasos claros)                       |
|  01 Diagnóstico -> 02 Arquitectura -> 03 Desarrollo -> 04 Soporte|
+------------------------------------------------------------------+
|  RESUMEN SOBRE GEMAK (Misión breve + enlace a /nosotros)         |
+------------------------------------------------------------------+
|  [BANDA OSCURA CTA FINAL]                                        |
|  ¿Listo para digitalizar o modernizar tu operación?              |
|  [Escribir por WhatsApp]   [administracion@gemak.dev]            |
+------------------------------------------------------------------+
```

- **Secciones clave**:
  1. **Hero asimétrico**: propuesta de valor clara para empresas, emprendedores y particulares en República Dominicana + dos CTAs (*Ver catálogo de sistemas* y *Cotizar tu idea por WhatsApp*) + tarjeta visual oscura de marca con el emblema GEMAK y pilares técnicos.
  2. **Franja de garantías de trabajo**: desarrollo 100% adaptado a tu necesidad (desde proyectos personales hasta operaciones empresariales), arquitectura segura y escalable, acompañamiento cercano en República Dominicana y modalidad remota.
  3. **Vista previa del Catálogo (6 soluciones)**: tarjetas limpias con categoría, etiqueta `A medida`, resumen en 2 líneas y enlace *"Ver detalles →"* hacia `/sistemas/[slug]`.
  4. **Proceso de trabajo (4 etapas)**: *01. Diagnóstico y alcance*, *02. Diseño y arquitectura*, *03. Desarrollo iterativo y pruebas*, *04. Despliegue, capacitación y soporte*.
  5. **Bloque "¿Por qué GEMAK?"**: enlace hacia `/nosotros` con avance de nuestra filosofía.
  6. **CTA final en banda oscura**: botones directos a WhatsApp y correo `administracion@gemak.dev`.

---

### Página 2: Nosotros (`/nosotros`)

Presenta a **GEMAK** como estudio/empresa de ingeniería de software (sin fotos personales en esta fase).

#### Borrador actualizado de Misión, Visión y Valores
- **Quiénes somos**:
  > **GEMAK** es un estudio de desarrollo de software en República Dominicana dedicado a diseñar y construir sistemas digitales a la medida para **empresas, emprendedores y personas** con una necesidad o idea concreta. Combinamos ingeniería moderna, seguridad desde el diseño y un trato cercano para convertir cualquier proyecto —desde una herramienta personal o un negocio independiente hasta una plataforma empresarial— en software claro, rápido y confiable.
- **Misión**:
  > Acercar el desarrollo de software a la medida a personas, emprendedores y empresas, construyendo sistemas seguros, intuitivos y diseñados con altos estándares de ingeniería para resolver necesidades reales e impulsar cada proyecto.
- **Visión**:
  > Consolidarnos como un referente de ingeniería de software y ecosistema de productos digitales en República Dominicana y Latinoamérica, reconocidos por nuestra calidad técnica, cercanía y capacidad para transformar ideas y operaciones en plataformas confiables.
- **Valores (5 pilares)**:
  1. **Precisión técnica**: cada sistema se diseña para ser rápido, mantenible y confiable en producción.
  2. **Seguridad desde el diseño**: protegemos los datos y la continuidad operativa como base, nunca como añadido final.
  3. **Claridad y honestidad**: comunicamos alcances, tiempos y soluciones reales con un lenguaje directo, sin promesas vacías.
  4. **Enfoque en valor real**: sin importar si eres un particular con una idea o una empresa consolidada, construimos herramientas útiles desde el primer día.
  5. **Evolución continua**: acompañamos a cada cliente y mejoramos constantemente nuestras prácticas y tecnologías.
- **Cómo trabajamos / Capacidades técnicas**: bloque sobrio detallando el ciclo de entrega y el respaldo tecnológico (desarrollo web y móvil, arquitectura en la nube, bases de datos seguras, automatización e integraciones).

---

### Página 3: Catálogo de Sistemas (`/sistemas`)

- Encabezado claro explicando que todas las soluciones listadas se construyen **a la medida** —tanto para empresas y negocios como para emprendedores o proyectos personales— y que GEMAK diseña cualquier sistema según lo que necesites.
- **Filtro interactivo por categoría** (Client Component ligero): `Todas`, `Operaciones`, `Comercial`, `Web y Comercio`, `Automatización e IA`.
- **Tarjetas de sistema**: icono, categoría, badge de modalidad (`A medida` — modelo preparado para soportar también `Producto propio`), nombre, resumen del problema que resuelve, 3 puntos clave y dos acciones: **`Ver solución completa`** (`/sistemas/[slug]`) y **`Cotizar`** (WhatsApp prellenado).
- **Bloque inferior "¿Tienes otra idea o proyecto propio?"**: deja claro que no hace falta ser una gran empresa — si una persona o negocio quiere construir un sistema distinto para cualquier fin, puede contarnos su idea directamente por WhatsApp o correo y lo desarrollamos a su medida.

---

### Página 4: Detalle de cada Sistema (`/sistemas/[slug]`)

6 páginas estáticas dedicadas, optimizadas para búsquedas específicas en Google RD (ej. *"sistema de inventario y facturación a medida República Dominicana"*, *"sistema de citas online República Dominicana"*):

| # | Slug | Nombre del Sistema | Categoría | Enfoque principal |
|---|---|---|---|---|
| 1 | `gestion-empresarial-erp` | **Gestión Empresarial (ERP, Inventario y Facturación)** | Operaciones | Control centralizado de inventario, compras, ventas, reportes gerenciales y flujos administrativos adaptados a la operación local. |
| 2 | `reservas-y-citas` | **Sistema de Reservas, Citas y Agenda Online** | Comercial | Agendamiento web 24/7, gestión de disponibilidad por profesional/sucursal, recordatorios automáticos y reducción de ausencias. |
| 3 | `portal-clientes-crm` | **Portal de Clientes y CRM Comercial** | Comercial | Seguimiento de prospectos, historial de clientes, cotizaciones, tickets de atención y portal privado de autogestión. |
| 4 | `control-operativo-logistica` | **Control y Seguimiento Operativo (Logística, Flotas y Equipos)** | Operaciones | Monitoreo de órdenes de trabajo, entregas, asignaciones de campo, estados en tiempo real e indicadores de cumplimiento. |
| 5 | `plataformas-web-ecommerce` | **Plataformas Web Corporativas y E-Commerce a Medida** | Web y Comercio | Sitios corporativos de alto rendimiento, catálogos interactivos, tiendas online a medida e integraciones de pago/envío. |
| 6 | `automatizacion-integraciones-ia` | **Automatización de Procesos e Integraciones con IA** | Automatización e IA | Conexión entre sistemas existentes, automatización de tareas repetitivas, asistentes conversacionales y extracción inteligente de datos. |

**Estructura de cada página `/sistemas/[slug]`**:
1. **Breadcrumb** (`Inicio / Sistemas / [Nombre]`) + categoría + badge `Desarrollo a medida`.
2. **Hero del sistema**: título, subtítulo enfocado en resultado de negocio, botón principal **`Solicitar demo / cotización por WhatsApp`** (con mensaje prellenado: *"Hola GEMAK, me interesa cotizar o agendar una demo para: [Nombre del sistema]"*) y botón secundario **`Consultar por correo`** (`mailto:administracion@gemak.dev?subject=...`).
3. **El desafío que resuelve & Para quién es ideal**: lista concreta de casos de uso reales, abarcando tanto profesionales independientes y proyectos personales como comercios, clínicas, distribuidoras y empresas de servicios.
4. **Módulos y funcionalidades personalizables**: 6 módulos concretos por sistema (dejando claro que se ajustan según el alcance de cada proyecto).
5. **Beneficios operativos y estándares técnicos**: seguridad, rendimiento, acceso móvil/web, propiedad del negocio, soporte.
6. **Bloque de soluciones relacionadas**: 2 sistemas complementarios del catálogo para navegación fluida y enlazado interno SEO.

---

### Página 5: Contacto (`/contacto`)

- **Enfoque directo y transparente** (sin formularios que simulen envíos sin backend).
- **Tarjeta principal — WhatsApp directo**: `+1 (809) 965-5507` con accesos rápidos por intención (cada botón abre WhatsApp con un mensaje inicial distinto):
  - *Cotizar un sistema o idea personal a medida*
  - *Agendar una reunión / demo*
  - *Consultas generales o soporte*
- **Tarjeta — Correo corporativo operativo**: **`administracion@gemak.dev`** con botón de copiar al portapapeles (con feedback visual) y botón directo `Enviar correo`. *(En `src/data/site.ts` quedan preparados campos opcionales comentados/inactivos para `info@`, `clientes@` e `incidencias@gemak.dev` cuando se activen en Zoho).*
- **Tarjeta — Presencia oficial y cobertura**:
  - Ubicación/alcance: **República Dominicana** (atención presencial/local y modalidad remota).
  - Horario de respuesta orientativo: Lunes a Viernes, 9:00 a.m. – 6:00 p.m. (AST / UTC-4).
  - Enlace oficial a GitHub: **`https://github.com/gemak-dev`**. *(Los enlaces de LinkedIn/Instagram/X se renderizan solo cuando se agreguen sus URLs en `src/data/site.ts` — cero enlaces muertos ni placeholders rotos).*

---

## 7. Modelo de Datos para Gestión desde el Repositorio

Todo el contenido editable vive en dos archivos limpios de TypeScript:

1. **`src/data/site.ts`**:
   - Información de empresa (nombre, tagline, descripción, país `República Dominicana`, horario).
   - Contacto activo (`whatsappNumber: "18099655507"`, `whatsappDisplay: "+1 (809) 965-5507"`, `primaryEmail: "administracion@gemak.dev"`).
   - Objeto `departmentEmails` (solo muestra los que tengan `active: true`; hoy solo `administracion` está en `true`, y `info`, `clientes`, `incidencias` en `false` listos para encender en 1 cambio).
   - Redes sociales (`github: "https://github.com/gemak-dev"`, demás opcionales).
   - Contenido de Misión, Visión, Valores y pasos de trabajo.

2. **`src/data/systems.ts`**:
   - Array tipado `SYSTEMS: SystemSolution[]`.
   - Agregar un sistema nuevo (a medida o futuro producto propio) consiste únicamente en añadir un objeto al array y hacer `git push`: automáticamente aparece en Inicio (si `featured: true`), en `/sistemas`, genera su página `/sistemas/[slug]`, genera su metadata SEO/JSON-LD y entra en `/sitemap.xml`.

---

## 8. SEO Local (República Dominicana) y Datos Estructurados

- **`lang="es-DO"`** en `<html>` y `locale: "es_DO"` en Open Graph.
- **Metadatos únicos por página** mediante `Metadata` / `generateMetadata` con `canonical` absoluto sobre `https://gemak.dev`.
- **JSON-LD por página**:
  - Global (`layout.tsx`): `Organization` (nombre `GEMAK`, `url`, `logo`, `email: "administracion@gemak.dev"`, `telephone: "+1-809-965-5507"`, `areaServed: { "@type": "Country", "name": "República Dominicana" }`, `sameAs: ["https://github.com/gemak-dev"]`) y `WebSite`.
  - En `/sistemas/[slug]`: `Service` (vinculado a `Organization` como `provider`, `areaServed: "República Dominicana"`) + `BreadcrumbList`.
- **`src/app/sitemap.ts`**: genera dinámicamente `/sitemap.xml` incluyendo `/`, `/nosotros`, `/sistemas`, `/contacto` y todos los `/sistemas/[slug]`.
- **`src/app/robots.ts`**: genera `/robots.txt` permitiendo rastreo total y apuntando a `https://gemak.dev/sitemap.xml`.
- **`public/llms.txt`** y **`public/.well-known/security.txt`**: actualizados con las nuevas rutas, catálogo y correo operativo `administracion@gemak.dev`.

---

## 9. Qué queda a criterio del implementador

- Estructura interna exacta de componentes en `src/components/` (Header, Footer, SystemCard, SystemCatalogFilter, CopyEmailButton, WhatsAppButton, BrandLogo, JsonLd).
- Detalles finos de espaciado, micro-interacciones hover, transiciones respetando `prefers-reduced-motion` y diseño responsive móvil/tablet/desktop.
- Textos específicos de cada módulo/beneficio dentro de las 6 fichas de `src/data/systems.ts` (siguiendo el tono sobrio, honesto y empresarial definido arriba).
- Verificación completa: `npm run build`, pruebas de rutas estáticas, verificación de headers HTTP, comprobación visual responsive y verificación en producción tras desplegar en `https://gemak.dev`.
