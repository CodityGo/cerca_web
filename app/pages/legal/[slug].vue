<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'
import { formatLongDate } from '@/utils/format'
import { parseLegalBody } from '@/utils/legal'

const { t } = useI18n()
const site = useSiteStore()
const slug = String(useRoute().params.slug)

await callOnce(`legal-${slug}`, async () => {
  await site.loadDocument(slug)
})
const legal = computed(() => site.documents[slug] ?? null)
const parts = computed(() => parseLegalBody(legal.value?.body ?? ''))

useSeoMeta({
  title: () => `${legal.value?.title ?? t('legal.notFound')} · Cerca`,
})
onMounted(() => site.loadDocument(slug))
</script>
<template>
  <article class="legal-document">
    <template v-if="legal">
      <h1>{{ legal.title }}</h1>
      <p class="legal-version">
        {{
          t('legal.version', {
            version: legal.version,
            date: formatLongDate(legal.updatedAt),
          })
        }}
      </p>
      <component
        :is="part.isHeading ? 'h2' : 'p'"
        v-for="(part, index) in parts"
        :key="index"
        >{{ part.text }}</component
      >
    </template>
    <h1 v-else>{{ t('legal.notFound') }}</h1>
    <NuxtLink to="/">{{ t('legal.home') }}</NuxtLink>
  </article>
</template>
