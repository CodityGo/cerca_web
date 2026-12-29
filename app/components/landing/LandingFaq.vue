<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'

const text = useSiteText()
const site = useSiteStore()
const questions = computed(() => site.getBlocks('faq'))
</script>
<template>
  <section
    v-if="questions.length"
    id="preguntas"
    class="landing-section is-white"
    aria-labelledby="faq-title"
  >
    <div class="section-inner faq-grid">
      <h2 id="faq-title" class="section-title">{{ text('faq_title') }}</h2>
      <div class="faq-list">
        <details v-for="question in questions" :key="question.id">
          <summary>{{ question.title }}</summary>
          <p>{{ question.text }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
