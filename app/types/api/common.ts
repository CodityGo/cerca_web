/// El sobre con el que responde el backend de Cerca: `{ success, message, data }`.
/// `code` llega dentro de `data` solo en algunos errores (p. ej. `ACCESS_TOKEN_INVALID`).
export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data?: T
}

export type EmptyData = Record<string, never> | null

export interface AccessTokenData {
  accessToken: string
}
