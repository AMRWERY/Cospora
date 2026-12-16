<template>
  <section class="max-w-6xl px-4 py-8 mx-auto">
    <h1 class="mb-6 text-2xl font-semibold">
      <template v-if="q">{{ $t('search.results_for', { n: results.length, q }) }}</template>
      <template v-else>{{ $t('search.title') }}</template>
    </h1>

    <div v-if="!q" class="py-10 text-center text-gray-600">
      <p class="mb-4">{{ $t('search.enter_term') }}</p>
      <p class="mb-2 text-xs uppercase">{{ $t('search.trending') }}</p>
      <div class="flex flex-wrap justify-center gap-2">
        <NuxtLinkLocale v-for="term in trending" :key="term" :to="{ path: '/search', query: { q: term } }"
          class="px-3 py-1 text-sm border rounded-full hover:bg-gray-100">{{ term }}</NuxtLinkLocale>
      </div>
    </div>

    <p v-else-if="loading" class="py-10 text-center text-gray-500">{{ $t('search.loading') }}</p>

    <p v-else-if="!results.length" class="py-10 text-center text-gray-600">{{ $t('search.no_results', { q }) }}</p>

    <div v-else class="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
      <div v-for="p in results" :key="p.id" class="relative group">
        <NuxtLinkLocale :to="`/accessories/details/${p.id}`" class="block h-56 overflow-hidden rounded-xl">
          <img :src="p.imgOne" :alt="p.title" class="object-cover w-full h-full transition duration-500 group-hover:scale-105" />
        </NuxtLinkLocale>
        <div class="absolute top-2 start-2"><product-badges :product="p" /></div>
        <h2 class="mt-3 text-sm font-bold text-center truncate">{{ p.title }}</h2>
        <p class="text-sm text-center text-red-700">{{ format(p.price) }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const route = useRoute()
const { t } = useI18n()
const { format } = useCurrency()

const q = computed(() => String(Array.isArray(route.query.q) ? route.query.q[0] : (route.query.q ?? '')).trim())
const { results, loading } = useProductSearch(q)
const trending = ['Lipstick', 'Perfume', 'Nail', 'Brush', 'Earrings']

useHead({ title: () => t('search.title') })
</script>
