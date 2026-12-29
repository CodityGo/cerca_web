import axios, {
  type AxiosError,
  type AxiosRequestConfig,
  type Method,
} from 'axios'
import type { AccessTokenData, ApiResponse } from '@/types'
import {
  ACCESS_TOKEN_INVALID,
  DEFAULT_TIMEOUT,
  ENDPOINTS,
} from '@/utils/constants'
import { getProbeUrl, hasInternetConnection } from '@/utils/network'
import { useAppStore } from '@/stores/app.store'

export type HttpMethod = 'get' | 'post' | 'put' | 'delete' | 'patch'
/// `access`: el token de aplicación, que es todo lo que pide la landing.
/// `none`: sin tokens (pedir el token de aplicación).
export type HeaderType = 'access' | 'none'

export interface ApiRequestOptions<TBody = unknown> {
  method: HttpMethod
  url: string
  typeHeader?: HeaderType
  data?: TBody
  params?: Record<string, string | number | boolean | undefined>
  config?: AxiosRequestConfig
  /**
   * Muestra un toast con el error (sin internet / `message` del servicio).
   * Por defecto `true` en todas las llamadas.
   */
  notifyError?: boolean
}

export const NO_INTERNET_CODE = 'NO_INTERNET'

/** Traductor resuelto de forma síncrona (antes de cualquier `await`). */
const getTranslator = (): ((key: string) => string) => {
  const nuxtApp = tryUseNuxtApp()
  return (key: string) => {
    try {
      return (nuxtApp?.$i18n?.t(key) as string) || key
    } catch {
      return key
    }
  }
}

const getBaseUrl = (): string => {
  const config = useRuntimeConfig()
  return (
    (useSearchItemJson('public.API_BASE_URL', config) as string | undefined) ||
    ''
  )
}

const getShortName = (): string => {
  const config = useRuntimeConfig()
  return (
    (useSearchItemJson('public.SHORT_NAME', config) as string | undefined) ||
    'CER'
  ).toUpperCase()
}

const buildHeaders = (typeHeader: HeaderType): Record<string, string> => {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  }
  if (typeHeader === 'none') return headers

  const appStore = useAppStore()
  if (appStore.accessToken) {
    headers[`X-${getShortName()}-Access-Token`] = appStore.accessToken
  }
  return headers
}

/// Llama al backend de Cerca y devuelve su sobre `{ success, message, data }`.
///
/// Con `typeHeader: 'access'` asegura antes el token de aplicación, y si el
/// backend lo rechaza por vencido (`ACCESS_TOKEN_INVALID`) pide otro y repite
/// una sola vez.
export const useApiService = async <TData = unknown, TBody = unknown>(
  options: ApiRequestOptions<TBody>,
): Promise<ApiResponse<TData>> => {
  const {
    method,
    url,
    typeHeader = 'access',
    data,
    params,
    config,
    notifyError = true,
  } = options

  // Todo lo que depende del contexto de Nuxt se resuelve antes del primer await.
  const t = getTranslator()
  const baseURL = getBaseUrl()
  const appStore = useAppStore()

  const showError = (message: string) => {
    if (!notifyError) return
    notifyToast({
      type: 'error',
      summary: t('common.toastError'),
      detail: message || t('common.genericError'),
    })
  }

  const isConnected = await hasInternetConnection(getProbeUrl(baseURL))
  if (!isConnected) {
    const message = t('common.noInternet')
    showError(message)
    const failure: ApiResponse<{ code: string }> = {
      success: false,
      message,
      data: { code: NO_INTERNET_CODE },
    }
    throw failure
  }

  if (typeHeader === 'access') await appStore.ensureAccessToken()

  const request = async (): Promise<ApiResponse<TData>> => {
    const response = await axios.request({
      ...(config ?? {}),
      baseURL,
      url,
      method: method as Method,
      headers: buildHeaders(typeHeader),
      params,
      data,
      timeout: DEFAULT_TIMEOUT,
    })
    return {
      success: Boolean(useSearchItemJson('success', response.data)),
      message: (useSearchItemJson('message', response.data) as string) || '',
      data: useSearchItemJson('data', response.data) as TData | undefined,
    }
  }

  try {
    return await request()
  } catch (err: unknown) {
    const error = err as AxiosError<ApiResponse<{ code?: string }>>
    const code = useSearchItemJson('response.data.data.code', error)

    if (typeHeader === 'access' && code === ACCESS_TOKEN_INVALID) {
      appStore.clearAccessToken()
      await appStore.ensureAccessToken()
      try {
        return await request()
      } catch (retryErr: unknown) {
        return fail(retryErr as AxiosError<ApiResponse<unknown>>, showError, t)
      }
    }

    return fail(error, showError, t)
  }
}

/// Error HTTP: se muestra el `message` que responde el servicio. Sin
/// respuesta (timeout / caída de red) → mensaje genérico traducido.
const fail = (
  error: AxiosError<ApiResponse<unknown>>,
  showError: (message: string) => void,
  t: (key: string) => string,
): never => {
  const message =
    (useSearchItemJson('response.data.message', error) as string | undefined) ||
    t('common.genericError')
  showError(message)
  throw {
    success: false,
    message,
    data: useSearchItemJson('response.data.data', error),
  } as ApiResponse<never>
}

/// Pide un token de aplicación nuevo. Lo usa `useAppStore`; nunca se llama
/// desde una página.
export const requestAccessToken = async (): Promise<string> => {
  const response = await useApiService<AccessTokenData>({
    method: 'get',
    url: ENDPOINTS.ACCESS_TOKEN,
    typeHeader: 'none',
    notifyError: false,
  })
  return (useSearchItemJson('data.accessToken', response) as string) || ''
}
