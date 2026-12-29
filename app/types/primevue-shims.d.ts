// PrimeVue no publica tipos para el bus de eventos del Toast.
declare module 'primevue/toasteventbus' {
  const ToastEventBus: {
    emit(event: string, payload?: unknown): void
    on(event: string, handler: (payload: unknown) => void): void
    off(event: string, handler: (payload: unknown) => void): void
  }
  export default ToastEventBus
}
