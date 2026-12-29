import { useSiteStore } from '@/stores/site.store'

/// Los íconos que pinta la landing por su cuenta.
const OWN_ICONS = [
  'arrow_forward',
  'check_circle',
  'lock',
  'schedule',
  'star',
  'verified_user',
]

/// Carga de Material Symbols **solo** los íconos que se usan: la fuente completa
/// pesa varios megas. Como el back office puede elegir cualquiera, la lista sale
/// del contenido.
export const useIconFont = () => {
  const site = useSiteStore()
  const href = computed(() => {
    const names = [
      ...OWN_ICONS,
      ...site.getServices.map((service) => service.icon),
      ...site.getBanners.map((banner) => banner.icon),
      ...(site.content?.blocks ?? []).map((block) => block.icon),
    ].filter((name) => /^[a-z0-9_]+$/.test(name))
    const unique = [...new Set(names)].sort().join(',')
    return `https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,1,0&icon_names=${unique}&display=block`
  })
  useHead({ link: [{ key: 'icons', rel: 'stylesheet', href }] })
}
