<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'
import { NAV_ITEMS } from '@/utils/navigation'

const { t } = useI18n()
const text = useSiteText()
const site = useSiteStore()
const route = useRoute()
const isMenuOpen = ref(false)
const year = new Date().getFullYear()

// Las secciones viven en el inicio: desde un documento legal, el enlace vuelve allá.
const sectionLink = (anchor: string) =>
  route.path === '/' ? anchor : `/${anchor}`

const enter = computed(() => {
  const url = site.getSetting('webAppUrl')
  return url
    ? { href: url, label: t('nav.enter') }
    : { href: sectionLink('#descargar'), label: t('nav.download') }
})
const social = computed(() =>
  (['instagram', 'facebook', 'tiktok'] as const)
    .map((network) => ({ network, url: site.getSetting(`${network}Url`) }))
    .filter((item) => item.url),
)
</script>
<template>
  <div class="default-layout">
    <header class="layout-header">
      <div class="header-container">
        <NuxtLink to="/" aria-label="Cerca, inicio"><AppBrand /></NuxtLink>
        <nav class="header-nav" :aria-label="t('nav.menu')">
          <a
            v-for="item in NAV_ITEMS"
            :key="item.anchor"
            :href="sectionLink(item.anchor)"
            >{{ t(item.labelKey) }}</a
          >
        </nav>
        <a
          :href="enter.href"
          class="app-button primary is-small max-sm:!hidden"
          >{{ enter.label }}</a
        >
        <button
          type="button"
          class="mobile-toggle-btn"
          :aria-label="t('nav.openMenu')"
          :aria-expanded="isMenuOpen"
          @click="isMenuOpen = true"
        >
          <i class="pi pi-bars" aria-hidden="true" />
        </button>
      </div>
      <Drawer
        v-model:visible="isMenuOpen"
        position="full"
        class="general-drawer mobile-menu"
        block-scroll
        :close-button-props="{ 'aria-label': t('nav.closeMenu'), text: true }"
      >
        <template #header><AppBrand /></template>
        <ul class="drawer-nav-list">
          <li v-for="item in NAV_ITEMS" :key="item.anchor">
            <a :href="sectionLink(item.anchor)" @click="isMenuOpen = false">{{
              t(item.labelKey)
            }}</a>
          </li>
        </ul>
        <a
          :href="enter.href"
          class="app-button primary w-full mt-6"
          @click="isMenuOpen = false"
          >{{ enter.label }}</a
        >
      </Drawer>
    </header>

    <main class="flex-1"><slot /></main>

    <footer class="layout-footer">
      <div class="footer-container">
        <div class="flex flex-col gap-2">
          <AppBrand />
          <p>{{ text('footer_text') }}</p>
        </div>
        <nav class="footer-links" aria-label="Legal">
          <NuxtLink
            v-for="link in site.getLegalLinks"
            :key="link.slug"
            :to="`/legal/${link.slug}`"
            >{{ link.title }}</NuxtLink
          >
        </nav>
        <div v-if="social.length" class="flex gap-4">
          <a
            v-for="item in social"
            :key="item.network"
            :href="item.url"
            target="_blank"
            rel="noopener"
            :aria-label="item.network"
            ><i :class="`pi pi-${item.network}`" class="text-xl"
          /></a>
        </div>
        <small>
          © {{ year }} {{ site.getSetting('companyName') || 'Cerca' }}
          <template v-if="site.getSetting('companyTaxId')">
            · NIT {{ site.getSetting('companyTaxId') }}</template
          >
        </small>
      </div>
    </footer>
  </div>
</template>
