
export const SITE = {
  name: 'Service365',
  nameFa: 'سرویس ۳۶۵',
  domain: 'service365.ir',
  url: 'https://service365.ir',

  language: 'fa',
  locale: 'fa_IR',
  direction: 'rtl',

  title: 'سرویس ۳۶۵ | خدمات تخصصی و متنوع',
  description:
    'معرفی و ارائه خدمات تخصصی در حوزه تعمیرات، خدمات فنی، گردشگری، تور، دارو و سایر خدمات.',

  tagline: 'خدمات تخصصی، دسترسی آسان، انتخاب آگاهانه',

  defaultImage: '/images/og-default.jpg',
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
    defaultTitle: 'سرویس ۳۶۵ | خدمات تخصصی',
    titleTemplate: '%s | سرویس ۳۶۵',
    robots: 'index, follow',

    keywords: [
      'خدمات تخصصی',
      'تعمیرات لوازم خانگی',
      'تعمیر یخچال',
      'تعمیر لباسشویی',
      'تعمیر ظرفشویی',
      'تعمیر کولر گازی',
      'خدمات گردشگری',
      'تور و مسافرت',
      'دارو',
      'خدمات فنی'
    ]
  }
} as const;

export const SITE_CATEGORIES = [
  {
    title: 'تعمیرات لوازم خانگی',
    slug: 'appliance-repair',
    description: 'خدمات تعمیر و سرویس انواع لوازم خانگی'
  },
  {
    title: 'خدمات ترکیه',
    slug: 'turkey-services',
    description: 'معرفی خدمات و سرویس‌های مرتبط با ترکیه'
  },
  {
    title: 'گردشگری و تور',
    slug: 'tourism',
    description: 'خدمات گردشگری، مسافرت و تور'
  },
  {
    title: 'دارو و محصولات سلامت',
    slug: 'medicine',
    description: 'معرفی و ارتباط برای محصولات دارویی'
  },
  {
    title: 'خدمات فنی و ساختمانی',
    slug: 'technical-services',
    description: 'خدمات تخصصی فنی و ساختمانی'
  },
  {
    title: 'آگهی‌ها و خدمات محلی',
    slug: 'classifieds',
    description: 'معرفی آگهی‌ها و خدمات محلی'
  }
] as const;
