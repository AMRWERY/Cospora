import { defineStore } from 'pinia'
import { useStorage, useTimeoutFn } from '@vueuse/core'
import type { Product } from '~/types/product'

export const MAX_COMPARE = 4

export type CompareResult = 'added' | 'removed' | 'full'

export const useCompareStore = defineStore('compare-store', () => {
  const items = useStorage<Product[]>('cospora-compare', [])
  const fullNotice = ref(false)
  const { start: hideNotice } = useTimeoutFn(() => (fullNotice.value = false), 3000, { immediate: false })

  const count = computed(() => items.value.length)
  const has = (id: string) => items.value.some((p) => p.id === id)

  function toggle(product: Product): CompareResult {
    if (has(product.id)) {
      remove(product.id)
      return 'removed'
    }
    if (items.value.length >= MAX_COMPARE) {
      fullNotice.value = true
      hideNotice()
      return 'full'
    }
    items.value = [...items.value, product]
    return 'added'
  }
  function remove(id: string) {
    items.value = items.value.filter((p) => p.id !== id)
  }
  function clear() {
    items.value = []
  }

  return { items, count, fullNotice, has, toggle, remove, clear }
})
