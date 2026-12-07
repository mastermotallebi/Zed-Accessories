import type { CategoryId } from './categories';

import heroZedJewelryImg from '../assets/images/hero_zed_jewelry_1796639058059.jpg';
import necklaceButterflyImg from '../assets/images/product_necklace_butterfly_1796639059138.jpg';
import earringsPearlImg from '../assets/images/product_earrings_pearl_1796639058768.jpg';
import ringsSetImg from '../assets/images/product_rings_set_1796639059448.jpg';
import hairclipBowImg from '../assets/images/product_hairclip_bow_1796639059506.jpg';
import braceletCharmImg from '../assets/images/product_bracelet_charm_1796639061577.jpg';
import giftboxZedSvg from '../assets/images/product_giftbox_zed.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
  tone: 'pink' | 'dark';
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-zed-collection',
    eyebrow: 'کالکشن جدید زد اکسسوری',
    title: 'زیورآلات مینیمال و فانتزی برای هر استایل',
    subtitle: 'از گردنبندهای پروانه و مروارید تا کلیپس‌های ترند — درخشش جزئیات، به سبک خاص تو',
    ctaLabel: 'مشاهده گردنبند پروانه',
    targetProductId: 'zed-butterfly-necklace',
    image: heroZedJewelryImg,
    gradientBg: 'from-[#fff2f9] via-[#fde1f1] to-[#f9bfe3]',
  },
  {
    id: 'slide-zed-pearl',
    eyebrow: 'ظرافت روزمره و مجلسی',
    title: 'گوشواره‌ها و ست‌های انگشتر پینترستی',
    subtitle: 'ترکیب مروارید صیقلی، نگین‌های زیرکونیا و رنگ‌های رزگلد برای تکمیل استایل‌های شیک',
    ctaLabel: 'مشاهده گوشواره مروارید',
    targetProductId: 'zed-pearl-hoops',
    image: earringsPearlImg,
    gradientBg: 'from-[#fff4fa] via-[#fce4f2] to-[#f8c6e5]',
  },
  {
    id: 'slide-zed-hair',
    eyebrow: 'ترندهای اکسسوری مو و هدیه',
    title: 'کلیپس‌های مرمری و باکس‌های هدیه زد',
    subtitle: 'انتخابی متفاوت برای تکمیل استایل دخترانه یا تقدیم یک هدیه خاص و آماده',
    ctaLabel: 'مشاهده باکس هدیه',
    targetProductId: 'zed-signature-giftbox',
    image: hairclipBowImg,
    gradientBg: 'from-[#fff2f9] via-[#fedeef] to-[#f7b9df]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-necklaces',
    tag: 'ظرافت گردن',
    title: 'گردنبند و چوکر',
    subtitle: 'مدل‌های پروانه و مروارید',
    categoryId: 'necklaces',
    image: necklaceButterflyImg,
    surfaceGradient: 'from-[#ffe9f5] via-[#fcd3ec] to-[#f8b8e0]',
    tone: 'pink',
  },
  {
    id: 'quad-earrings',
    tag: 'استایل مجلسی و کژوال',
    title: 'گوشواره‌های ترند',
    subtitle: 'حلقه‌ای و آویز مرواریدی',
    categoryId: 'earrings',
    image: earringsPearlImg,
    surfaceGradient: 'from-[#fff6fb] via-[#fde8f5] to-[#fad2eb]',
    tone: 'pink',
  },
  {
    id: 'quad-rings',
    tag: 'تکمیل‌کننده دست',
    title: 'ست انگشتر و دستبند',
    subtitle: 'چارم شبدر و حلقه‌های ظریف',
    categoryId: 'rings-bracelets',
    image: ringsSetImg,
    surfaceGradient: 'from-[#ffe9f5] via-[#fcd3ec] to-[#f8b8e0]',
    tone: 'pink',
  },
  {
    id: 'quad-hair',
    tag: 'فانتزی و روزمره',
    title: 'کلیپس، پاپیون و اسکرانچی',
    subtitle: 'رنگ‌های پاستلی و ساتن لطیف',
    categoryId: 'hair-accessories',
    image: hairclipBowImg,
    surfaceGradient: 'from-[#fff6fb] via-[#fde8f5] to-[#fad2eb]',
    tone: 'pink',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-minimal', name: 'Minimal Chic', subtitle: 'زیورآلات ظریف روزمره' },
  { id: 'c-pearl', name: 'Pearl Touch', subtitle: 'مرواریدهای صیقلی و کلاسیک' },
  { id: 'c-butterfly', name: 'Butterfly Vibe', subtitle: 'طرح‌های پروانه و نگین‌دار' },
  { id: 'c-rosegold', name: 'Rose & Blush', subtitle: 'تم‌های رزگلد و صورتی پاستلی' },
  { id: 'c-satin', name: 'Satin Bow', subtitle: 'پاپیون و اسکرانچی ابریشمی' },
  { id: 'c-stack', name: 'Stackable Sets', subtitle: 'ست‌های چندتایی انگشتر' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-gift', name: 'Signature Gift', subtitle: 'باکس‌های هدیه آماده تقدیم' },
  { id: 'c-pastel', name: 'Pastel Marble', subtitle: 'کلیپس‌های رزینی ترند' },
  { id: 'c-evening', name: 'Evening Spark', subtitle: 'درخشش استایل‌های مجلسی' },
  { id: 'c-charm', name: 'Lucky Charm', subtitle: 'دستبندهای آویزدار فانتزی' },
  { id: 'c-cateye', name: 'Urban Shades', subtitle: 'عینک‌های کات‌آی مدرن' },
  { id: 'c-layered', name: 'Layered Gold', subtitle: 'گردنبندهای چندردیفه شیک' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-bracelets',
    title: 'دستبندهای چارم و ست انگشتر',
    subtitle: 'ترکیب‌های ظریف برای مچ و انگشتان دست',
    categoryId: 'rings-bracelets',
    image: braceletCharmImg,
  },
  {
    id: 'spot-gifts',
    title: 'باکس‌های هدیه و پک‌های فانتزی',
    subtitle: 'گزینه‌های آماده و متفاوت برای خوشحال‌کردن عزیزانتان',
    categoryId: 'gifts-sets',
    image: giftboxZedSvg,
  },
];
