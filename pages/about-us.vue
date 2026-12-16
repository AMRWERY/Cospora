<template>
  <section class="max-w-5xl px-4 py-8 mx-auto">
    <h1 class="mb-2 text-3xl font-semibold text-center">{{ $t('about.title') }}</h1>
    <p class="max-w-2xl mx-auto mb-10 text-center text-gray-600">{{ $t('about.intro') }}</p>

    <div class="grid gap-6 mb-12 md:grid-cols-3">
      <div v-for="v in values" :key="v" class="p-6 text-center border rounded-lg">
        <h2 class="mb-2 font-semibold">{{ $t(`about.values.${v}.title`) }}</h2>
        <p class="text-sm text-gray-600">{{ $t(`about.values.${v}.text`) }}</p>
      </div>
    </div>

    <h2 class="mb-6 text-xl font-semibold text-center">{{ $t('about.team') }}</h2>
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="m in team" :key="m" class="text-center">
        <div class="flex items-center justify-center w-24 h-24 mx-auto mb-3 text-2xl font-semibold text-white bg-gray-800 rounded-full">
          {{ $t(`about.members.${m}.name`).charAt(0) }}
        </div>
        <p class="font-semibold">{{ $t(`about.members.${m}.name`) }}</p>
        <p class="text-xs text-gray-500">{{ $t(`about.members.${m}.role`) }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const values = ['quality', 'care', 'community'] as const
const team = ['one', 'two', 'three', 'four'] as const
const { t } = useI18n()
useHead({ title: () => t('about.title') })
</script>
