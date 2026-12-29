import type { Config } from 'tailwindcss'
import PrimeUI from 'tailwindcss-primeui'

// Los colores son los del diseño de Cerca: azul del usuario, violeta del
// profesional y naranja de los avisos. Todo valor que no exista en Tailwind se
// declara acá como token; nunca con corchetes en las clases.
export default <Config>{
  content: ['./app/**/*.{vue,js,ts,jsx,tsx}', './nuxt.config.{js,ts}'],
  theme: {
    extend: {
      screens: {
        xs: '480px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px',
      },
      colors: {
        brand: {
          night: '#12182B',
          deep: '#1F3566',
          ink: '#1B1D26',
          strong: '#2E4F96',
          DEFAULT: '#3B63B8',
          soft: '#5079C9',
          haze: '#C3D3F0',
          mist: '#E6ECF8',
          snow: '#F6F6F9',
        },
        electric: '#6E4BB0',
        gold: {
          DEFAULT: '#D9773A',
          hover: '#E68D55',
          deep: '#A8531F',
        },
        mint: '#2F8A57',
        text: {
          DEFAULT: '#1B1D26',
          body: '#646979',
        },
      },
      fontFamily: {
        display: ['Nunito Variable', 'sans-serif'],
        regular: ['Nunito Variable', 'sans-serif'],
      },
      fontSize: {
        hero: ['64px', { lineHeight: '1.04' }],
        'hero-tablet': ['60px', { lineHeight: '1' }],
        'hero-mobile': ['42px', { lineHeight: '1.02' }],
        section: ['42px', { lineHeight: '1.02' }],
        'section-mobile': ['32px', { lineHeight: '1.05' }],
        stat: ['34px', { lineHeight: '1' }],
      },
      borderRadius: {
        btn: '14px',
        card: '24px',
      },
      width: {
        sidebar: '264px',
        phone: '320px',
      },
      maxWidth: {
        panel: '1440px',
        dialog: '560px',
        'dialog-wide': '880px',
        content: '1160px',
        lead: '34em',
      },
      height: {
        chart: '280px',
        document: '70vh',
      },
      minHeight: {
        stat: '112px',
        btn: '52px',
        store: '56px',
        social: '84px',
      },
      boxShadow: {
        'shot-dark': '0 24px 60px rgba(18, 24, 43, 0.25)',
      },
    },
  },
  plugins: [PrimeUI],
}
