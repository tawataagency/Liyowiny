import type { CategoryId } from './categories';

import lensHoneyImg from '../assets/images/product_lens_honey_amber_1797758003868.jpg';
import lensMistGrayImg from '../assets/images/product_lens_mist_gray_1797758003485.jpg';
import animeLashesImg from '../assets/images/product_anime_lashes_manga_1797758007778.jpg';
import lashSerumGlueImg from '../assets/images/product_lash_serum_glue_1797758006931.jpg';
import lensCareKitImg from '../assets/images/product_lens_care_kit_1797758003763.jpg';
import lensChocoSvg from '../assets/images/product_lens_choco_brown.svg';
import lensIceBlueSvg from '../assets/images/product_lens_ice_blue.svg';
import lensOliveSvg from '../assets/images/product_lens_olive_green.svg';
import lashFoxSvg from '../assets/images/product_lash_fox_eye.svg';
import eyeGlitterSvg from '../assets/images/product_eye_glitter_aegyo.svg';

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
  colorFamily: string;
  diameterLabel?: string;
  styleTag?: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  careNote?: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'liyowiny-lens-honey-glow',
    title: 'لنز رنگی کره‌ای مدل هانی گلو عسلی کهربایی (نمونه)',
    englishModel: 'Honey Glow Hazel · DIA 14.2mm',
    brandName: 'LIYOWINY',
    categoryId: 'korean-lenses',
    categoryLabel: 'لنزهای کره‌ای',
    colorFamily: 'عسلی و قهوه‌ای',
    diameterLabel: 'DIA 14.2mm',
    image: lensHoneyImg,
    gallery: [lensHoneyImg, lensCareKitImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 1,
    shortDescription:
      'لنز نرم با بافت آبرنگی عسلی کهربایی و حاشیه ظریف؛ طراحی نمایشی مناسب استایل روزمره و میکاپ کره‌ای.',
    fullDescription:
      'این محصول یک نمونه نمایشی برای معرفی لنزهای رنگی کره‌ای در فروشگاه لیو وینی است. الگوی نقطه‌ریزی لطیف آن روی چشم‌های تیره جلوه‌ای گرم و شفاف ایجاد می‌کند و در صفحه‌ محصول می‌توانید قطر و نمره نمونه را قبل از افزودن به سبد بررسی کنید.',
    careNote:
      'پیش از لمس لنز، دست‌ها را با آب و صابون بدون عطر بشویید. هرگز از آب لوله‌کشی برای شست‌وشوی لنز استفاده نکنید و محلول داخل جالنزی را هر روز تازه کنید.',
    variants: [
      {
        id: 'honey-142-00',
        label: 'عسلی روشن · DIA 14.2mm (بدون نمره)',
        colorName: 'عسلی روشن',
        colorHex: '#c6914f',
        optionGroupLabel: 'قطر و نوع استفاده',
        optionValue: 'DIA 14.2mm · 0.00 (فصلی)',
        price: 580000,
        originalPrice: 690000,
        stock: 14,
        image: lensHoneyImg,
      },
      {
        id: 'honey-145-00',
        label: 'کهربایی دوردار · DIA 14.5mm (بدون نمره)',
        colorName: 'کهربایی دوردار',
        colorHex: '#9a6532',
        optionGroupLabel: 'قطر و نوع استفاده',
        optionValue: 'DIA 14.5mm · 0.00 (فصلی)',
        price: 620000,
        originalPrice: 720000,
        stock: 8,
        image: lensHoneyImg,
      },
      {
        id: 'honey-140-soft',
        label: 'عسلی نچرال · DIA 14.0mm (ماهانه)',
        colorName: 'عسلی نچرال',
        colorHex: '#b47d3e',
        optionGroupLabel: 'قطر و نوع استفاده',
        optionValue: 'DIA 14.0mm · ماهانه (نمونه)',
        price: 540000,
        stock: 0,
        image: lensHoneyImg,
      },
    ],
    specs: [
      { label: 'قطر لنز (DIA)', value: '۱۴.۰ / ۱۴.۲ / ۱۴.۵ میلی‌متر (بسته به انتخاب)' },
      { label: 'انحنای پایه (BC)', value: '۸.۶ میلی‌متر (مشخصات نمونه)' },
      { label: 'محتوای آب (نمونه)', value: '۴۲٪ هیدروژل نرم' },
      { label: 'خانواده رنگ', value: 'عسلی، کهربایی گرم' },
      { label: 'اقلام همراه نمونه', value: 'دو عدد ویال شیشه‌ای + جالنزی ساده' },
    ],
    faqs: [
      {
        question: 'قطر ۱۴.۲ میلی‌متر چه تفاوتی با ۱۴.۵ دارد؟',
        answer:
          'قطر ۱۴.۲ جلوه‌ای متعادل و روزمره ایجاد می‌کند؛ در حالی که قطر ۱۴.۵ برای استایل دالی و درشت‌تر نشان‌دادن چشم مناسب‌تر است.',
      },
      {
        question: 'آیا مشخصات و موجودی ثبت‌شده واقعی هستند؟',
        answer:
          'خیر، این صفحه جهت پیش‌نمایش طراحی لیو وینی ساخته شده است و اطلاعات فنی، قیمت و موجودی نمونه هستند.',
      },
    ],
  },
  {
    id: 'liyowiny-lens-mist-gray',
    title: 'لنز رنگی کره‌ای مدل میست گری طوسی آبی (نمونه)',
    englishModel: 'Mist Gray Blue · DIA 14.2mm',
    brandName: 'LIYOWINY',
    categoryId: 'korean-lenses',
    categoryLabel: 'لنزهای کره‌ای',
    colorFamily: 'طوسی و آبی',
    diameterLabel: 'DIA 14.2mm',
    image: lensMistGrayImg,
    gallery: [lensMistGrayImg, lensCareKitImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند کره‌ای',
    bestSellerRank: 2,
    shortDescription:
      'طیف طوسی مه‌آلود با ته‌رنگ یخی آبی؛ مناسب آرایش‌های سرد، اسموکی و استایل فانتزی کره‌ای.',
    fullDescription:
      'مدل نمایشی میست گری با ترکیب رنگ خاکستری مرواریدی و آبی بسیار ملایم، بدون ایجاد ظاهر مصنوعی، عمق شیشه‌ای و لطیفی به نگاه می‌بخشد. اطلاعات و رنگ‌بندی این کالا برای تست انتخاب تنوع درج شده‌اند.',
    careNote:
      'مدت‌زمان استفاده روزانه پیشنهادی از لنزهای رنگی را با متخصص بینایی هماهنگ کنید و پیش از خواب حتماً لنز را خارج کرده و در محلول تازه نگهداری نمایید.',
    variants: [
      {
        id: 'mist-gray-142',
        label: 'طوسی مه‌آلود · DIA 14.2mm',
        colorName: 'طوسی مه‌آلود',
        colorHex: '#8fa0b2',
        optionGroupLabel: 'قطر و انحنا',
        optionValue: 'DIA 14.2mm · BC 8.6',
        price: 610000,
        originalPrice: 710000,
        stock: 12,
        image: lensMistGrayImg,
      },
      {
        id: 'mist-lavender-145',
        label: 'طوسی یاسی · DIA 14.5mm',
        colorName: 'طوسی یاسی',
        colorHex: '#9d97b8',
        optionGroupLabel: 'قطر و انحنا',
        optionValue: 'DIA 14.5mm · BC 8.6',
        price: 640000,
        stock: 7,
        image: lensMistGrayImg,
      },
    ],
    specs: [
      { label: 'قطر لنز (DIA)', value: '۱۴.۲ / ۱۴.۵ میلی‌متر' },
      { label: 'ته‌رنگ اصلی', value: 'طوسی آبی یخی با رینگ محو' },
      { label: 'محتوای آب (نمونه)', value: '۴۵٪ بافت نرم' },
      { label: 'مناسب برای', value: 'آرایش روزمره سرد، عکاسی و استایل کره‌ای' },
    ],
    faqs: [
      {
        question: 'آیا هنگام آرایش چشم باید اول لنز بگذاریم یا بعد از میکاپ؟',
        answer:
          'همیشه پیش از استفاده از سایه، خط چشم و ریمل، لنز را با دست‌های تمیز در چشم قرار دهید و پیش از پاک‌کردن آرایش، آن را خارج کنید.',
      },
    ],
  },
  {
    id: 'liyowiny-lash-anime-manga',
    title: 'مژه انیمه‌ای مدل مانگا اسپایکی خوشه‌ای (نمونه)',
    englishModel: 'Anime Manga Spike Lashes · Box',
    brandName: 'LIYOWINY',
    categoryId: 'anime-lashes',
    categoryLabel: 'مژه‌های انیمه‌ای',
    colorFamily: 'مشکی مخملی',
    styleTag: 'مدل مانگا / انیمه‌ای',
    image: animeLashesImg,
    gallery: [animeLashesImg, lashSerumGlueImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 3,
    shortDescription:
      'جعبه مژه‌های تکی و خوشه‌ای سبک با نوک تیز انیمه‌ای (Wispy Spike) و بند بسیار ظریف نامرئی.',
    fullDescription:
      'این پک نمایشی مژه انیمه‌ای شامل دسته‌های منظم با قد ترکیبی برای خلق افکت چشم عروسکی و کاراکترهای مانگا است. مناسب استفاده شخصی و کیف میکاپ‌آرتیست‌ها.',
    variants: [
      {
        id: 'manga-mix-c',
        label: 'فر C · قد ترکیبی ۹ تا ۱۲ میلی‌متر',
        colorName: 'مشکی طبیعی',
        colorHex: '#18181b',
        optionGroupLabel: 'فر و قد مژه',
        optionValue: 'C Curl · 9-12mm Mix',
        price: 295000,
        originalPrice: 360000,
        stock: 20,
        image: animeLashesImg,
      },
      {
        id: 'manga-mix-d',
        label: 'فر D · قد ترکیبی ۱۰ تا ۱۳ میلی‌متر',
        colorName: 'مشکی پرکلاغی',
        colorHex: '#0a0a0c',
        optionGroupLabel: 'فر و قد مژه',
        optionValue: 'D Curl · 10-13mm Mix',
        price: 320000,
        stock: 11,
        image: animeLashesImg,
      },
    ],
    specs: [
      { label: 'مدل مژه', value: 'انیمه‌ای مانگا (Spike Cluster)' },
      { label: 'نوع فر', value: 'C Curl و D Curl' },
      { label: 'ضخامت تار (نمونه)', value: '۰.۰۷ میلی‌متر فوق‌سبک' },
      { label: 'جنس الیاف (نمونه)', value: 'ابریشم مصنوعی مات بدون درخشش پلاستیکی' },
      { label: 'قابلیت استفاده مجدد', value: 'در صورت تمیزکردن ملایم چسب از بند مژه' },
    ],
    faqs: [
      {
        question: 'چطور مژه‌های انیمه‌ای را پس از استفاده تمیز کنیم؟',
        answer:
          'باقی‌مانده چسب را به‌آرامی با پنس و میسلارواتر بدون روغن از روی بند جدا کنید و مژه را روی پایه شفاف داخل جعبه قرار دهید.',
      },
    ],
  },
  {
    id: 'liyowiny-lash-serum-glue',
    title: 'ست چسب مژه قلمی و سرم تثبیت‌کننده شفاف (نمونه)',
    englishModel: 'Bond & Seal Lash Kit · Matte Pink',
    brandName: 'LIYOWINY',
    categoryId: 'lash-adhesive',
    categoryLabel: 'چسب و سرم مژه',
    colorFamily: 'شفاف / صورتی مات',
    image: lashSerumGlueImg,
    gallery: [lashSerumGlueImg, animeLashesImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'چسب مژه سبک با خشک‌شدن سریع و سرم سیلر شفاف برای ماندگاری منظم مژه‌های انیمه‌ای و خوشه‌ای.',
    fullDescription:
      'ست دو عددی نمونه شامل یک تیوب چسب مژه قلمی صورتی مات و یک براش تثبیت‌کننده شفاف است تا نصب مژه‌های تکی و خوشه‌ای بدون ایجاد سفیدک یا سنگینی روی پلک انجام شود.',
    variants: [
      {
        id: 'bond-clear',
        label: 'چسب شفاف + سرم سیلر',
        colorName: 'شفاف مرواریدی',
        colorHex: '#e6c6d4',
        optionGroupLabel: 'رنگ چسب',
        optionValue: 'Clear Bond + Seal',
        price: 340000,
        originalPrice: 410000,
        stock: 16,
        image: lashSerumGlueImg,
      },
      {
        id: 'bond-black',
        label: 'چسب مشکی + سرم سیلر',
        colorName: 'مشکی خط‌چشمی',
        colorHex: '#1f1d21',
        optionGroupLabel: 'رنگ چسب',
        optionValue: 'Black Bond + Seal',
        price: 355000,
        stock: 9,
        image: lashSerumGlueImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'چسب مژه و سرم تثبیت‌کننده (۲ عددی)' },
      { label: 'حجم نمونه', value: 'هر عدد ۵ میلی‌لیتر' },
      { label: 'نوع اپلیکاتور', value: 'برس باریک دقیق مناسب مژه خوشه‌ای' },
      { label: 'نکته ایمنی', value: 'پیش از استفاده کامل روی پوست پشت دست تست حساسیت انجام شود' },
    ],
    faqs: [
      {
        question: 'آیا برای چشم‌های حساس مناسب است؟',
        answer:
          'در این پیش‌نمایش مشخصات نمونه درج شده‌اند؛ پیش از مصرف واقعی حتماً ترکیبات روی بسته‌بندی و تست حساسیت پوستی را بررسی کنید.',
      },
    ],
  },
  {
    id: 'liyowiny-lens-care-kit',
    title: 'کیت مسافرتی نگهداری لنز با آینه، پنس و اپلیکاتور (نمونه)',
    englishModel: 'Pastel Travel Lens Care Kit',
    brandName: 'LIYOWINY',
    categoryId: 'lens-care',
    categoryLabel: 'مراقبت و جالنزی',
    colorFamily: 'صورتی پاستلی',
    image: lensCareKitImg,
    gallery: [lensCareKitImg, lensHoneyImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'جعبه جالنزی آینه‌دار همراه با بطری محلول، پنس سرسیلیکونی و چوبک مکنده نرم.',
    fullDescription:
      'یک ست جمع‌وجور و شکیل برای حمل بهداشتی لنزهای کره‌ای در کیف روزانه یا سفر. ابزارهای سرسیلیکونی مانع تماس مستقیم ناخن با بافت ظریف لنز می‌شوند.',
    careNote:
      'توصیه می‌شود جالنزی را هر ۱ تا ۳ ماه تعویض کنید و پس از هر بار استفاده اجازه دهید در هوای تمیز خشک شود.',
    variants: [
      {
        id: 'kit-blush',
        label: 'صورتی پاستلی · سفید مرواریدی',
        colorName: 'صورتی پاستلی',
        colorHex: '#f1c2d0',
        optionGroupLabel: 'اقلام پک',
        optionValue: 'جالنزی آینه‌دار + بطری + پنس',
        price: 215000,
        originalPrice: 270000,
        stock: 24,
        image: lensCareKitImg,
      },
      {
        id: 'kit-lilac',
        label: 'یاسی ملایم · سفید صدفی',
        colorName: 'یاسی ملایم',
        colorHex: '#cbb8e6',
        optionGroupLabel: 'اقلام پک',
        optionValue: 'جالنزی آینه‌دار + بطری + پنس',
        price: 215000,
        stock: 15,
        image: lensCareKitImg,
      },
    ],
    specs: [
      { label: 'محتویات ست', value: 'جالنزی دوقلو آینه‌دار، بطری کوچک، پنس، اپلیکاتور' },
      { label: 'جنس سر ابزار', value: 'سیلیکون نرم ضدخش مناسب لنز' },
      { label: 'کاربرد', value: 'حمل و گذاشتن و برداشتن بهداشتی لنز' },
    ],
    faqs: [
      {
        question: 'آیا بطری کوچک داخل پک پر از محلول است؟',
        answer: 'معمولاً بطری مسافرتی خالی عرضه می‌شود تا با محلول ضدعفونی‌کننده مخصوص لنز خود پر کنید.',
      },
    ],
  },
  {
    id: 'liyowiny-lens-choco-brown',
    title: 'لنز نچرال کره‌ای مدل چاکو براون قهوه‌ای شکلاتی (نمونه)',
    englishModel: 'Choco Brown Daily · DIA 14.0mm',
    brandName: 'LIYOWINY',
    categoryId: 'korean-lenses',
    categoryLabel: 'لنزهای کره‌ای',
    colorFamily: 'عسلی و قهوه‌ای',
    diameterLabel: 'DIA 14.0mm',
    image: lensChocoSvg,
    gallery: [lensChocoSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'لنز فوق‌العاده طبیعی در تناژ قهوه‌ای شکلاتی با قطر ۱۴.۰ میلی‌متر برای درخشش مخفی چشم.',
    fullDescription:
      'اگر طرفدار استایل «No-Makeup Makeup» کره‌ای هستید، رنگ چاکو براون با حاشیه بسیار لطیف، بدون تغییر تند در رنگ طبیعی چشم، حالتی شفاف و شاداب ایجاد می‌کند.',
    careNote:
      'در طول استفاده از لنز، در محیط‌های خشک یا هنگام کار طولانی با صفحه‌نمایش از قطره اشک مصنوعی مناسب لنز (با نظر متخصص) استفاده کنید.',
    variants: [
      {
        id: 'choco-140',
        label: 'شکلاتی تیره · DIA 14.0mm',
        colorName: 'شکلاتی تیره',
        colorHex: '#5d3822',
        optionGroupLabel: 'قطر لنز',
        optionValue: 'DIA 14.0mm · BC 8.6',
        price: 530000,
        originalPrice: 620000,
        stock: 18,
        image: lensChocoSvg,
      },
      {
        id: 'choco-142',
        label: 'کارامل ملایم · DIA 14.2mm',
        colorName: 'کارامل ملایم',
        colorHex: '#9e6d4b',
        optionGroupLabel: 'قطر لنز',
        optionValue: 'DIA 14.2mm · BC 8.6',
        price: 560000,
        stock: 10,
        image: lensChocoSvg,
      },
    ],
    specs: [
      { label: 'قطر لنز (DIA)', value: '۱۴.۰ / ۱۴.۲ میلی‌متر' },
      { label: 'رنگ‌بندی', value: 'شکلاتی تیره و کارامل' },
      { label: 'سبک جلوه', value: 'طبیعی و روزمره (Daily Natural)' },
    ],
    faqs: [],
  },
  {
    id: 'liyowiny-lens-ice-blue',
    title: 'لنز فانتزی کره‌ای مدل آیس پرل آبی مرواریدی (نمونه)',
    englishModel: 'Ice Pearl Blue · DIA 14.5mm',
    brandName: 'LIYOWINY',
    categoryId: 'korean-lenses',
    categoryLabel: 'لنزهای کره‌ای',
    colorFamily: 'طوسی و آبی',
    diameterLabel: 'DIA 14.5mm',
    image: lensIceBlueSvg,
    gallery: [lensIceBlueSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'لنز فانتزی آبی مرواریدی با حلقه تیره لطیف و قطر درشت‌تر ۱۴.۵ میلی‌متر مناسب عکس و میکاپ خاص.',
    fullDescription:
      'طرح نمایشی آیس پرل الهام‌گرفته از استایل‌های پرطرفدار آیدل‌های کره‌ای است که چشم‌ها را شفاف‌تر و درشت‌تر نشان می‌دهد.',
    variants: [
      {
        id: 'ice-blue-145',
        label: 'آبی مرواریدی · DIA 14.5mm',
        colorName: 'آبی مرواریدی',
        colorHex: '#3b78b8',
        optionGroupLabel: 'قطر و انحنا',
        optionValue: 'DIA 14.5mm · BC 8.6',
        price: 650000,
        originalPrice: 760000,
        stock: 9,
        image: lensIceBlueSvg,
      },
    ],
    specs: [
      { label: 'قطر لنز (DIA)', value: '۱۴.۵ میلی‌متر (دالی)' },
      { label: 'خانواده رنگ', value: 'آبی روشن با رینگ سرمه‌ای محو' },
      { label: 'مناسب برای', value: 'عکاسی، کازپلی، میکاپ فانتزی و مجلسی' },
    ],
    faqs: [],
  },
  {
    id: 'liyowiny-lens-olive-matcha',
    title: 'لنز رنگی کره‌ای مدل ماچا زیتونی ملایم (نمونه)',
    englishModel: 'Matcha Olive Tint · DIA 14.2mm',
    brandName: 'LIYOWINY',
    categoryId: 'korean-lenses',
    categoryLabel: 'لنزهای کره‌ای',
    colorFamily: 'سبز و زیتونی',
    diameterLabel: 'DIA 14.2mm',
    image: lensOliveSvg,
    gallery: [lensOliveSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'لنز سبز زیتونی بسیار ملایم با هاله عسلی میانی، مناسب استایل‌های گرم و پاییزی.',
    fullDescription:
      'ترکیب لطیف زیتونی و خاکی روشن در مدل ماچا باعث می‌شود روی رنگ چشم قهوه‌ای تیره هم بدون تیزی رنگ، لطافت و شفافیت طبیعی ایجاد شود.',
    variants: [
      {
        id: 'matcha-142',
        label: 'زیتونی ملایم · DIA 14.2mm',
        colorName: 'زیتونی ملایم',
        colorHex: '#5c7442',
        optionGroupLabel: 'قطر لنز',
        optionValue: 'DIA 14.2mm · BC 8.6',
        price: 590000,
        stock: 13,
        image: lensOliveSvg,
      },
    ],
    specs: [
      { label: 'قطر لنز (DIA)', value: '۱۴.۲ میلی‌متر' },
      { label: 'خانواده رنگ', value: 'سبز زیتونی / ماچا' },
      { label: 'شدت رنگ', value: 'ملایم و شفاف' },
    ],
    faqs: [],
  },
  {
    id: 'liyowiny-lash-fox-eye',
    title: 'مژه نیمه فاکسی مدل روباهی کشیده (نمونه)',
    englishModel: 'Fox Eye Wispy Half Lash',
    brandName: 'LIYOWINY',
    categoryId: 'anime-lashes',
    categoryLabel: 'مژه‌های انیمه‌ای',
    colorFamily: 'مشکی مات',
    styleTag: 'مدل فاکسی کشیده',
    image: lashFoxSvg,
    gallery: [lashFoxSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'مژه نیمه پلک با قد پلکانی رو به گوشه خارجی چشم برای کشیده‌تر نشان دادن حالت چشم.',
    fullDescription:
      'مدل فاکسی یکی از محبوب‌ترین انتخاب‌ها برای میکاپ چشم بادامی و کشیده است و به دلیل سبک‌بودن بند انعطاف‌پذیر، به‌راحتی روی گوشه خارجی چشم می‌نشیند.',
    variants: [
      {
        id: 'fox-half-std',
        label: 'جفتی · قد ۸ تا ۱۳ میلی‌متر',
        colorName: 'مشکی مات',
        colorHex: '#181217',
        optionGroupLabel: 'مدل',
        optionValue: 'Half Lash · Winged Fox',
        price: 245000,
        originalPrice: 290000,
        stock: 22,
        image: lashFoxSvg,
      },
    ],
    specs: [
      { label: 'مدل مژه', value: 'نیمه پلک فاکسی (Fox Eye)' },
      { label: 'طول تارها', value: 'پلکانی از ۸ تا ۱۳ میلی‌متر' },
      { label: 'جنس بند', value: 'بند انعطاف‌پذیر باریک' },
    ],
    faqs: [],
  },
  {
    id: 'liyowiny-eye-glitter-aegyo',
    title: 'قلم و شیمر ایگیوسال مرواریدی کره‌ای (نمونه)',
    englishModel: 'Aegyo-Sal Pearl Shimmer Stick',
    brandName: 'LIYOWINY',
    categoryId: 'eye-makeup',
    categoryLabel: 'آرایش و شیمر چشم',
    colorFamily: 'صورتی شامپاینی',
    image: eyeGlitterSvg,
    gallery: [eyeGlitterSvg],
    hasVariants: true,
    shortDescription:
      'بافت نرم و ریزشیمر صدفی برای برجسته‌سازی لطیف زیر چشم (Aegyo-Sal) و گوشه داخلی پلک.',
    fullDescription:
      'شیمر نمایشی ایگیوسال تکمیل‌کننده لنزهای کره‌ای و مژه‌های انیمه‌ای است و بدون ایجاد گلیترهای درشت، درخششی ظریف و جوان‌پسند روی پوست پلک می‌گذارد.',
    variants: [
      {
        id: 'aegyo-champagne',
        label: 'شامپاینی مرواریدی',
        colorName: 'شامپاینی مرواریدی',
        colorHex: '#f1d6c9',
        optionGroupLabel: 'رنگبندی شیمر',
        optionValue: '01 · Pearl Champagne',
        price: 265000,
        originalPrice: 315000,
        stock: 19,
        image: eyeGlitterSvg,
      },
      {
        id: 'aegyo-rose',
        label: 'رز کوارتز صورتی',
        colorName: 'رز کوارتز',
        colorHex: '#ecbdd0',
        optionGroupLabel: 'رنگبندی شیمر',
        optionValue: '02 · Rose Quartz',
        price: 265000,
        stock: 14,
        image: eyeGlitterSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'هایلایتر و شیمر قلمی زیر چشم' },
      { label: 'جلوه پایانی', value: 'مرواریدی ریز و طبیعی' },
      { label: 'مناسب برای', value: 'تکمیل میکاپ چشم کره‌ای و گوشه داخلی چشم' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
