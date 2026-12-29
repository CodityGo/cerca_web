import { useToast } from 'primevue/usetoast'
import ToastEventBus from 'primevue/toasteventbus'

export type ToastSeverity = 'success' | 'info' | 'warn' | 'error'

export interface ToastParams {
  type: ToastSeverity
  detail: string
  summary?: string
  life?: number
}

const DEFAULT_SUMMARY: Record<ToastSeverity, string> = {
  success: 'Listo',
  error: 'Error',
  info: 'Información',
  warn: 'Advertencia',
}

export const useAppToast = () => {
  const toast = useToast()

  const showToast = (
    typeOrParams: ToastSeverity | ToastParams,
    detail?: string,
    summary?: string,
    life?: number,
  ) => {
    if (typeof typeOrParams === 'object') {
      const { type, detail: msg, summary: title, life: duration } = typeOrParams

      toast.add({
        severity: type,
        summary: title ?? DEFAULT_SUMMARY[type],
        detail: msg,
        life: duration ?? (type === 'error' ? 5000 : 3000),
      })
      return
    }

    toast.add({
      severity: typeOrParams,
      summary: summary ?? DEFAULT_SUMMARY[typeOrParams],
      detail: detail ?? '',
      life: life ?? (typeOrParams === 'error' ? 5000 : 3000),
    })
  }

  return {
    showToast,
  }
}

/**
 * Muestra un toast desde cualquier lugar (stores, servicios), sin depender del
 * contexto `setup` de un componente.
 */
export const notifyToast = ({ type, detail, summary, life }: ToastParams) => {
  ToastEventBus.emit('add', {
    severity: type,
    summary: summary ?? DEFAULT_SUMMARY[type],
    detail,
    life: life ?? (type === 'error' ? 5000 : 3000),
  })
}
