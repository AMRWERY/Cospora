/** Deterministic mock numbers per product so they stay stable between renders. */
export const useSocialProof = (productId: MaybeRefOrGetter<string | undefined>) => {
  const seed = computed(() =>
    [...(toValue(productId) ?? '0')].reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 100000, 7),
  )
  return {
    sold: computed(() => 5 + (seed.value % 30)),
    hours: computed(() => 6 + (seed.value % 18)),
    viewing: computed(() => 40 + (seed.value % 200)),
  }
}
