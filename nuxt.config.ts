// https://nuxt.com/docs/api/configuration/nuxt-config
import CercaPreset from './theme/cerca-preset'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  // A diferencia del panel, la landing se prerenderiza (`nuxt generate`): el
  // HTML sale con el contenido ya escrito, que es lo que leen Google y las
  // vistas previas de WhatsApp, Instagram o Facebook al compartir el enlace.
  ssr: true,

  devtools: { enabled: true },

  devServer: {
    port: process.env.NITRO_PORT ? Number(process.env.NITRO_PORT) : 3101,
  },

  app: {
    head: {
      title: 'Servicios a domicilio',
      htmlAttrs: {
        lang: 'es',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#3B63B8' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
      ],
    },
  },

  css: [
    'primeicons/primeicons.css',
    '@fontsource-variable/nunito/index.css',
    '~/assets/css/main.css',
    '@/assets/scss/main.scss',
  ],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData:
            '@use "~/assets/scss/abstracts/_variables.scss" as *;',
        },
      },
    },
  },

  runtimeConfig: {
    public: {
      API_BASE_URL: process.env.NUXT_PUBLIC_API_BASE_URL,
      SHORT_NAME: process.env.NUXT_PUBLIC_SHORT_NAME,
      SITE_URL: process.env.NUXT_PUBLIC_SITE_URL,
    },
  },

  components: [{ path: '~/components', pathPrefix: false }],

  modules: ['@primevue/nuxt-module', '@nuxtjs/i18n', '@pinia/nuxt'],

  // Los stores se importan explícitamente.
  pinia: {
    storesDirs: [],
  },

  i18n: {
    locales: [{ code: 'es', file: 'es.ts', name: 'Español' }],
    defaultLocale: 'es',
    strategy: 'no_prefix',
    detectBrowserLanguage: false,
    langDir: 'lang',
    vueI18n: 'i18n.config',
  },

  primevue: {
    usePrimeVue: true,
    autoImport: true,
    options: {
      theme: {
        preset: CercaPreset,
        options: {
          darkModeSelector: '.dark',
          cssLayer: {
            name: 'primevue',
            order: 'tailwind-base, primevue, tailwind-utilities',
          },
        },
      },
    },
  },

  nitro: {
    prerender: {
      routes: ['/', '/legal/terminos', '/legal/privacidad'],
    },
    compressPublicAssets: {
      gzip: true,
      brotli: true,
    },
  },
})
