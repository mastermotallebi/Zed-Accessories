export type CategoryId =
  | 'all'
  | 'necklaces'
  | 'earrings'
  | 'rings-bracelets'
  | 'hair-accessories'
  | 'gifts-sets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام اکسسوری‌ها و زیورآلات منتخب در پیش‌نمایش فروشگاه زد اکسسوری',
  },
  {
    id: 'necklaces',
    title: 'گردنبند و چوکر',
    shortTitle: 'گردنبند',
    description: 'گردنبندهای ظریف، پلاک‌های فانتزی، مرواریدی و مدل‌های چندلایه ترند',
  },
  {
    id: 'earrings',
    title: 'گوشواره',
    shortTitle: 'گوشواره',
    description: 'گوشواره‌های حلقه‌ای، آویز مروارید، مینیمال روزمره و مجلسی',
  },
  {
    id: 'rings-bracelets',
    title: 'انگشتر و دستبند',
    shortTitle: 'انگشتر و دستبند',
    description: 'ست‌های انگشتر پینترستی، دستبندهای چارم و پابندهای ظریف',
  },
  {
    id: 'hair-accessories',
    title: 'اکسسوری مو',
    shortTitle: 'اکسسوری مو',
    description: 'کلیپس‌های رزینی، پاپیون ساتن و اسکرانچی‌های پارچه‌ای لطیف',
  },
  {
    id: 'gifts-sets',
    title: 'باکس هدیه و استایل',
    shortTitle: 'هدیه و استایل',
    description: 'باکس‌های هدیه دخترانه و عینک‌های فانتزی تکمیل‌کننده استایل',
  },
];
