<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'

const text = useSiteText()
const site = useSiteStore()
const steps = computed(() => site.getBlocks('step'))
</script>
<template>
  <section
    v-if="steps.length"
    id="como-funciona"
    class="landing-section is-white"
    aria-labelledby="steps-title"
  >
    <div class="section-inner">
      <h2 id="steps-title" class="section-title">{{ text('steps_title') }}</h2>
      <p class="section-lead">{{ text('steps_text') }}</p>
      <ol class="steps-list">
        <li
          v-for="(step, index) in steps"
          :key="step.id"
          :style="{ '--tone': step.color }"
        >
          <span class="step-number">{{ index + 1 }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
