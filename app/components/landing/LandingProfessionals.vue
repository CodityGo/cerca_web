<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'

const text = useSiteText()
const site = useSiteStore()
const reasons = computed(() => site.getBlocks('professional'))
const start = computed(() => site.getSetting('webAppUrl') || '#descargar')
</script>
<template>
  <section
    id="profesionales"
    class="landing-section"
    aria-labelledby="pro-title"
  >
    <div class="section-inner">
      <div class="pro-panel">
        <div class="flex flex-col gap-5 items-start">
          <h2 id="pro-title" class="section-title">{{ text('pro_title') }}</h2>
          <p class="section-lead">{{ text('pro_text') }}</p>
          <a :href="start" class="app-button light">{{
            text('hero_cta_pro')
          }}</a>
        </div>
        <ul class="pro-list">
          <li v-for="reason in reasons" :key="reason.id">
            <AppIcon v-if="reason.icon" :name="reason.icon" />
            <div>
              <h3>{{ reason.title }}</h3>
              <p>{{ reason.text }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
