import type { Product } from '~/types/product'

export type SortKey =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc'
  | 'name-desc'
  | 'date-asc'
  | 'date-desc'
  | 'best-selling'

const num = (v: unknown, fallback: number): number => {
  const n = typeof v === 'number' ? v : parseFloat(String(v))
  return Number.isNaN(n) ? fallback : n
}
const time = (v: unknown): number => {
  const t = typeof v === 'number' ? v : Date.parse(String(v))
  return Number.isNaN(t) ? 0 : t
}

/** Pure: returns a new array; products missing price/name/createdAt/sold sort last or keep order. */
export const sortProducts = (list: Product[], sortBy: SortKey): Product[] => {
  const copy = [...list]
  switch (sortBy) {
    case 'price-asc':
      return copy.sort((a, b) => num(a.price, Infinity) - num(b.price, Infinity))
    case 'price-desc':
      return copy.sort((a, b) => num(b.price, -Infinity) - num(a.price, -Infinity))
    case 'name-asc':
      return copy.sort((a, b) => String(a.title ?? '').localeCompare(String(b.title ?? '')))
    case 'name-desc':
      return copy.sort((a, b) => String(b.title ?? '').localeCompare(String(a.title ?? '')))
    case 'date-asc':
      return copy.sort((a, b) => time(a.createdAt) - time(b.createdAt))
    case 'date-desc':
      return copy.sort((a, b) => time(b.createdAt) - time(a.createdAt))
    case 'best-selling':
      return copy.sort((a, b) => num(b.sold, 0) - num(a.sold, 0))
    default:
      return copy
  }
}
