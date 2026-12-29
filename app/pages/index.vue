<script setup lang="ts">
const text = useSiteText()
const siteUrl = useRuntimeConfig().public.SITE_URL

useSeoMeta({
  title: () => text('seo_title'),
  description: () => text('seo_description'),
  ogTitle: () => text('seo_title'),
  ogDescription: () => text('seo_description'),
  ogType: 'website',
  ogLocale: 'es_CO',
  ogUrl: () => String(siteUrl ?? ''),
})
</script>
<template>
  <div>
    <LandingHero />
    <LandingBanners />
    <LandingServices />
    <LandingSteps />
    <LandingBenefits />
    <LandingProfessionals />
    <LandingFaq />
    <LandingDownload />
    <LandingContact />
  </div>
</template>
