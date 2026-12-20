import type { CategoryId } from './categories';

import heroBeautyImg from '../assets/images/hero_korean_eye_beauty_1797758003434.jpg';
import lensHoneyImg from '../assets/images/product_lens_honey_amber_1797758003868.jpg';
import lensMistGrayImg from '../assets/images/product_lens_mist_gray_1797758003485.jpg';
import animeLashesImg from '../assets/images/product_anime_lashes_manga_1797758007778.jpg';
import lashSerumGlueImg from '../assets/images/product_lash_serum_glue_1797758006931.jpg';
import lensCareKitImg from '../assets/images/product_lens_care_kit_1797758003763.jpg';
import eyeGlitterSvg from '../assets/images/product_eye_glitter_aegyo.svg';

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
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature',
    eyebrow: 'لیو وینی · زیبایی به سبک کره‌ای',
    title: 'لنزهای کره‌ای و مژه‌های انیمه‌ای',
    subtitle: 'مدل‌های خاص و ترند با دسته‌بندی شفاف بر اساس رنگ و قطر — بهترین کیفیت، بهترین قیمت',
    ctaLabel: 'مشاهده لنز هانی گلو',
    targetProductId: 'liyowiny-lens-honey-glow',
    image: heroBeautyImg,
    gradientBg: 'from-[#111013] via-[#261420] to-[#111013]',
  },
  {
    id: 'slide-anime-lashes',
    eyebrow: 'ترند محبوب میکاپ‌آرتیست‌ها',
    title: 'مژه‌های اسپایکی مانگا و فاکسی',
    subtitle: 'بند باریک نامرئی و تارهای فوق‌سبک برای ساختن استایل چشم عروسکی و انیمه‌ای',
    ctaLabel: 'بررسی مژه‌ها',
    targetProductId: 'liyowiny-lash-anime-manga',
    image: animeLashesImg,
    gradientBg: 'from-[#141016] via-[#2e1726] to-[#141016]',
  },
  {
    id: 'slide-lens-care',
    eyebrow: 'راهنمای نگهداری ایمن چشم',
    title: 'زیبایی همراه با مراقبت بهداشتی',
    subtitle: 'کیت‌های مسافرتی آینه‌دار، پنس سرسیلیکونی و نکات ضروری نگهداری ایمن از لنزها',
    ctaLabel: 'مشاهده کیت نگهداری',
    targetCategory: 'lens-care',
    image: lensCareKitImg,
    gradientBg: 'from-[#141018] via-[#2a1933] to-[#141018]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-lenses',
    tag: 'رنگ و قطر متنوع',
    title: 'لنزهای کره‌ای',
    subtitle: 'قطر ۱۴.۰ تا ۱۴.۵ میلی‌متر',
    categoryId: 'korean-lenses',
    image: lensHoneyImg,
    surfaceGradient: 'from-[#1b1216] via-[#3c1f2e] to-[#7c294f]',
  },
  {
    id: 'quad-lashes',
    tag: 'سبک مانگا و فاکسی',
    title: 'مژه‌های انیمه‌ای',
    subtitle: 'سبک، مات و خوشه‌ای',
    categoryId: 'anime-lashes',
    image: animeLashesImg,
    surfaceGradient: 'from-[#16131a] via-[#2d2136] to-[#583372]',
  },
  {
    id: 'quad-glitter',
    tag: 'میکاپ کره‌ای',
    title: 'شیمر و ایگیوسال',
    subtitle: 'درخشش لطیف زیر چشم',
    categoryId: 'eye-makeup',
    image: eyeGlitterSvg,
    surfaceGradient: 'from-[#1c131b] via-[#4a203e] to-[#9b2c63]',
  },
  {
    id: 'quad-care',
    tag: 'بهداشت و ایمنی',
    title: 'کیت و چسب مژه',
    subtitle: 'نگهداری ایمن لنز و مژه',
    categoryId: 'lens-care',
    image: lashSerumGlueImg,
    surfaceGradient: 'from-[#151218] via-[#2f2332] to-[#543a5a]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 's-honey', name: 'Honey Glow', subtitle: 'لنز عسلی کهربایی' },
  { id: 's-mist', name: 'Mist Gray', subtitle: 'طوسی آبی یخی' },
  { id: 's-manga', name: 'Manga Spike', subtitle: 'مژه انیمه‌ای خوشه‌ای' },
  { id: 's-choco', name: 'Choco Daily', subtitle: 'قهوه‌ای نچرال ۱۴.۰' },
  { id: 's-fox', name: 'Fox Wing', subtitle: 'مژه نیمه کشیده' },
  { id: 's-pearl', name: 'Ice Pearl', subtitle: 'آبی مرواریدی ۱۴.۵' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 's-matcha', name: 'Matcha Olive', subtitle: 'سبز زیتونی ملایم' },
  { id: 's-aegyo', name: 'Aegyo-Sal', subtitle: 'شیمر زیر چشم کره‌ای' },
  { id: 's-bond', name: 'Bond & Seal', subtitle: 'چسب و سرم مژه' },
  { id: 's-care', name: 'Safe Care', subtitle: 'مراقبت بهداشتی لنز' },
  { id: 's-dolly', name: 'Dolly 14.5', subtitle: 'استایل چشم درشت' },
  { id: 's-soft', name: 'Daily Soft', subtitle: 'استفاده روزانه راحت' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-lenses',
    title: 'لنزهای رنگی کره‌ای بر اساس رنگ و قطر',
    subtitle: 'عسلی، طوسی آبی، شکلاتی و زیتونی در قطرهای ۱۴.۰ تا ۱۴.۵',
    categoryId: 'korean-lenses',
    image: lensMistGrayImg,
  },
  {
    id: 'spot-lashes',
    title: 'مژه‌های انیمه‌ای و ابزار نصب آسان',
    subtitle: 'از مدل‌های اسپایکی مانگا تا فاکسی نیمه‌پلک و چسب قلمی',
    categoryId: 'anime-lashes',
    image: animeLashesImg,
  },
];
