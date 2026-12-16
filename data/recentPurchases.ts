export interface RecentPurchase {
  name: string
  city: string
  product: string
  minutesAgo: number
}

export const RECENT_PURCHASES: RecentPurchase[] = [
  { name: 'Sara', city: 'Cairo', product: 'Velvet Lipstick', minutesAgo: 4 },
  { name: 'Emma', city: 'London', product: 'Rose Eau de Parfum', minutesAgo: 9 },
  { name: 'Layla', city: 'Dubai', product: 'Nail Polish Set', minutesAgo: 14 },
  { name: 'Julia', city: 'Berlin', product: 'Pro Makeup Brush Kit', minutesAgo: 21 },
  { name: 'Nour', city: 'Riyadh', product: 'Glow Highlighter', minutesAgo: 33 },
  { name: 'Chloe', city: 'Paris', product: 'Gold Hoop Earrings', minutesAgo: 47 },
]
