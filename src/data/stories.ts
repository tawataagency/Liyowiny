import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'eye'
  | 'sparkles'
  | 'palette'
  | 'feather'
  | 'droplets'
  | 'star'
  | 'shield'
  | 'heart';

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
    id: 'story-honey',
    title: 'لنز عسلی',
    icon: 'eye',
    badge: 'ترند',
    slides: [
      {
        id: 'st-1-1',
        headline: 'هانی گلو — گرمای لطیف چشم عسلی',
        caption: 'بافت آبرنگی عسلی کهربایی در دو قطر ۱۴.۲ و ۱۴.۵ میلی‌متر (مشخصات نمونه).',
        accentLabel: 'لنزهای کره‌ای',
        targetProductId: 'liyowiny-lens-honey-glow',
        gradientClass: 'from-[#1a1114] via-[#4a2632] to-[#1a1114]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب قطر ۱۴.۰ تا ۱۴.۵ میلی‌متر',
        caption: 'برای استایل روزمره قطر ۱۴.۰ یا ۱۴.۲ و برای نمای عروسکی و درشت‌تر، قطر ۱۴.۵ پیشنهاد می‌شود.',
        accentLabel: 'راهنمای انتخاب قطر',
        targetProductId: 'liyowiny-lens-honey-glow',
        gradientClass: 'from-[#1d1218] via-[#5c213d] to-[#170f14]',
      },
    ],
  },
  {
    id: 'story-manga',
    title: 'مژه انیمه‌ای',
    icon: 'feather',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'مژه‌های اسپایکی مانگا با بند نامرئی',
        caption: 'چیدمان خوشه‌ای فوق‌سبک با قد ترکیبی ۹ تا ۱۲ میلی‌متر برای استایل کره‌ای و گلم.',
        accentLabel: 'مژه‌های انیمه‌ای',
        targetProductId: 'liyowiny-lash-anime-manga',
        gradientClass: 'from-[#151118] via-[#3d2144] to-[#151118]',
      },
    ],
  },
  {
    id: 'story-gray',
    title: 'طوسی آبی',
    icon: 'palette',
    slides: [
      {
        id: 'st-3-1',
        headline: 'میست گری — طوسی مه‌آلود یخی',
        caption: 'ترکیب لطیف طوسی و آبی روشن، هماهنگ با آرایش چشم‌های سرد و اسموکی.',
        accentLabel: 'رنگ‌بندی سرد',
        targetProductId: 'liyowiny-lens-mist-gray',
        gradientClass: 'from-[#13141c] via-[#2c3354] to-[#13141c]',
      },
    ],
  },
  {
    id: 'story-care',
    title: 'نگهداری ایمن',
    icon: 'shield',
    badge: 'مهم',
    slides: [
      {
        id: 'st-4-1',
        headline: '۴ اصل ساده برای سلامت چشم هنگام استفاده از لنز',
        caption: 'شستن دست‌ها قبل از لمس لنز، تعویض روزانه محلول جالنزی، دوری از آب لوله‌کشی و درآوردن لنز قبل از خواب.',
        accentLabel: 'مراقبت بهداشتی',
        targetProductId: 'liyowiny-lens-care-kit',
        gradientClass: 'from-[#131018] via-[#412052] to-[#131018]',
      },
    ],
  },
  {
    id: 'story-shimmer',
    title: 'شیمر چشم',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-5-1',
        headline: 'درخشش ظریف زیر چشم به سبک ایگیوسال',
        caption: 'شیمر مرواریدی ریزدانه برای تکمیل استایل لنز کره‌ای و مژه‌های اسپایکی.',
        accentLabel: 'میکاپ کره‌ای',
        targetProductId: 'liyowiny-eye-glitter-aegyo',
        gradientClass: 'from-[#1d1118] via-[#5e2241] to-[#1d1118]',
      },
    ],
  },
  {
    id: 'story-glue',
    title: 'چسب مژه',
    icon: 'droplets',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست چسب و سرم تثبیت‌کننده مژه',
        caption: 'برس باریک دقیق برای چسباندن تمیز و بی‌دردسر مژه‌های خوشه‌ای و انیمه‌ای.',
        accentLabel: 'ابزار نصب مژه',
        targetProductId: 'liyowiny-lash-serum-glue',
        gradientClass: 'from-[#191115] via-[#4c2435] to-[#191115]',
      },
    ],
  },
  {
    id: 'story-fox',
    title: 'مژه فاکسی',
    icon: 'star',
    slides: [
      {
        id: 'st-7-1',
        headline: 'مدل نیمه‌پلک روباهی (Fox Eye)',
        caption: 'قد پلکانی رو به گوشه خارجی چشم برای ایجاد فرم کشیده و جذاب.',
        accentLabel: 'استایل کشیده',
        targetProductId: 'liyowiny-lash-fox-eye',
        gradientClass: 'from-[#141116] via-[#341c2c] to-[#141116]',
      },
    ],
  },
  {
    id: 'story-daily',
    title: 'نچرال روزانه',
    icon: 'heart',
    slides: [
      {
        id: 'st-8-1',
        headline: 'چاکو براون — انتخاب لطیف روزمره',
        caption: 'قطر ۱۴.۰ میلی‌متر در تناژ شکلاتی گرم برای درخشش طبیعی چشم.',
        accentLabel: 'روزانه نچرال',
        targetProductId: 'liyowiny-lens-choco-brown',
        gradientClass: 'from-[#181210] via-[#4a3126] to-[#181210]',
      },
    ],
  },
];
