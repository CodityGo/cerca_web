<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'

const { t } = useI18n()
const text = useSiteText()
const site = useSiteStore()
</script>
<template>
  <section
    id="descargar"
    class="landing-section"
    aria-labelledby="download-title"
  >
    <div class="section-inner download-panel">
      <div>
        <h2 id="download-title" class="section-title">
          {{ text('download_title') }}
        </h2>
        <p class="section-lead">{{ text('download_text') }}</p>
      </div>
      <div class="flex flex-col gap-3 items-start">
        <AppStoreButtons />
        <a
          v-if="site.getSetting('webAppUrl')"
          :href="site.getSetting('webAppUrl')"
          class="app-button transparent"
          >{{ t('stores.web') }} <AppIcon name="arrow_forward"
        /></a>
      </div>
    </div>
  </section>
</template>
