import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'gem'
  | 'heart'
  | 'crown'
  | 'star'
  | 'ribbon'
  | 'sun'
  | 'gift';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-butterfly',
    title: 'پلاک پروانه',
    icon: 'sparkles',
    badge: 'ترند',
    slides: [
      {
        id: 'st-1-1',
        headline: 'درخشش ظریف پروانه با نگین‌های زیرکونیا',
        caption: 'انتخاب مناسب برای استایل روزمره و هدیه‌ای ظریف در سه رنگ طلایی، رزگلد و نقره‌ای.',
        accentLabel: 'گردنبند محبوب',
        targetProductId: 'zed-butterfly-necklace',
        gradientClass: 'from-[#fff2f9] via-[#fcd9ee] to-[#f7b8df]',
      },
      {
        id: 'st-1-2',
        headline: 'زنجیر رگلاژ ۴۰ و ۴۵ سانتی‌متری',
        caption: 'در صفحه محصول می‌توانید رنگ روکش و طول زنجیر را پیش از افزودن به سبد انتخاب کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'zed-butterfly-necklace',
        gradientClass: 'from-[#fff5fa] via-[#fde1f2] to-[#f9c3e5]',
      },
    ],
  },
  {
    id: 'story-pearl',
    title: 'گوشواره مروارید',
    icon: 'gem',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'گوشواره حلقه‌ای با آویز مروارید صیقلی',
        caption: 'بسیار سبک با قفل کلیکی راحت، هماهنگ با مانتوهای مجلسی و استایل کژوال.',
        accentLabel: 'کلاسیک مدرن',
        targetProductId: 'zed-pearl-hoops',
        gradientClass: 'from-[#fff2f9] via-[#fcdcf0] to-[#f8bee2]',
      },
    ],
  },
  {
    id: 'story-rings',
    title: 'ست انگشتر',
    icon: 'heart',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پنج حلقه مینیمال در یک ست پینترستی',
        caption: 'ترکیب قلب ظریف، حلقه پیچی و تک‌نگین برای استایل چندانگشتری دست.',
        accentLabel: 'ست ۵ عددی',
        targetProductId: 'zed-stack-rings',
        gradientClass: 'from-[#fff4fa] via-[#fce0f1] to-[#f7bae0]',
      },
    ],
  },
  {
    id: 'story-claw',
    title: 'کلیپس و پاپیون',
    icon: 'ribbon',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کلیپس مرمری پاستلی و گیره پاپیون ساتن',
        caption: 'اکسسوری موی ترند برای جمع‌کردن سریع موها بدون کشیدگی یا آسیب.',
        accentLabel: 'اکسسوری مو',
        targetProductId: 'zed-claw-bow-set',
        gradientClass: 'from-[#fff2f9] via-[#fddcf0] to-[#f9bfe3]',
      },
    ],
  },
  {
    id: 'story-bracelet',
    title: 'دستبند چارم',
    icon: 'star',
    slides: [
      {
        id: 'st-5-1',
        headline: 'دستبند شبدر و مروارید در دو طیف رنگی',
        caption: 'قابل تنظیم برای مچ‌های ظریف تا متوسط؛ ایده‌آل برای ست‌کردن کنار ساعت.',
        accentLabel: 'ظرافت مچ',
        targetProductId: 'zed-clover-bracelet',
        gradientClass: 'from-[#fff5fa] via-[#fde2f3] to-[#f8c1e3]',
      },
    ],
  },
  {
    id: 'story-choker',
    title: 'چوکر دولایه',
    icon: 'crown',
    slides: [
      {
        id: 'st-6-1',
        headline: 'چوکر مرواریدی با آویز قطره',
        caption: 'دو ردیف هماهنگ متصل به قفل مشترک برای جلوه‌ای مرتب روی یقه لباس.',
        accentLabel: 'استایل مجلسی',
        targetProductId: 'zed-pearl-choker',
        gradientClass: 'from-[#fff2f9] via-[#fcdaf0] to-[#f7b9df]',
      },
    ],
  },
  {
    id: 'story-shades',
    title: 'عینک کات‌آی',
    icon: 'sun',
    slides: [
      {
        id: 'st-7-1',
        headline: 'فریم کات‌آی باریک با فیلتر UV400',
        caption: 'اکسسوری تکمیل‌کننده استایل خیابانی در رنگ‌های مشکی براق و صورتی.',
        accentLabel: 'استایل روز',
        targetProductId: 'zed-cateye-sunglasses',
        gradientClass: 'from-[#fff4fa] via-[#fde1f2] to-[#f8c4e5]',
      },
    ],
  },
  {
    id: 'story-gift',
    title: 'باکس هدیه',
    icon: 'gift',
    badge: 'پک هدیه',
    slides: [
      {
        id: 'st-8-1',
        headline: 'باکس ۵ تکه آماده‌تقدیم زد اکسسوری',
        caption: 'شامل گردنبند، گوشواره، کلیپس مو، اسکرانچی ساتن و کارت پیام در جعبه روبان‌دار.',
        accentLabel: 'هدیه خاص',
        targetProductId: 'zed-signature-giftbox',
        gradientClass: 'from-[#fff1f8] via-[#fbd6ed] to-[#f5b4dd]',
      },
    ],
  },
];
