<script setup lang="ts">
import { useSiteStore } from '@/stores/site.store'
import { formatMoney } from '@/utils/format'

const { t } = useI18n()
const text = useSiteText()
const site = useSiteStore()
</script>
<template>
  <section
    v-if="site.getServices.length"
    id="servicios"
    class="landing-section"
    aria-labelledby="services-title"
  >
    <div class="section-inner">
      <h2 id="services-title" class="section-title">
        {{ text('services_title') }}
      </h2>
      <p class="section-lead">{{ text('services_text') }}</p>
      <ul class="services-list">
        <li
          v-for="service in site.getServices"
          :key="service.id"
          :style="{ '--tone': service.color, '--tone-soft': service.colorSoft }"
        >
          <img
            v-if="service.imageUrl"
            :src="service.imageUrl"
            alt=""
            loading="lazy"
          />
          <span v-else class="service-icon"
            ><AppIcon :name="service.icon"
          /></span>
          <div>
            <h3>{{ service.name }}</h3>
            <p>{{ service.description }}</p>
          </div>
          <span class="service-price">{{
            t('services.from', { price: formatMoney(service.minPrice) })
          }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
