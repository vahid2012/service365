
export const SITE = {
  name: 'Service365',
  nameFa: 'سرویس ۳۶۵',
  domain: 'service365.ir',
  url: 'https://service365.ir',

  language: 'fa',
  locale: 'fa_IR',
  direction: 'rtl',

  title: 'سرویس ۳۶۵ | خدمات تعمیرات و سرویس تخصصی',
  description:
    'مرجع معرفی خدمات تعمیرات لوازم خانگی، خدمات فنی و ساختمانی، خدمات مرتبط با ترکیه و سایر خدمات تخصصی.',

  tagline: 'خدمات تخصصی، دسترسی آسان، انتخاب آگاهانه',

  defaultImage: '/images/og-default.jpg',

  themeColor: '#123B63',

  social: {
    instagram: '',
    telegram: '',
    whatsapp: ''
  },

  contact: {
    phone: '',
    mobile: '',
    email: '',
    address: ''
  },

  seo: {
    defaultTitle:
      'سرویس ۳۶۵ | خدمات تعمیرات و سرویس تخصصی',

    titleTemplate: '%s | سرویس ۳۶۵',

    robots: 'index, follow',

    keywords: [
      'تعمیرات لوازم خانگی',
      'تعمیر یخچال',
      'تعمیر لباسشویی',
      'تعمیر ظرفشویی',
      'تعمیر کولر گازی',
      'خدمات فنی',
      'خدمات ساختمانی',
      'خدمات ترکیه'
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
