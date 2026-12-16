<template>
  <div>
    <p class="mb-3 text-xs font-thin underline">{{ $t('product.offer_ends_in') }}</p>
    <div class="flex flex-wrap gap-4 mb-6">
      <div v-for="unit in units" :key="unit.key"
        class="flex flex-col items-center justify-center w-16 h-16 text-xs border rounded-full">
        <span class="font-semibold tabular-nums">{{ unit.value }}</span>
        <span>{{ $t('product.' + unit.key) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// offer always ends at the next midnight so the demo never shows an expired offer
const endsAt = new Date()
endsAt.setHours(24, 0, 0, 0)
const { days, hours, minutes, seconds } = useCountdown(endsAt)
const units = computed(() => [
  { key: 'days', value: days.value },
  { key: 'hours', value: hours.value },
  { key: 'mins', value: minutes.value },
  { key: 'secs', value: seconds.value },
])
</script>
