<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'

const { t } = useI18n()
const site = useSiteStore()

/// Una tienda sin enlace se anuncia como "Muy pronto": nunca un botón roto.
const stores = computed(() => [
  {
    key: 'android',
    icon: 'pi pi-google',
    url: site.getSetting('androidStoreUrl'),
  },
  { key: 'ios', icon: 'pi pi-apple', url: site.getSetting('iosStoreUrl') },
])
</script>
<template>
  <div class="flex flex-wrap gap-3">
    <component
      :is="store.url ? 'a' : 'span'"
      v-for="store in stores"
      :key="store.key"
      :href="store.url || undefined"
      class="app-button store"
      :class="{ 'is-disabled': !store.url }"
      :target="store.url ? '_blank' : undefined"
      rel="noopener"
    >
      <i :class="store.icon" aria-hidden="true" />
      <span>
        <span class="store-caption">{{
          t(store.url ? 'stores.available' : 'stores.soon')
        }}</span>
        <span class="store-name">{{ t(`stores.${store.key}`) }}</span>
      </span>
    </component>
  </div>
</template>
