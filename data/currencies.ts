export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'CHF'

export interface Currency {
  code: CurrencyCode
  symbol: string
  rate: number
  flag: string
}

// Illustrative fixed rates (UI only). Replace with live rates when the backend exists.
export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', rate: 1, flag: 'flagpack:us' },
  { code: 'EUR', symbol: '€', rate: 0.92, flag: 'flag:eu-4x3' },
  { code: 'GBP', symbol: '£', rate: 0.79, flag: 'flag:gb-4x3' },
  { code: 'CHF', symbol: 'CHF', rate: 0.88, flag: 'flag:ch-4x3' },
]

export const DEFAULT_CURRENCY: CurrencyCode = 'USD'
