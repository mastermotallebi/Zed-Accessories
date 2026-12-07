import type { CategoryId } from './categories';

import necklaceButterflyImg from '../assets/images/product_necklace_butterfly_1796639059138.jpg';
import earringsPearlImg from '../assets/images/product_earrings_pearl_1796639058768.jpg';
import ringsSetImg from '../assets/images/product_rings_set_1796639059448.jpg';
import hairclipBowImg from '../assets/images/product_hairclip_bow_1796639059506.jpg';
import braceletCharmImg from '../assets/images/product_bracelet_charm_1796639061577.jpg';

import chokerPearlSvg from '../assets/images/product_choker_pearl.svg';
import scrunchieSatinSvg from '../assets/images/product_scrunchie_satin.svg';
import ankletStarSvg from '../assets/images/product_anklet_star.svg';
import sunglassesCatSvg from '../assets/images/product_sunglasses_cat.svg';
import giftboxZedSvg from '../assets/images/product_giftbox_zed.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'zed-butterfly-necklace',
    title: 'گردنبند ظریف پلاک پروانه نگین‌دار',
    englishModel: 'Crystal Butterfly Pendant Necklace',
    brandName: 'Zed Accessories',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و چوکر',
    image: necklaceButterflyImg,
    gallery: [necklaceButterflyImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرفروش ترند',
    bestSellerRank: 1,
    shortDescription:
      'گردنبند زنجیری ظریف با آویز پروانه مزین به نگین‌های درخشان زیرکونیا، مناسب استایل روزمره و مهمانی.',
    fullDescription:
      'این گردنبند نمونه برای نمایش انتخاب رنگ روکش و طول زنجیر در فروشگاه زد اکسسوری طراحی شده است. طراحی سبک و مینیمال پروانه به‌تنهایی یا در ترکیب لایه‌ای با سایر گردنبندها جلوه‌ای لطیف و مدرن می‌سازد. مشخصات، قیمت و موجودی نمایشی هستند.',
    variants: [
      {
        id: 'bf-gold-40',
        label: 'طلایی · زنجیر ۴۰ سانتی‌متر',
        colorName: 'طلایی شامپاینی',
        colorHex: '#d4af37',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '40cm + 5cm تنظیم',
        price: 485000,
        originalPrice: 560000,
        stock: 14,
        image: necklaceButterflyImg,
      },
      {
        id: 'bf-rosegold-45',
        label: 'رزگلد · زنجیر ۴۵ سانتی‌متر',
        colorName: 'رزگلد ملایم',
        colorHex: '#e0919a',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '45cm + 5cm تنظیم',
        price: 510000,
        originalPrice: 560000,
        stock: 8,
        image: necklaceButterflyImg,
      },
      {
        id: 'bf-silver-40',
        label: 'نقره‌ای · زنجیر ۴۰ سانتی‌متر',
        colorName: 'نقره‌ای براق',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '40cm + 5cm تنظیم',
        price: 465000,
        stock: 0,
        image: necklaceButterflyImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'گردنبند ظریف زنانه و دخترانه (نمونه نمایشی)' },
      { label: 'جنس و روکش', value: 'آلیاژ استیل ضدزنگ با آبکاری براق و نگین زیرکونیا' },
      { label: 'نوع زنجیر و قفل', value: 'زنجیر حلقه‌ریز به همراه قفل طوطی و زنجیر افزایش طول' },
      { label: 'سبک استایل', value: 'مینیمال، فانتزی و مناسب لایه‌بندی روزمره یا مجلسی' },
      { label: 'بسته‌بندی نمونه', value: 'جعبه کوچک هدیه همراه با دستمال تمیزکننده' },
    ],
    faqs: [
      {
        question: 'آیا طول زنجیر این مدل قابل تنظیم است؟',
        answer: 'در این مدل نمونه، ۵ سانتی‌متر زنجیر تنظیم در انتهای قفل قرار دارد تا بتوانید ارتفاع آویز را متناسب با یقه لباس تنظیم کنید.',
      },
      {
        question: 'چگونه درخشش نگین‌ها و آبکاری را حفظ کنیم؟',
        answer: 'پیشنهاد می‌شود پیش از تماس با عطر، کرم و آب کلردار زیورآلات را خارج کرده و پس از استفاده با دستمال نرم خشک کنید.',
      },
    ],
  },
  {
    id: 'zed-pearl-hoops',
    title: 'گوشواره حلقه‌ای آویز مروارید مینیمال',
    englishModel: 'Freshwater Pearl Huggie Hoops',
    brandName: 'Zed Accessories',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره',
    image: earringsPearlImg,
    gallery: [earringsPearlImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'گوشواره حلقه‌ای ظریف با آویز مروارید صیقلی و قفل لولایی راحت، هماهنگ با استایل کژوال و رسمی.',
    fullDescription:
      'گوشواره حلقه‌ای مروارید یکی از آیتم‌های همه‌کاره کمد زیورآلات است. آویز مروارید طبیعی‌ترند روی حلقه کوچک بدون کشیدگی لاله گوش قرار می‌گیرد و برای استفاده روزمره یا مراسم دوستانه گزینه‌ای شیک محسوب می‌شود.',
    variants: [
      {
        id: 'pearl-gold-12',
        label: 'طلایی · قطر حلقه ۱۲ میلی‌متر',
        colorName: 'طلایی گرم',
        colorHex: '#d4af37',
        optionGroupLabel: 'اندازه حلقه',
        optionValue: '12mm Huggie',
        price: 420000,
        originalPrice: 490000,
        stock: 16,
        image: earringsPearlImg,
      },
      {
        id: 'pearl-silver-14',
        label: 'نقره‌ای · قطر حلقه ۱۴ میلی‌متر',
        colorName: 'نقره‌ای یخی',
        colorHex: '#94a3b8',
        optionGroupLabel: 'اندازه حلقه',
        optionValue: '14mm Huggie',
        price: 445000,
        stock: 6,
        image: earringsPearlImg,
      },
    ],
    specs: [
      { label: 'نوع قفل', value: 'حلقه‌ای لولایی کلیکی (بسیار سبک)' },
      { label: 'جلوه و متریال', value: 'مروارید پرورشی باروک صیقلی + حلقه با روکش آبکاری' },
      { label: 'وزن تقریبی جفت', value: 'حدود ۴.۲ گرم (اطلاعات نمونه)' },
      { label: 'مناسبت استفاده', value: 'روزمره، استایل مینیمال و مجلسی ظریف' },
    ],
    faqs: [
      {
        question: 'آیا آویز مروارید از حلقه جدا می‌شود؟',
        answer: 'در طراحی نمونه این مدل، آویز مروارید به‌راحتی از حلقه خارج می‌شود تا بتوانید حلقه را به‌صورت ساده نیز استفاده کنید.',
      },
    ],
  },
  {
    id: 'zed-stack-rings',
    title: 'ست ۵ عددی انگشتر مینیمال قلب و نگین',
    englishModel: '5-Piece Dainty Heart & Twist Ring Set',
    brandName: 'Zed Accessories',
    categoryId: 'rings-bracelets',
    categoryLabel: 'انگشتر و دستبند',
    image: ringsSetImg,
    gallery: [ringsSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ست پنج‌عددی شامل انگشتر قلب ظریف، حلقه پیچی، تک‌نگین و دو بند ساده برای ست‌کردن روی چند بند انگشت.',
    fullDescription:
      'اگر طرفدار چیدمان چندانگشتری پینترستی هستید، این ست ۵ عددی امکان ترکیب متنوع روی انگشتان دست را فراهم می‌کند. ترکیب رنگ‌های نقره‌ای و رزگلد به‌راحتی با ساعت و دستبندهای ظریف هماهنگ می‌شود.',
    variants: [
      {
        id: 'rings-mix-free',
        label: 'ترکیب نقره‌ای و رزگلد · سایز ۱۶ تا ۱۸',
        colorName: 'دو رنگ نقره‌ای و رزگلد',
        colorHex: '#d9909b',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز میانی (۱۶ تا ۱۸)',
        price: 365000,
        originalPrice: 430000,
        stock: 19,
        image: ringsSetImg,
      },
      {
        id: 'rings-gold-small',
        label: 'طلایی یکدست · سایز ۱۵ تا ۱۷',
        colorName: 'طلایی روشن',
        colorHex: '#d4af37',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ظریف (۱۵ تا ۱۷)',
        price: 385000,
        stock: 7,
        image: ringsSetImg,
      },
    ],
    specs: [
      { label: 'تعداد در بسته', value: '۵ حلقه متنوع در یک ست کامل' },
      { label: 'طراحی', value: 'قلب مینیمال، بافت پیچی، تک‌نگین زیرکونیا و حلقه ساده' },
      { label: 'دامنه سایز', value: 'مناسب انگشتان باریک تا متوسط (۱۵ تا ۱۸)' },
      { label: 'سبک', value: 'ترند پینترستی و فانتزی روزمره' },
    ],
    faqs: [
      {
        question: 'آیا این انگشترها قابل استفاده به‌صورت تکی هستند؟',
        answer: 'بله، هر ۵ حلقه مستقل هستند و می‌توانید آن‌ها را تکی، دوتایی یا در کنار هم استفاده کنید.',
      },
    ],
  },
  {
    id: 'zed-claw-bow-set',
    title: 'ست کلیپس رزینی مرمری و گیره پاپیون ساتن',
    englishModel: 'Pastel Marble Claw Clip & Satin Bow',
    brandName: 'Zed Accessories',
    categoryId: 'hair-accessories',
    categoryLabel: 'اکسسوری مو',
    image: hairclipBowImg,
    gallery: [hairclipBowImg, scrunchieSatinSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کلیپس رزینی طرح سنگ مرمری صورتی پاستلی همراه با گیره موی پاپیون ساتن برای جمع‌کردن سریع و شیک مو.',
    fullDescription:
      'این ست دوعددی برای استایل‌های دخترانه و روزمره طراحی شده است. کلیپس استات با فنر مقاوم بدون کشیدن تارهای مو، حجم موهای متوسط و پر را به‌خوبی نگه می‌دارد و پاپیون ساتن جلوه‌ای رمانتیک به بافت و دم‌اسبی می‌دهد.',
    variants: [
      {
        id: 'clip-pink-cream',
        label: 'صورتی مرمری + پاپیون نباتی',
        colorName: 'صورتی پاستلی و کرم',
        colorHex: '#eb9ec5',
        optionGroupLabel: 'سایز کلیپس',
        optionValue: 'بزرگ ۱۰.۵ سانتی‌متر',
        price: 295000,
        originalPrice: 350000,
        stock: 22,
        image: hairclipBowImg,
      },
      {
        id: 'clip-plum-rose',
        label: 'زرشکی آلبالویی + پاپیون رز',
        colorName: 'بنفش آلبالویی',
        colorHex: '#8d3664',
        optionGroupLabel: 'سایز کلیپس',
        optionValue: 'متوسط ۸.۵ سانتی‌متر',
        price: 275000,
        stock: 9,
        image: hairclipBowImg,
      },
    ],
    specs: [
      { label: 'متریال کلیپس', value: 'رزین استات صیقلی با فنر فلزی طلایی مقاوم' },
      { label: 'متریال پاپیون', value: 'روبان ساتن نرم با گیره تمساحی فلزی' },
      { label: 'مناسب حجم مو', value: 'موهای کم‌حجم تا پرحجم (سایز انتخابی)' },
    ],
    faqs: [
      {
        question: 'آیا گیره پاپیون به مو آسیب می‌زند؟',
        answer: 'لبه‌های گیره صاف و روکش‌شده طراحی شده‌اند تا هنگام باز و بسته کردن، تار مو را نکشند.',
      },
    ],
  },
  {
    id: 'zed-clover-bracelet',
    title: 'دستبند زنجیری چارم شبدر و مروارید',
    englishModel: 'Clover & Pearl Dainty Charm Bracelet',
    brandName: 'Zed Accessories',
    categoryId: 'rings-bracelets',
    categoryLabel: 'انگشتر و دستبند',
    image: braceletCharmImg,
    gallery: [braceletCharmImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'دستبند ظریف با پلاک‌های شبدر چهاربرگ و آویزهای مروارید مینیاتوری در رنگ‌های طلایی و دو رنگ.',
    fullDescription:
      'دستبند چارم شبدر یکی از محبوب‌ترین انتخاب‌ها برای هدیه و تکمیل استایل مچ دست در کنار ساعت است. زنجیر تنظیم انتهایی امکان بستن راحت روی مچ‌های ظریف تا متوسط را فراهم می‌کند.',
    variants: [
      {
        id: 'br-duo-17',
        label: 'دو رنگ طلایی و نقره‌ای · ۱۶ تا ۲۰ سانتی‌متر',
        colorName: 'دو رنگ',
        colorHex: '#d4af37',
        optionGroupLabel: 'سایز مچ',
        optionValue: '16cm + 4cm زنجیر تنظیم',
        price: 390000,
        originalPrice: 450000,
        stock: 15,
        image: braceletCharmImg,
      },
      {
        id: 'br-silver-17',
        label: 'نقره‌ای کامل · ۱۶ تا ۲۰ سانتی‌متر',
        colorName: 'نقره‌ای',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'سایز مچ',
        optionValue: '16cm + 4cm زنجیر تنظیم',
        price: 370000,
        stock: 10,
        image: braceletCharmImg,
      },
    ],
    specs: [
      { label: 'جنس پلاک و زنجیر', value: 'آلیاژ استیل ظریف با مروارید مصنوعی براق' },
      { label: 'طول کل', value: '۱۶ سانتی‌متر + ۴ سانتی‌متر زنجیر رگلاژ' },
      { label: 'نوع قفل', value: 'قفل فنری ظریف' },
    ],
    faqs: [
      {
        question: 'آیا برای مچ‌های خیلی ظریف هم اندازه می‌شود؟',
        answer: 'بله، قفل دستبند می‌تواند در هر یک از حلقه‌های انتهایی متصل شود و اندازه مچ‌های ظریف را پوشش می‌دهد.',
      },
    ],
  },
  {
    id: 'zed-pearl-choker',
    title: 'چوکر دو ردیفه مروارید و پلاک قطره‌ای',
    englishModel: 'Layered Pearl Drop Choker',
    brandName: 'Zed Accessories',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و چوکر',
    image: chokerPearlSvg,
    gallery: [chokerPearlSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'چوکر دولایه با ردیف مرواریدهای ظریف و زنجیر آویز قطره برای استایل‌های مجلسی و پیراهن‌های یقه باز.',
    fullDescription:
      'این چوکر دولایه ظاهر دو گردنبند هماهنگ را در یک قفل مشترک ارائه می‌دهد تا بدون گره‌خوردن زنجیرها، استایلی مرتب و چشمگیر روی گردن داشته باشید.',
    variants: [
      {
        id: 'choker-pearl-gold',
        label: 'مروارید صدفی + زنجیر طلایی',
        colorName: 'طلایی و صدفی',
        colorHex: '#e2c15a',
        optionGroupLabel: 'اندازه یقه',
        optionValue: '36cm + 6cm تنظیم',
        price: 540000,
        originalPrice: 620000,
        stock: 11,
        image: chokerPearlSvg,
      },
      {
        id: 'choker-pearl-rose',
        label: 'مروارید صورتی + زنجیر رزگلد',
        colorName: 'رزگلد و صدفی',
        colorHex: '#e598aa',
        optionGroupLabel: 'اندازه یقه',
        optionValue: '36cm + 6cm تنظیم',
        price: 560000,
        stock: 5,
        image: chokerPearlSvg,
      },
    ],
    specs: [
      { label: 'ساختار', value: 'دولایه متصل به قفل مشترک' },
      { label: 'جلوه', value: 'مرواریدهای هم‌اندازه ۵ میلی‌متری + آویز قطره' },
      { label: 'مناسبت', value: 'استایل مجلسی، عقدی و مهمانی‌های شبانه' },
    ],
    faqs: [
      {
        question: 'آیا لایه‌های چوکر از هم جدا می‌شوند؟',
        answer: 'خیر، هر دو ردیف به یک قفل مشترک متصل هستند تا فاصله لایه‌ها ثابت بماند.',
      },
    ],
  },
  {
    id: 'zed-satin-scrunchie',
    title: 'اسکرانچی ساتن ابریشمی دنباله‌دار فانتزی',
    englishModel: 'Silk Satin Tail Scrunchie',
    brandName: 'Zed Accessories',
    categoryId: 'hair-accessories',
    categoryLabel: 'اکسسوری مو',
    image: scrunchieSatinSvg,
    gallery: [scrunchieSatinSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'کش موی اسکرانچی از پارچه ساتن براق و نرم با دنباله پاپیونی که از شکستن و موخوره مو جلوگیری می‌کند.',
    fullDescription:
      'اسکرانچی ساتن زد اکسسوری با بافت لطیف و بدون درز تیز، انتخابی ایده‌آل برای بستن مو در خانه، دانشگاه و مهمانی است. دنباله پاپیونی آن جلوه‌ای فانتزی به دم‌اسبی و بافت مو می‌دهد.',
    variants: [
      {
        id: 'scr-sakura',
        label: 'صورتی ساکورایی',
        colorName: 'صورتی ساکورایی',
        colorHex: '#f5a6d4',
        optionGroupLabel: 'مدل بافت',
        optionValue: 'استاندارد دنباله‌دار',
        price: 145000,
        originalPrice: 180000,
        stock: 28,
        image: scrunchieSatinSvg,
      },
      {
        id: 'scr-plum',
        label: 'بادمجانی تیره',
        colorName: 'بنفش تیره',
        colorHex: '#592347',
        optionGroupLabel: 'مدل بافت',
        optionValue: 'استاندارد دنباله‌دار',
        price: 145000,
        stock: 14,
        image: scrunchieSatinSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ساتن ابریشمی براق با لطافت بالا' },
      { label: 'ویژگی محافظتی', value: 'کاهش اصطکاک و جلوگیری از گره‌خوردن مو' },
      { label: 'قابلیت شست‌وشو', value: 'شست‌وشوی دستی با آب سرد' },
    ],
    faqs: [
      {
        question: 'آیا دنباله اسکرانچی قابل گره‌زدن است؟',
        answer: 'بله، دنباله جداشونده است و می‌توانید آن را باز کرده یا به‌صورت پاپیون گره بزنید.',
      },
    ],
  },
  {
    id: 'zed-star-anklet',
    title: 'پابند زنجیری دو لایه ستاره و مروارید',
    englishModel: 'Star & Pearl Layered Anklet',
    brandName: 'Zed Accessories',
    categoryId: 'rings-bracelets',
    categoryLabel: 'انگشتر و دستبند',
    image: ankletStarSvg,
    gallery: [ankletStarSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'پابند ظریف دولایه با آویز ستاره طلایی و دانه‌های مروارید ریز، مناسب استایل تابستانی و کفش‌های مینیمال.',
    fullDescription:
      'پابند ستاره و مروارید جلوه‌ای دخترانه و ظریف به استایل روزمره و سفر می‌بخشد و با زنجیر تنظیم انتهایی به‌راحتی روی مچ پا قرار می‌گیرد.',
    variants: [
      {
        id: 'ank-gold-std',
        label: 'طلایی · طول ۲۲ تا ۲۶ سانتی‌متر',
        colorName: 'طلایی روشن',
        colorHex: '#d4af37',
        optionGroupLabel: 'سایز مچ پا',
        optionValue: '22cm + 4cm تنظیم',
        price: 260000,
        stock: 12,
        image: ankletStarSvg,
      },
    ],
    specs: [
      { label: 'طول پابند', value: '۲۲ سانتی‌متر + ۴ سانتی‌متر زنجیر تنظیم' },
      { label: 'آویزها', value: 'پلاک ستاره ظریف و دو عدد مروارید ریز' },
      { label: 'جنس', value: 'زنجیر فلزی ظریف با روکش براق' },
    ],
    faqs: [],
  },
  {
    id: 'zed-cateye-sunglasses',
    title: 'عینک آفتابی فانتزی فریم کات‌آی مدل زد',
    englishModel: 'Zed Trendy Cat-Eye Shades',
    brandName: 'Zed Accessories',
    categoryId: 'gifts-sets',
    categoryLabel: 'باکس هدیه و استایل',
    image: sunglassesCatSvg,
    gallery: [sunglassesCatSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'عینک آفتابی کات‌آی باریک با فریم مشکی براق، جزئیات طلایی روی دسته و فیلتر UV400 برای استایل خیابانی.',
    fullDescription:
      'فریم کات‌آی باریک یکی از ترندهای محبوب اکسسوری زنانه است که در کنار گوشواره‌های حلقه‌ای یا کلیپس‌های استات استایلی کامل و امروزی می‌سازد.',
    variants: [
      {
        id: 'sun-black-plum',
        label: 'مشکی براق · لنز دودی بنفش',
        colorName: 'مشکی و دودی بنفش',
        colorHex: '#231625',
        optionGroupLabel: 'فریم و لنز',
        optionValue: 'UV400 · دسته استاندارد',
        price: 690000,
        originalPrice: 790000,
        stock: 9,
        image: sunglassesCatSvg,
      },
      {
        id: 'sun-rose-tortoise',
        label: 'صورتی لاکی · لنز قهوه‌ای روشن',
        colorName: 'صورتی گلس',
        colorHex: '#d875b3',
        optionGroupLabel: 'فریم و لنز',
        optionValue: 'UV400 · دسته استاندارد',
        price: 720000,
        stock: 4,
        image: sunglassesCatSvg,
      },
    ],
    specs: [
      { label: 'فیلتر نوری', value: 'محافظت UV400 (مشخصات نمونه)' },
      { label: 'فرم فریم', value: 'کات‌آی باریک (مناسب فرم صورت بیضی، قلبی و گرد)' },
      { label: 'جنس فریم', value: 'پلی‌کربنات سبک با لولاهای فلزی' },
    ],
    faqs: [
      {
        question: 'آیا همراه عینک کاور نگهداری ارائه می‌شود؟',
        answer: 'در بسته نمونه یک کیف پارچه‌ای سبک و دستمال میکروفایبر برای جلوگیری از خط‌افتادن لنز قرار دارد.',
      },
    ],
  },
  {
    id: 'zed-signature-giftbox',
    title: 'باکس هدیه اختصاصی زد اکسسوری (پک ۵ تکه)',
    englishModel: 'Zed Signature 5-Piece Gift Box',
    brandName: 'Zed Accessories',
    categoryId: 'gifts-sets',
    categoryLabel: 'باکس هدیه و استایل',
    image: giftboxZedSvg,
    gallery: [giftboxZedSvg, necklaceButterflyImg, hairclipBowImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد هدیه',
    shortDescription:
      'پک هدیه آماده‌تقدیم شامل گردنبند پروانه، گوشواره مروارید، کلیپس مرمری، اسکرانچی ساتن و کارت پیام با روبان صورتی.',
    fullDescription:
      'اگر به دنبال یک هدیه زیبا، آماده و متفاوت برای تولد، سالگرد یا سورپرایز دوستانه هستید، باکس هدیه زد اکسسوری پنج محصول هماهنگ را در جعبه‌ای مشکی-صورتی با روبان ساتن در اختیارتان می‌گذارد.',
    variants: [
      {
        id: 'box-pink-gold',
        label: 'پک صورتی و طلایی (۵ محصول کامل)',
        colorName: 'صورتی و طلایی',
        colorHex: '#c82b7f',
        optionGroupLabel: 'تم رنگی پک',
        optionValue: 'طلایی + پاستلی صورتی',
        price: 1290000,
        originalPrice: 1520000,
        stock: 7,
        image: giftboxZedSvg,
      },
      {
        id: 'box-silver-plum',
        label: 'پک نقره‌ای و بنفش آلبالویی',
        colorName: 'نقره‌ای و آلبالویی',
        colorHex: '#7d2a5f',
        optionGroupLabel: 'تم رنگی پک',
        optionValue: 'نقره‌ای + آلبالویی',
        price: 1290000,
        stock: 5,
        image: giftboxZedSvg,
      },
    ],
    specs: [
      { label: 'محتویات پک', value: 'گردنبند + گوشواره + کلیپس مو + اسکرانچی + کارت پیام' },
      { label: 'بسته‌بندی', value: 'جعبه هاردباکس مشکی-صورتی همراه با روبان ساتن' },
      { label: 'مخاطب هدیه', value: 'مناسب بانوان و دختران نوجوان و جوان' },
    ],
    faqs: [
      {
        question: 'آیا امکان انتخاب تم رنگی زیورآلات داخل باکس وجود دارد؟',
        answer: 'بله، در این صفحه می‌توانید بین تم «طلایی و صورتی پاستلی» یا «نقره‌ای و آلبالویی» انتخاب کنید.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
