
export const SITE = {
  name: 'Service365',
  nameFa: 'سرویس ۳۶۵',
  domain: 'service365.ir',
  url: 'https://service365.ir',

  language: 'fa',
  locale: 'fa_IR',
  direction: 'rtl',

  title: 'سرویس ۳۶۵ | راهنمای تعمیر و سرویس پکیج و خدمات بازرگانی',
  description:
    'راهنمای تعمیر و سرویس پکیج دیواری در شهرهای منتخب و معرفی خدمات بازرگانی در ارومیه.',

  tagline: 'خدمات تخصصی، دسترسی آسان، انتخاب آگاهانه',

  defaultImage: '/og-default.svg',
  themeColor: '#123B63',

  contacts: {
    tourism: {
      phone: '09143403431',
      whatsapp: '09143403431',
      whatsappUrl: 'https://wa.me/989143403431',
      label: 'تماس و واتساپ گردشگری و تور'
    },

    medicine: {
      phone: null,
      whatsapp: '09032486073',
      whatsappUrl: 'https://wa.me/989032486073',
      label: 'فقط واتساپ دارو'
    },

    general: {
      phone: '09032486073',
      whatsapp: null,
      label: 'تماس تلفنی سایر خدمات'
    }
  },

  seo: {
    defaultTitle: 'سرویس ۳۶۵ | تعمیر پکیج و خدمات بازرگانی',
    titleTemplate: '%s | سرویس ۳۶۵',
    robots: 'index, follow',

    keywords: [
      'خدمات تخصصی',
      'تعمیرات لوازم خانگی',
      'تعمیر یخچال',
      'تعمیر لباسشویی',
      'تعمیر ظرفشویی',
      'تعمیر کولر گازی',
      'تعمیر پکیج دیواری',
      'سرویس پکیج',
      'خدمات بازرگانی'
    ]
  }
} as const;

export const SITE_CATEGORIES = [
  {
    title: 'تعمیر و سرویس پکیج دیواری',
    slug: 'boiler-repair',
    description: 'راهنماهای تعمیر و سرویس پکیج دیواری در شهرهای منتخب'
  },
  {
    title: 'خدمات بازرگانی',
    slug: 'commercial-services',
    description: 'معرفی فروش کالا، صنایع دستی و خدمات بازرگانی'
  }
] as const;
