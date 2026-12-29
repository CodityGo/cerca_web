<script setup lang="ts">
/// Una ilustración de lo que pasa en la app —postulaciones y código—, hecha con
/// los mismos elementos del diseño. No son personas ni precios reales.
const { t } = useI18n()
</script>
<template>
  <figure class="hero-demo" :aria-label="t('demo.label')">
    <div class="demo-phone" aria-hidden="true">
      <div class="demo-request">
        <span class="demo-icon"><AppIcon name="cleaning_services" /></span>
        <div>
          <strong>{{ t('demo.title') }}</strong>
          <small>{{ t('demo.when') }}</small>
        </div>
      </div>
      <p class="demo-label">{{ t('demo.applicants') }}</p>
      <div
        v-for="(name, index) in ['first', 'second']"
        :key="name"
        class="demo-offer"
        :class="{ 'is-chosen': index === 0 }"
      >
        <span class="demo-avatar">{{ t(`demo.${name}`).charAt(0) }}</span>
        <div class="flex-1">
          <strong>{{ t(`demo.${name}`) }}</strong>
          <small><AppIcon name="verified_user" /> 4,{{ 9 - index }}</small>
        </div>
        <AppIcon v-if="index === 0" name="check_circle" class="demo-check" />
        <span v-else class="demo-choose">{{ t('demo.choose') }}</span>
      </div>
    </div>
    <div class="demo-code" aria-hidden="true">
      <span>{{ t('demo.code') }}</span>
      <div class="demo-digits">
        <b v-for="digit in '4821'" :key="digit">{{ digit }}</b>
      </div>
      <small>{{ t('demo.codeHelp') }}</small>
    </div>
  </figure>
</template>
