import { useStorage } from '@vueuse/core'
import { SEED_REVIEWS, type Review } from '~/data/reviews'

export interface NewReview {
  name: string
  rating: number
  comment: string
}

/** UI-only: added reviews live in localStorage until a backend exists. Swap internals later. */
export const useReviews = (productId: MaybeRefOrGetter<string | undefined>) => {
  const added = useStorage<Record<string, Review[]>>('cospora-reviews', {})
  const id = computed(() => toValue(productId) ?? '')

  const reviews = computed<Review[]>(() => [...(added.value[id.value] ?? []), ...SEED_REVIEWS])
  const average = computed(() =>
    reviews.value.length ? reviews.value.reduce((sum, r) => sum + r.rating, 0) / reviews.value.length : 0,
  )

  /** Returns false (and adds nothing) when the rating is not 1-5 or name/comment is blank. */
  function add(review: NewReview): boolean {
    const name = review.name.trim()
    const comment = review.comment.trim()
    if (!id.value || !name || !comment || review.rating < 1 || review.rating > 5) return false
    const entry: Review = { id: `u${Date.now()}`, name, comment, rating: review.rating, date: new Date().toISOString().slice(0, 10) }
    added.value = { ...added.value, [id.value]: [entry, ...(added.value[id.value] ?? [])] }
    return true
  }

  return { reviews, average, add }
}
