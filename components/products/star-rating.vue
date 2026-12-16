<template>
  <span class="inline-flex" :aria-label="`${value.toFixed(1)} / 5`">
    <icon v-for="n in 5" :key="n" :name="n <= Math.round(value) ? 'ic:round-star' : 'ic:round-star-border'"
      class="w-4 h-4 text-amber-400" />
  </span>
</template>

<script setup lang="ts">
defineProps<{ value: number }>()
</script>
