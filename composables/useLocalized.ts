import type { Localized } from '~/types/localized'

/** Picks the active-locale text from mock content shaped like { en, ar }. */
export const useLocalized = () => {
  const { locale } = useI18n()
  return (value: Localized): string => value[locale.value === 'ar' ? 'ar' : 'en']
}
