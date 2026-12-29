<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'

const site = useSiteStore()
</script>
<template>
  <section v-if="site.getBanners.length" class="landing-section !pb-0">
    <div class="section-inner banners-list">
      <component
        :is="banner.linkUrl ? 'a' : 'div'"
        v-for="banner in site.getBanners"
        :key="banner.id"
        :href="banner.linkUrl || undefined"
        class="landing-banner"
        :style="{ '--tone': banner.color, '--tone-mid': banner.colorMid }"
      >
        <img
          v-if="banner.imageUrl"
          :src="banner.imageUrl"
          :alt="banner.title"
          loading="lazy"
        />
        <template v-else>
          <div>
            <strong>{{ banner.title }}</strong>
            <p>{{ banner.text }}</p>
          </div>
          <AppIcon :name="banner.icon" />
        </template>
      </component>
    </div>
  </section>
</template>
