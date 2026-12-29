export const DEFAULT_TIMEOUT = 15000

/// Rutas del backend de Cerca (../back) que usa la landing.
export const ENDPOINTS = {
  ACCESS_TOKEN: '/CER/generate-access-token',
  LANDING: '/CER/landing',
  LEGAL: '/CER/legal',
  CONTACT: '/CER/contact',
} as const

/// Lo que el backend responde cuando el token de aplicación venció o no es
/// suyo: hay que pedir otro y repetir.
export const ACCESS_TOKEN_INVALID = 'ACCESS_TOKEN_INVALID'
