import type { Localized } from '~/types/localized'

export interface StoreLocation {
  id: string
  name: Localized
  address: Localized
  phone: string
  hours: Localized
  mapQuery: string
}

export const STORES: StoreLocation[] = [
  { id: 'cairo', name: { en: 'Cospora Cairo', ar: 'كوسبورا القاهرة' }, address: { en: '12 Tahrir Street, Downtown, Cairo', ar: '12 شارع التحرير، وسط البلد، القاهرة' }, phone: '+20 2 1234 5678', hours: { en: 'Sat-Thu 10am-10pm, Fri 2pm-10pm', ar: 'السبت-الخميس 10ص-10م، الجمعة 2م-10م' }, mapQuery: '12 Tahrir Street Cairo' },
  { id: 'alexandria', name: { en: 'Cospora Alexandria', ar: 'كوسبورا الإسكندرية' }, address: { en: '5 Corniche Road, Alexandria', ar: '5 طريق الكورنيش، الإسكندرية' }, phone: '+20 3 8765 4321', hours: { en: 'Daily 10am-11pm', ar: 'يوميًا 10ص-11م' }, mapQuery: '5 Corniche Road Alexandria' },
  { id: 'dubai', name: { en: 'Cospora Dubai', ar: 'كوسبورا دبي' }, address: { en: 'Level 2, City Mall, Dubai', ar: 'الطابق 2، سيتي مول، دبي' }, phone: '+971 4 123 4567', hours: { en: 'Daily 10am-12am', ar: 'يوميًا 10ص-12م' }, mapQuery: 'City Mall Dubai' },
]
