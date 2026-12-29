<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'

const text = useSiteText()
const site = useSiteStore()
const benefits = computed(() => site.getBlocks('benefit'))
</script>
<template>
  <section
    v-if="benefits.length"
    class="landing-section"
    aria-labelledby="benefits-title"
  >
    <div class="section-inner benefits-grid">
      <div>
        <h2 id="benefits-title" class="section-title">
          {{ text('benefits_title') }}
        </h2>
        <p class="section-lead">{{ text('benefits_text') }}</p>
      </div>
      <ul class="benefits-list">
        <li
          v-for="benefit in benefits"
          :key="benefit.id"
          :style="{ '--tone': benefit.color }"
        >
          <AppIcon v-if="benefit.icon" :name="benefit.icon" />
          <div>
            <h3>{{ benefit.title }}</h3>
            <p>{{ benefit.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
