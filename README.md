# GEMAK — `gemak.dev`

Página de bienvenida oficial de **GEMAK · Desarrollo de Software**, desplegada en Vercel sobre el dominio [`gemak.dev`](https://gemak.dev).

## Características

- **Arquitectura estática sin dependencias externas**: HTML, CSS y JavaScript puro, carga instantánea desde la red Edge de Vercel y superficie de ataque mínima.
- **Seguridad reforzada (`vercel.json`)**:
  - `Content-Security-Policy` estricta (`default-src 'none'`, sin `'unsafe-inline'`, sin `'unsafe-eval'`, sin orígenes de terceros).
  - `Strict-Transport-Security` (HSTS con `includeSubDomains` y `preload`).
  - `X-Frame-Options: DENY` + `frame-ancestors 'none'` contra clickjacking.
  - `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `COEP` y `CORP`.
  - Archivo estándar RFC 9116 en `/.well-known/security.txt`.
  - Página `404.html` personalizada sin fuga de información.
- **Identidad visual GEMAK**: Emblema hexagonal, wordmark vectorial metálico y metadatos Open Graph listos para compartir.
