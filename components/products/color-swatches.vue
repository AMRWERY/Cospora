<template>
  <div v-if="colors?.length" class="flex items-center justify-center gap-1.5 mt-2">
    <span v-for="color in colors" :key="color" :title="color" :style="{ backgroundColor: color }"
      class="inline-block w-4 h-4 border border-gray-300 rounded-full" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ colors?: string[] }>()
</script>
