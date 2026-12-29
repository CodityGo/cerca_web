<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'

const site = useSiteStore()

await callOnce('site', () => site.load())
useIconFont()

onMounted(async () => {
  await nextTick()
  site.load()
})
</script>
<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <Toast position="bottom-left" />
</template>
