import type { Product } from '~/types/product'

/** Client-side search over the already-loaded products (swap for a backend query later). */
export const useProductSearch = (query: MaybeRefOrGetter<string>) => {
  const store = useNewProductsStoreStore()
  const loading = ref(false)

  onMounted(async () => {
    if (store.products.length === 0) {
      loading.value = true
      await store.fetchProducts()
      loading.value = false
    }
  })

  const results = computed<Product[]>(() => {
    const q = toValue(query).trim().toLowerCase()
    if (!q) return []
    return (store.products as Product[]).filter((p) =>
      [p.title, p.subtitle, p.brand, p.subCategoryTitle, p.categoryTitle].some((field) =>
        String(field ?? '').toLowerCase().includes(q),
      ),
    )
  })

  return { results, loading }
}
