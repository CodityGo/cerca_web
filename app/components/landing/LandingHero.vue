<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'

const text = useSiteText()
const site = useSiteStore()
/// Con versión web se entra de una vez; sin ella, a la sección de descarga.
const start = computed(() => site.getSetting('webAppUrl') || '#descargar')
</script>
<template>
  <section class="landing-hero" aria-labelledby="hero-title">
    <div class="section-inner hero-grid">
      <div class="flex flex-col gap-6 items-start">
        <h1 id="hero-title">{{ text('hero_title') }}</h1>
        <p class="hero-lead">{{ text('hero_text') }}</p>
        <div class="flex flex-wrap gap-3">
          <a :href="start" class="app-button primary">{{ text('hero_cta') }}</a>
          <a href="#profesionales" class="app-button bordered">{{
            text('hero_cta_pro')
          }}</a>
        </div>
      </div>
      <LandingDemo />
    </div>
  </section>
</template>
