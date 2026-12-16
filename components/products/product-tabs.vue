<template>
  <div class="mt-10">
    <HeadlessTabGroup>
      <HeadlessTabList class="flex gap-6 overflow-x-auto border-b">
        <HeadlessTab v-for="tab in tabs" :key="tab" v-slot="{ selected }" as="template">
          <button type="button" :class="['pb-3 text-sm whitespace-nowrap outline-none transition-colors',
            selected ? 'border-b-2 border-black font-semibold' : 'text-gray-500 hover:text-gray-900']">
            {{ $t('product.tabs.' + tab) }}
          </button>
        </HeadlessTab>
      </HeadlessTabList>

      <HeadlessTabPanels class="py-6 text-sm text-gray-700">
        <HeadlessTabPanel>
          <p>{{ product?.description || product?.gridDesc || $t('product.no_description') }}</p>
        </HeadlessTabPanel>

        <HeadlessTabPanel>
          <div class="flex items-center gap-3 mb-6">
            <span class="text-3xl font-semibold">{{ average.toFixed(1) }}</span>
            <star-rating :value="average" />
            <span class="text-xs text-gray-500">{{ $t('product.review_count', { n: reviews.length }) }}</span>
          </div>

          <ul class="mb-8 space-y-5">
            <li v-for="r in reviews" :key="r.id" class="pb-4 border-b">
              <div class="flex items-center gap-2">
                <star-rating :value="r.rating" />
                <span class="font-semibold">{{ r.name }}</span>
                <span class="text-xs text-gray-400">{{ r.date }}</span>
              </div>
              <p class="mt-1">{{ r.comment }}</p>
            </li>
          </ul>

          <form class="max-w-lg space-y-3" novalidate @submit.prevent="submit">
            <h3 class="font-semibold">{{ $t('product.write_review') }}</h3>
            <input v-model="form.name" type="text" :placeholder="$t('form.name')"
              class="w-full px-3 py-2 border rounded" />
            <div class="flex items-center gap-1" role="radiogroup" :aria-label="$t('product.rating')">
              <button v-for="n in 5" :key="n" type="button" :aria-label="String(n)" @click="form.rating = n">
                <icon :name="n <= form.rating ? 'ic:round-star' : 'ic:round-star-border'" class="w-6 h-6 text-amber-400" />
              </button>
            </div>
            <textarea v-model="form.comment" rows="3" :placeholder="$t('product.your_comment')"
              class="w-full px-3 py-2 border rounded" />
            <p v-if="error" class="text-xs text-red-600">{{ $t('product.review_invalid') }}</p>
            <p v-if="sent" class="text-xs text-green-600">{{ $t('product.review_thanks') }}</p>
            <button type="submit" class="px-5 py-2 text-white bg-black rounded hover:bg-gray-700">
              {{ $t('product.submit_review') }}
            </button>
          </form>
        </HeadlessTabPanel>

        <HeadlessTabPanel class="space-y-3">
          <p>{{ $t('product.shipping.returns') }}</p>
          <p>{{ $t('product.shipping.delivery') }}</p>
          <p>{{ $t('product.shipping.cost') }}</p>
        </HeadlessTabPanel>
      </HeadlessTabPanels>
    </HeadlessTabGroup>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{ product?: Product | null }>()
const tabs = ['description', 'reviews', 'shipping'] as const

const { reviews, average, add } = useReviews(() => props.product?.id)

const form = reactive({ name: '', rating: 5, comment: '' })
const error = ref(false)
const sent = ref(false)

const submit = () => {
  sent.value = false
  error.value = !add({ ...form })
  if (!error.value) {
    sent.value = true
    form.name = ''
    form.comment = ''
    form.rating = 5
  }
}
</script>
