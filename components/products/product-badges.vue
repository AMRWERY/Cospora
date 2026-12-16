<template>
  <div class="flex flex-col items-start gap-1 text-xs text-white">
    <span v-if="product.sale" class="px-2 py-1 bg-red-500 rounded">{{ $t('badges.sale') }}</span>
    <span v-if="product.new" class="px-2 py-1 bg-black rounded">{{ $t('badges.new') }}</span>
    <span v-if="product.preOrder" class="px-2 py-1 bg-blue-600 rounded">{{ $t('badges.pre_order') }}</span>
    <span v-if="product.soldOut" class="px-2 py-1 bg-gray-500 rounded">{{ $t('badges.sold_out') }}</span>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types/product'
defineProps<{ product: Product }>()
</script>
