# Cerca · Landing

Sitio público de Cerca. Nuxt 4 prerenderizado, con el contenido del back office.

```bash
npm install --legacy-peer-deps
cp .env.example .env
npm run dev            # http://localhost:3101, con ../back en el 3100
npm run generate       # sitio estático en .output/public (con el backend arriba)
npm run test:e2e       # Cypress
npm run lint && npm run typecheck
```
