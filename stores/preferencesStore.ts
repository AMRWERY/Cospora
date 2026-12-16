import { defineStore } from 'pinia'
import { useStorage } from '@vueuse/core'
import { CURRENCIES, DEFAULT_CURRENCY, type CurrencyCode } from '~/data/currencies'

interface Prefs {
  currency: string
  cookiesAccepted: boolean
}

export const usePreferencesStore = defineStore('preferences-store', () => {
  // useStorage persists to localStorage and falls back to defaults on bad/missing JSON
  const saved = useStorage<Prefs>(
    'cospora-prefs',
    { currency: DEFAULT_CURRENCY, cookiesAccepted: false },
    undefined,
    { mergeDefaults: true },
  )

  const currency = computed<CurrencyCode>(() =>
    CURRENCIES.some((c) => c.code === saved.value.currency)
      ? (saved.value.currency as CurrencyCode)
      : DEFAULT_CURRENCY,
  )
  const cookiesAccepted = computed(() => saved.value.cookiesAccepted === true)

  function setCurrency(code: CurrencyCode) {
    if (!CURRENCIES.some((c) => c.code === code)) return
    saved.value = { ...saved.value, currency: code }
  }
  function acceptCookies() {
    saved.value = { ...saved.value, cookiesAccepted: true }
  }

  return { currency, cookiesAccepted, setCurrency, acceptCookies }
})
