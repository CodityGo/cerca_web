const CONNECTION_PROBE_TIMEOUT = 5000

let pendingProbe: Promise<boolean> | null = null

/**
 * Verifica la conexión a internet haciendo una petición real y ligera
 * (HEAD, `no-cors`) al servidor indicado. No usa `navigator.onLine`, que puede
 * reportar `false` aunque haya conexión.
 *
 * Cualquier respuesta HTTP (incluso 4xx/5xx) cuenta como "hay conexión":
 * solo un fallo de red o el timeout se consideran sin internet.
 * Las comprobaciones simultáneas comparten la misma petición.
 */
export const hasInternetConnection = (probeUrl: string): Promise<boolean> => {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') {
    return Promise.resolve(true)
  }

  if (pendingProbe) return pendingProbe

  pendingProbe = (async () => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), CONNECTION_PROBE_TIMEOUT)
    try {
      await fetch(probeUrl, {
        method: 'HEAD',
        mode: 'no-cors',
        cache: 'no-store',
        signal: controller.signal,
      })
      return true
    } catch {
      return false
    } finally {
      clearTimeout(timer)
      pendingProbe = null
    }
  })()

  return pendingProbe
}

/**
 * Destino del probe: el origen del propio sitio, no el del backend. El backend
 * responde con `Cross-Origin-Resource-Policy: same-origin` (helmet), y con eso
 * el navegador bloquea el HEAD `no-cors` hacia él: el probe fallaba siempre y
 * toda petición salía como "sin conexión".
 */
export const getProbeUrl = (_baseURL: string): string =>
  typeof window === 'undefined' ? '' : window.location.origin
