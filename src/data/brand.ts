export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  onPrimary: string;
  primaryText: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const baseUrl = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'zed_accessories',
  persianName: 'زد اکسسوری',
  latinName: 'Zed Accessories',
  domainTitle: 'فروشگاه اکسسوری و زیورآلات زنانه و دخترانه',
  slogan: 'درخشش جزئیات، به سبک خاص تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی زد اکسسوری (Zed Accessories)؛ ارائه‌دهنده انواع زیورآلات و اکسسوری‌های زنانه و دخترانه فانتزی، مینیمال و ترند برای تکمیل استایل روزمره، مجلسی و هدیه‌های ماندگار.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و شرایط سفارش نمونه هستند.',
  logoUrl: `${baseUrl}assets/aistudio/468557394_1223062582324170_3506573837000928662_n_ef7c4df2.jpg`,
  palette: {
    primary: '#f486ce',
    primaryHover: '#ea6bbf',
    primarySoft: 'rgba(244, 134, 206, 0.22)',
    onPrimary: '#110b12',
    primaryText: '#b82983',
    secondary: '#7b245c',
    background: '#fff9fc',
    surface: '#ffffff',
    surfaceAlt: '#fdebf6',
    text: '#110b12',
    muted: '#664f5f',
    border: '#f4cfe6',
    dark: '#110b12',
    darkElevated: '#1f1521',
  },
  searchKeywords: [
    'گردنبند پروانه',
    'گوشواره مرواریدی',
    'ست انگشتر مینیمال',
    'کلیپس مو فانتزی',
    'دستبند چارم',
    'باکس هدیه اکسسوری',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-on-primary', palette.onPrimary);
  root.style.setProperty('--brand-primary-text', palette.primaryText);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
