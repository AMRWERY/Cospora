import type { Localized } from '~/types/localized'

export interface Post {
  slug: string
  title: Localized
  excerpt: Localized
  body: Localized[]
  date: string
  author: string
  tags: Localized[]
  color: string
}

export const POSTS: Post[] = [
  {
    slug: 'summer-glow-routine',
    title: { en: 'Your 5-Minute Summer Glow Routine', ar: 'روتين الإشراقة الصيفية في 5 دقائق' },
    excerpt: { en: 'Light layers, bright colours and a little highlighter are all you need.', ar: 'طبقات خفيفة وألوان مشرقة وقليل من الهايلايتر هو كل ما تحتاجينه.' },
    body: [
      { en: 'Summer calls for lighter textures. Start with a hydrating primer, then swap heavy foundation for a tinted moisturiser.', ar: 'يتطلب الصيف ملمسًا أخف. ابدئي ببرايمر مرطب ثم استبدلي كريم الأساس الثقيل بمرطب ملوّن.' },
      { en: 'Finish with a touch of cream blush and highlighter on the high points of your face for a fresh, lit-from-within look.', ar: 'اختمي ببعض أحمر الخدود الكريمي والهايلايتر على النقاط العالية للوجه لإطلالة نضرة ومشرقة.' },
    ],
    date: '2026-09-24', author: 'Cospora Team', tags: [{ en: 'Makeup', ar: 'مكياج' }, { en: 'Tips', ar: 'نصائح' }], color: '#f9a8d4',
  },
  {
    slug: 'choosing-your-signature-scent',
    title: { en: 'How to Choose Your Signature Scent', ar: 'كيف تختارين عطرك المميز' },
    excerpt: { en: 'Top, heart and base notes explained, plus how to test a fragrance properly.', ar: 'شرح النوتات العليا والوسطى والقاعدية وكيفية تجربة العطر بالشكل الصحيح.' },
    body: [
      { en: 'A perfume changes on your skin over hours. Always test on your wrist and wait at least twenty minutes before deciding.', ar: 'يتغير العطر على بشرتك مع الوقت. جرّبيه دائمًا على معصمك وانتظري عشرين دقيقة على الأقل قبل أن تقرري.' },
      { en: 'Floral scents feel romantic, woody ones feel warm and grounded, and citrus notes are perfect for daytime.', ar: 'العطور الزهرية رومانسية، والخشبية دافئة وثابتة، أما الحمضيات فمثالية للنهار.' },
    ],
    date: '2026-09-10', author: 'Nour A.', tags: [{ en: 'Fragrance', ar: 'عطور' }], color: '#c4b5fd',
  },
  {
    slug: 'nail-trends-this-season',
    title: { en: 'Nail Trends We Are Loving This Season', ar: 'صيحات الأظافر التي نحبها هذا الموسم' },
    excerpt: { en: 'From glossy neutrals to bold micro-French tips, here is what is trending.', ar: 'من الألوان المحايدة اللامعة إلى الفرنش الصغير الجريء، إليك أبرز الصيحات.' },
    body: [
      { en: 'Glossy, short nails in soft neutrals are everywhere. They look polished and suit every outfit.', ar: 'الأظافر القصيرة اللامعة بألوان هادئة منتشرة في كل مكان. تبدو أنيقة وتناسب كل الإطلالات.' },
      { en: 'Want something bolder? Try a micro-French tip in a vivid colour for a playful twist.', ar: 'تريدين شيئًا أجرأ؟ جرّبي الفرنش الصغير بلون زاهٍ لمسة مرحة.' },
    ],
    date: '2026-08-30', author: 'Cospora Team', tags: [{ en: 'Nail', ar: 'أظافر' }, { en: 'Trends', ar: 'صيحات' }], color: '#fda4af',
  },
]
