export interface SiteSettings {
  companyName: string
  companyTaxId: string
  supportEmail: string
  supportPhone: string
  supportWhatsapp: string
  androidStoreUrl: string
  iosStoreUrl: string
  webAppUrl: string
  instagramUrl: string
  facebookUrl: string
  tiktokUrl: string
}

export interface SiteService {
  id: string
  name: string
  description: string
  icon: string
  color: string
  colorSoft: string
  minPrice: number
  imageUrl: string
}

export type BlockSection = 'step' | 'benefit' | 'professional' | 'faq'

export interface SiteBlock {
  id: string
  section: BlockSection
  title: string
  text: string
  icon: string
  color: string
  imageUrl: string
}

export interface SiteBanner {
  id: string
  title: string
  text: string
  icon: string
  color: string
  colorMid: string
  imageUrl: string
  linkUrl: string
}

export interface LegalLink {
  slug: string
  title: string
}

/// Todo lo que la landing muestra, tal como lo dejó el back office.
export interface LandingContent {
  settings: SiteSettings
  texts: Record<string, string>
  services: SiteService[]
  blocks: SiteBlock[]
  banners: SiteBanner[]
  legalDocuments: LegalLink[]
}

export interface LegalDocument extends LegalLink {
  body: string
  version: string
  updatedAt: string
}
