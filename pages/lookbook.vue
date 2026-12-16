<template>
  <section class="max-w-6xl px-4 py-8 mx-auto">
    <h1 class="mb-2 text-3xl font-semibold text-center">{{ $t('lookbook.title') }}</h1>
    <p class="mb-8 text-center text-gray-600">{{ $t('lookbook.intro') }}</p>
    <div class="grid grid-cols-2 gap-4 md:grid-cols-3">
      <NuxtLinkLocale v-for="look in looks" :key="look.key" :to="look.to"
        class="relative flex items-end h-64 p-4 overflow-hidden rounded-lg group" :style="{ backgroundColor: look.color }">
        <div class="absolute inset-0 transition-colors duration-300 bg-black/0 group-hover:bg-black/20" />
        <div class="relative text-white">
          <h2 class="text-lg font-semibold">{{ $t(`lookbook.looks.${look.key}.title`) }}</h2>
          <p class="text-xs underline">{{ $t('lookbook.shop_look') }}</p>
        </div>
      </NuxtLinkLocale>
    </div>
  </section>
</template>

<script setup lang="ts">
const looks = [
  { key: 'daily', color: '#f9a8d4', to: '/collections/makeup' },
  { key: 'evening', color: '#a78bfa', to: '/collections/makeup' },
  { key: 'bold', color: '#fb7185', to: '/collections/accessories' },
  { key: 'natural', color: '#fcd34d', to: '/collections/makeup' },
  { key: 'glam', color: '#f472b6', to: '/collections/accessories' },
  { key: 'fresh', color: '#6ee7b7', to: '/collections/accessories' },
]
const { t } = useI18n()
useHead({ title: () => t('lookbook.title') })
</script>
