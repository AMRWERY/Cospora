import { defineStore } from 'pinia'
import type { SortKey } from '~/utils/sortProducts'

export const PER_PAGE_OPTIONS = [12, 16, 20, 24, 30, 50] as const
export const SORT_OPTIONS: SortKey[] = [
  'featured', 'price-asc', 'price-desc', 'name-asc', 'name-desc', 'date-asc', 'date-desc', 'best-selling',
]

export const useCollectionViewStore = defineStore('collection-view-store', () => {
  const sortBy = ref<SortKey>('featured')
  const perPage = ref<number>(12)
  const setSort = (key: SortKey) => { sortBy.value = key }
  const setPerPage = (n: number) => {
    if ((PER_PAGE_OPTIONS as readonly number[]).includes(n)) perPage.value = n
  }
  return { sortBy, perPage, setSort, setPerPage }
})
