<template>
  <section class="max-w-5xl px-4 py-8 mx-auto">
    <h1 class="mb-8 text-3xl font-semibold text-center">{{ $t('stores.title') }}</h1>
    <div class="grid gap-6 md:grid-cols-3">
      <div v-for="s in STORES" :key="s.id" class="p-5 border rounded-lg">
        <h2 class="mb-2 font-semibold">{{ loc(s.name) }}</h2>
        <p class="mb-1 text-sm text-gray-600">{{ loc(s.address) }}</p>
        <p class="mb-1 text-sm text-gray-600" dir="ltr">{{ s.phone }}</p>
        <p class="mb-3 text-sm text-gray-600">{{ loc(s.hours) }}</p>
        <a :href="`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapQuery)}`"
          target="_blank" rel="noopener noreferrer" class="text-sm font-semibold underline">{{ $t('stores.directions') }}</a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { STORES } from '~/data/stores'
const loc = useLocalized()
const { t } = useI18n()
useHead({ title: () => t('stores.title') })
</script>
