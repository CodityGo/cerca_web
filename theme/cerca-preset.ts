import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'

/// Aura con el violeta de Cerca como primario: pestañas, interruptores,
/// casillas, foco y selección quedan con la paleta del app y la landing.
export default definePreset(Aura, {
  semantic: {
    primary: {
      50: '#F6F6F9',
      100: '#E6ECF8',
      200: '#D3DFF5',
      300: '#C3D3F0',
      400: '#5079C9',
      500: '#3B63B8',
      600: '#34589F',
      700: '#2E4F96',
      800: '#1B1D26',
      900: '#1F3566',
      950: '#12182B',
    },
  },
})
