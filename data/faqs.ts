import type { Localized } from '~/types/localized'

export interface FaqGroup {
  id: 'orders' | 'shipping' | 'returns'
  items: { q: Localized; a: Localized }[]
}

export const FAQ_GROUPS: FaqGroup[] = [
  { id: 'orders', items: [
    { q: { en: 'How do I place an order?', ar: 'كيف أقوم بإتمام طلب؟' }, a: { en: 'Add items to your cart, then follow the checkout steps to enter your delivery and payment details.', ar: 'أضف المنتجات إلى السلة ثم اتبع خطوات الدفع لإدخال بيانات التوصيل والدفع.' } },
    { q: { en: 'Can I change or cancel my order?', ar: 'هل يمكنني تعديل طلبي أو إلغاؤه؟' }, a: { en: 'Contact us within 2 hours of ordering and we will do our best to update it before it ships.', ar: 'تواصل معنا خلال ساعتين من الطلب وسنبذل جهدنا لتعديله قبل الشحن.' } },
  ] },
  { id: 'shipping', items: [
    { q: { en: 'How long does delivery take?', ar: 'كم تستغرق مدة التوصيل؟' }, a: { en: 'Orders ship within 1-2 business days and arrive in 3-7 business days.', ar: 'يتم شحن الطلبات خلال 1-2 يوم عمل وتصل خلال 3-7 أيام عمل.' } },
    { q: { en: 'Do you ship internationally?', ar: 'هل تشحنون دوليًا؟' }, a: { en: 'Yes, we ship to most countries. Shipping costs are calculated at checkout.', ar: 'نعم، نشحن إلى معظم الدول. تُحسب تكلفة الشحن عند الدفع.' } },
  ] },
  { id: 'returns', items: [
    { q: { en: 'What is your return policy?', ar: 'ما هي سياسة الإرجاع؟' }, a: { en: 'Unused items can be returned within 30 days for a full refund.', ar: 'يمكن إرجاع المنتجات غير المستخدمة خلال 30 يومًا مع استرداد كامل المبلغ.' } },
    { q: { en: 'How do I start a return?', ar: 'كيف أبدأ عملية إرجاع؟' }, a: { en: 'Contact us with your order number and we will send you the return instructions.', ar: 'تواصل معنا مع رقم طلبك وسنرسل لك تعليمات الإرجاع.' } },
  ] },
]
