<script setup lang="ts">
defineProps<{ name: string }>()
</script>
<template>
  <span class="material-symbols-rounded" aria-hidden="true">{{ name }}</span>
</template>
