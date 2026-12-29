# Reglas del proyecto Cerca Landing

El sitio público de Cerca. **Todo su contenido sale del back office**: textos,
servicios, pasos, beneficios, preguntas, banners, tiendas, redes y documentos
legales. Leer antes de escribir código.

## Stack

Nuxt 4 **prerenderizado** (`nuxt generate`), PrimeVue 4.5.5, Tailwind v3 + SCSS con
`@apply`, Pinia, axios detrás de `useApiService`, vee-validate + Zod y Cypress.

## Cómo llega el contenido

1. Al generar, `site.store` pide `GET /CER/landing` y el HTML sale escrito.
2. Al abrir en el navegador lo pide otra vez: un cambio del back office se ve sin
   volver a desplegar. Para que también lo lea Google, hay que generar de nuevo.
3. Si el backend no responde, los textos caen en `i18n/lang/es.ts` (`landing.*`) y
   las secciones sin datos no se pintan.

## Reglas

- **Ningún texto de contenido en un componente**: `useSiteText()('clave')`, con su
  respaldo en `es.ts` y su fila en la semilla del backend. Los rótulos de la
  interfaz ("Enviar") sí van con `t()`.
- **No se inventan cifras, opiniones ni clientes.** La tarjeta del inicio es una
  ilustración y lo dice.
- Un enlace sin configurar no se pinta, o se anuncia como "Muy pronto".
- Los íconos son Material Symbols: `useIconFont` baja solo los que se usan. Si un
  componente pinta uno fijo, se agrega a `OWN_ICONS`.
- Los documentos legales son texto plano (`## ` = subtítulo). Nunca `v-html`.
- Tokens en `tailwind.config.ts`; **nunca** valores con corchetes.
- Cada sección es un componente en `components/landing/`; la página solo las ordena.

## Commits

- Conventional Commits en minúscula. Commit o push **solo cuando se pida**.
- Nunca `Co-Authored-By` ni firmas de IA.
