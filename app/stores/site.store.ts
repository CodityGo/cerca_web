import { defineStore } from 'pinia'
import type {
  BlockSection,
  LandingContent,
  LegalDocument,
  SiteSettings,
} from '@/types'
import { ENDPOINTS } from '@/utils/constants'

interface State {
  content: LandingContent | null
  documents: Record<string, LegalDocument>
}

/// El contenido de la landing, que vive en el back office.
///
/// Se pide al generar —así el HTML sale escrito, que es lo que lee Google— y otra
/// vez al abrir en el navegador: un cambio del back office se ve sin desplegar.
export const useSiteStore = defineStore('site', {
  state: (): State => ({ content: null, documents: {} }),
  actions: {
    async load() {
      const response = await useApiService<LandingContent>({
        method: 'get',
        url: ENDPOINTS.LANDING,
        typeHeader: 'none',
        notifyError: false,
      }).catch(() => null)
      if (response?.data) this.content = response.data
    },
    async loadDocument(slug: string) {
      const response = await useApiService<LegalDocument>({
        method: 'get',
        url: `${ENDPOINTS.LEGAL}/${slug}`,
        typeHeader: 'none',
        notifyError: false,
      }).catch(() => null)
      if (response?.data) this.documents[slug] = response.data
      return response?.data ?? null
    },
  },
  getters: {
    getServices: (state) => state.content?.services ?? [],
    getBanners: (state) => state.content?.banners ?? [],
    getLegalLinks: (state) => state.content?.legalDocuments ?? [],
    getBlocks: (state) => (section: BlockSection) =>
      (state.content?.blocks ?? []).filter(
        (block) => block.section === section,
      ),
    getSetting: (state) => (key: keyof SiteSettings) =>
      (state.content?.settings[key] ?? '').trim(),
  },
})
