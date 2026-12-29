import { useSiteStore } from '@/stores/site.store'

/// Un texto del sitio: el del back office (`landing.<clave>`) y, si el backend no
/// respondió, el que viene con la landing. Nunca se ve una clave ni un hueco.
export const useSiteText = () => {
  const { t } = useI18n()
  const site = useSiteStore()
  return (key: string): string =>
    site.content?.texts[`landing.${key}`] || t(`landing.${key}`)
}
