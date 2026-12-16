import { CURRENCIES } from '~/data/currencies'

export const useCurrency = () => {
  const prefs = usePreferencesStore()
  const { locale } = useI18n()

  const currency = computed(() => prefs.currency)

  const format = (amountUsd: number | string | null | undefined): string => {
    const amount = typeof amountUsd === 'number' ? amountUsd : parseFloat(String(amountUsd))
    if (Number.isNaN(amount)) return ''
    const rate = CURRENCIES.find((c) => c.code === prefs.currency)?.rate ?? 1
    return new Intl.NumberFormat(locale.value === 'ar' ? 'ar-EG' : 'en-US', {
      style: 'currency',
      currency: prefs.currency,
    }).format(amount * rate)
  }

  return { currency, format }
}
