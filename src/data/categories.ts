export type CategoryId =
  | 'all'
  | 'korean-lenses'
  | 'anime-lashes'
  | 'eye-makeup'
  | 'lash-adhesive'
  | 'lens-care';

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
    description: 'نمایش تمام محصولات نمایشی لیو وینی در حوزه لنزهای کره‌ای، مژه و زیبایی چشم',
  },
  {
    id: 'korean-lenses',
    title: 'لنزهای کره‌ای',
    shortTitle: 'لنز کره‌ای',
    description: 'دسته‌بندی بر اساس رنگ و قطر (۱۴.۰ تا ۱۴.۵ میلی‌متر) در طرح‌های نچرال و دالی',
  },
  {
    id: 'anime-lashes',
    title: 'مژه‌های انیمه‌ای',
    shortTitle: 'مژه انیمه‌ای',
    description: 'مژه‌های سبک مانگا، فاکسی و ریشه‌ای مناسب استایل کره‌ای و گلم',
  },
  {
    id: 'eye-makeup',
    title: 'آرایش و شیمر چشم',
    shortTitle: 'آرایش چشم',
    description: 'هایلایتر و شیمر کره‌ای ایگیوسال برای درخشش طبیعی زیر چشم و پلک',
  },
  {
    id: 'lash-adhesive',
    title: 'چسب و سرم مژه',
    shortTitle: 'چسب مژه',
    description: 'چسب مژه قلمی ضدآب و سرم شفاف تثبیت‌کننده مژه‌های خوشه‌ای و انیمه‌ای',
  },
  {
    id: 'lens-care',
    title: 'مراقبت و جالنزی',
    shortTitle: 'نگهداری لنز',
    description: 'کیت‌های مسافرتی، پنس سرسیلیکونی، اپلیکاتور و ظروف نگهداری بهداشتی لنز',
  },
];
