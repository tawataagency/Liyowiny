export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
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
  latinSlogan: string;
  description: string;
  collaborationNotice: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE_PATH = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'liyowiny',
  persianName: 'لیو وینی',
  latinName: 'LIYOWINY',
  domainTitle: 'لنزهای کره‌ای، مژه انیمه‌ای و زیبایی چشم',
  slogan: 'بهترین کیفیت، بهترین قیمت',
  latinSlogan: 'BEST QUALITY, BEST PRICE',
  description:
    'فروشگاه تخصصی لیو وینی با تمرکز بر انواع لنزهای رنگی کره‌ای، مژه‌های انیمه‌ای ترند و محصولات آرایشی و مراقبت ایمن چشم؛ مناسب استایل روزمره، میکاپ‌آرتیست‌ها و علاقه‌مندان به سبک زیبایی کره‌ای.',
  collaborationNotice:
    'ارتباط و هماهنگی همکاری تنها از طریق ایمیل رسمی انجام می‌شود؛ دایرکت اینستاگرام پاسخ‌گویی ندارد.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، مشخصات و موجودی نمایشی و نمونه هستند.',
  logoUrl: `${BASE_PATH}assets/aistudio/371850901_3650743575248779_857551227222181589_n_920c0561.jpg`,
  palette: {
    primary: '#c8326d',
    primaryHover: '#ad245b',
    primarySoft: 'rgba(200, 50, 109, 0.1)',
    secondary: '#6b3fa0',
    background: '#fdf8fa',
    surface: '#ffffff',
    surfaceAlt: '#f7eef2',
    text: '#141216',
    muted: '#6b6069',
    border: '#eadde4',
    dark: '#111013',
    darkElevated: '#1e1a21',
  },
  searchKeywords: [
    'لنز کره‌ای عسلی',
    'لنز طوسی آبی',
    'مژه انیمه‌ای مانگا',
    'مژه فاکسی',
    'چسب مژه ضدآب',
    'کیت نگهداری لنز',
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
