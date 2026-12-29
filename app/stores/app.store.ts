import { defineStore } from 'pinia'

interface State {
  accessToken: string
}

/// El token de aplicación del backend de Cerca. Vive en memoria: la landing lo
/// pide la primera vez que lo necesita (al enviar el formulario) y no lo
/// guarda entre visitas.
export const useAppStore = defineStore('app', {
  state: (): State => ({
    accessToken: '',
  }),
  actions: {
    async ensureAccessToken() {
      if (this.accessToken) return this.accessToken
      this.accessToken = await requestAccessToken()
      return this.accessToken
    },
    clearAccessToken() {
      this.accessToken = ''
    },
  },
  getters: {
    getAccessToken: (state) => state.accessToken,
  },
})
