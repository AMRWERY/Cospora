<template>
  <section class="max-w-6xl px-4 py-8 mx-auto">
    <h1 class="mb-6 text-2xl font-semibold">{{ $t('compare.title') }}</h1>

    <div v-if="!compare.count" class="py-16 text-center">
      <p class="mb-4 text-gray-600">{{ $t('compare.empty') }}</p>
      <NuxtLinkLocale to="/collections/accessories" class="px-5 py-2 text-white bg-gray-900 rounded">
        {{ $t('cart.continue_shopping') }}
      </NuxtLinkLocale>
    </div>

    <div v-else class="overflow-x-auto">
      <table class="w-full text-sm text-start">
        <tbody>
          <tr class="border-b">
            <th class="p-3 font-medium text-start">{{ $t('compare.product') }}</th>
            <td v-for="p in compare.items" :key="p.id" class="p-3 align-top">
              <img :src="p.imgOne" :alt="p.title" class="object-cover w-32 h-32 mb-2 rounded" />
              <NuxtLinkLocale :to="`/accessories/details/${p.id}`" class="font-semibold hover:underline">{{ p.title }}</NuxtLinkLocale>
              <button type="button" class="block mt-2 text-xs text-red-600 underline" @click="compare.remove(p.id)">
                {{ $t('compare.remove') }}
              </button>
            </td>
          </tr>
          <tr class="border-b">
            <th class="p-3 font-medium text-start">{{ $t('compare.price') }}</th>
            <td v-for="p in compare.items" :key="p.id" class="p-3">{{ format(p.price) }}</td>
          </tr>
          <tr class="border-b">
            <th class="p-3 font-medium text-start">{{ $t('compare.availability') }}</th>
            <td v-for="p in compare.items" :key="p.id" class="p-3">
              {{ p.soldOut ? $t('badges.sold_out') : $t('compare.in_stock') }}
            </td>
          </tr>
          <tr class="border-b">
            <th class="p-3 font-medium text-start">{{ $t('compare.brand') }}</th>
            <td v-for="p in compare.items" :key="p.id" class="p-3">{{ p.brand || '—' }}</td>
          </tr>
          <tr class="border-b">
            <th class="p-3 font-medium text-start">{{ $t('compare.category') }}</th>
            <td v-for="p in compare.items" :key="p.id" class="p-3">{{ p.subCategoryTitle || p.categoryTitle || '—' }}</td>
          </tr>
          <tr>
            <th class="p-3 font-medium text-start">{{ $t('compare.description') }}</th>
            <td v-for="p in compare.items" :key="p.id" class="p-3 text-gray-600">{{ p.gridDesc || p.description || '—' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
const compare = useCompareStore()
const { format } = useCurrency()
const { t } = useI18n()
useHead({ title: () => t('compare.title') })
</script>
