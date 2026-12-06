export type CategoryId = "special" | "kebab" | "mahali" | "polo";

export type Dish = {
  slug: string;
  name: string;
  short: string;
  description: string;
  price: number;
  category: CategoryId;
  image: string;
  imageAlt: string;
  ingredients: string[];
  serves: string;
  cookTime: string;
  weight: string;
  badge?: string;
  signature?: boolean;
};

export const categories: { id: CategoryId | "all"; label: string }[] = [
  { id: "all", label: "همه" },
  { id: "special", label: "ویژه‌ی دایی" },
  { id: "kebab", label: "کباب‌ها" },
  { id: "mahali", label: "محلی شمال" },
  { id: "polo", label: "پلو و ته‌چین" },
];

export const dishes: Dish[] = [
  {
    slug: "ghormeh-goosht",
    name: "قرمه گوشت دایی برار",
    short: "گوشت گوسفندی که پنج ساعت توی دیگ مسی آروم پخته.",
    description:
      "قرمه‌ی گرگانی به روش خودِ دایی: تکه‌های درشت گوشت گوسفندی تازه، اول با پیاز و ادویه‌ی مخصوص تفت می‌خوره و بعد پنج ساعت روی شعله‌ی ملایم توی روغن خودش جا می‌افته. کنار چلوی زعفرونی و سیر ترشی هفت‌ساله سرو می‌شه.",
    price: 685000,
    category: "special",
    image: "/images/ghormeh-goosht.jpg",
    imageAlt: "قرمه گوشت دایی برار در تابه‌ی چدنی با سبزی تازه",
    ingredients: ["گوشت گوسفندی تازه", "ادویه‌ی اختصاصی دایی", "پیاز داغ", "زعفران قائنات", "برنج طارم هاشمی"],
    serves: "یک نفره",
    cookTime: "۵ ساعت پخت آرام",
    weight: "۳۵۰ گرم گوشت",
    badge: "پیشنهاد دایی",
    signature: true,
  },
  {
    slug: "chelo-koobideh",
    name: "چلو کباب کوبیده",
    short: "دو سیخ کوبیده‌ی دست‌زده روی زغال، با گوجه‌ی کبابی.",
    description:
      "گوشت گوسفندی و گوساله با نسبت همیشگی دایی، فقط با پیاز و نمک و فلفل. روی زغالِ سرخ کباب می‌شه تا بیرونش برشته و داخلش آبدار بمونه. با چلوی کره‌ای، گوجه‌ی کبابی و سماق تازه.",
    price: 465000,
    category: "kebab",
    image: "/images/koobideh.jpg",
    imageAlt: "دو سیخ کباب کوبیده با گوجه و فلفل کبابی",
    ingredients: ["گوشت گوسفندی و گوساله", "پیاز", "گوجه‌ی کبابی", "سماق", "برنج طارم"],
    serves: "یک نفره",
    cookTime: "۱۲ دقیقه روی زغال",
    weight: "دو سیخ ۱۲۰ گرمی",
  },
  {
    slug: "chelo-joojeh",
    name: "چلو جوجه کباب",
    short: "سینه‌ی مرغ خوابیده در زعفرون و لیمو، روی آتیش ملایم.",
    description:
      "تکه‌های سینه و ران مرغ یک شب کامل توی زعفرون دم‌کرده، آب‌لیموی تازه، پیاز و ماست می‌خوابه. نتیجه جوجه‌ایه که نرمه، رنگ زعفرونی داره و بوی زغال می‌ده. با چلو و گوجه‌ی کبابی.",
    price: 425000,
    category: "kebab",
    image: "/images/joojeh.jpg",
    imageAlt: "جوجه کباب زعفرانی با گوجه‌ی کبابی و سبزیجات",
    ingredients: ["سینه و ران مرغ", "زعفران", "لیموی تازه", "ماست", "پیاز"],
    serves: "یک نفره",
    cookTime: "۱۵ دقیقه روی زغال",
    weight: "۳۰۰ گرم",
  },
  {
    slug: "chelo-akbar-joojeh",
    name: "چلو اکبر جوجه",
    short: "جوجه‌ی سرخ‌شده‌ی شمالی با سس انار و سیر.",
    description:
      "غذای محبوب شمال: نیم‌مرغ محلی که اول با زردچوبه و سیر جا می‌افته و بعد طلایی و ترد سرخ می‌شه. کنارش سس رب انار ملس، سیر ترشی و چلو. همون طعمی که از جاده‌ی شمال یادتونه.",
    price: 495000,
    category: "mahali",
    image: "/images/akbar-joojeh.jpg",
    imageAlt: "اکبر جوجه‌ی طلایی و ترد در بشقاب",
    ingredients: ["نیم‌مرغ محلی", "سیر", "زردچوبه", "رب انار ملس", "برنج طارم"],
    serves: "یک نفره",
    cookTime: "۳۵ دقیقه",
    weight: "نیم مرغ",
  },
  {
    slug: "tahchin-goosht",
    name: "ته‌چین گوشت",
    short: "ته‌چینِ زعفرونی با مغز گوشت ریش‌ریش و ته‌دیگ ترد.",
    description:
      "برنج و ماست و زرده‌ی تخم‌مرغ با زعفرون فراوون، لایه‌به‌لایه با گوشت گوسفندیِ پخته و ریش‌شده. یک ساعت توی فر دم می‌کشه تا دورش ته‌دیگِ طلایی و ترد بشه. روش زرشک و خلال پسته.",
    price: 545000,
    category: "polo",
    image: "/images/tahchin.jpg",
    imageAlt: "ته‌چین گوشت با زرشک و خلال پسته",
    ingredients: ["برنج طارم", "گوشت گوسفندی", "ماست", "زعفران", "زرشک و پسته"],
    serves: "یک نفره",
    cookTime: "۱ ساعت دم",
    weight: "۴۵۰ گرم",
  },
];

export const popularSlugs = ["chelo-koobideh", "chelo-joojeh", "chelo-akbar-joojeh"];

export const signatureDish = dishes.find((d) => d.signature)!;

export type Branch = {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  phoneDisplay: string;
  lat: number;
  lng: number;
  image: string;
  imageAlt: string;
  features: string[];
  hours: { days: string; lunch: string; dinner: string }[];
  /** opening windows in minutes from midnight, Tehran time; index 0 = Saturday */
  schedule: [number, number][][];
};

const weekday: [number, number][] = [
  [12 * 60, 16 * 60],
  [19 * 60, 23 * 60 + 30],
];
const weekend: [number, number][] = [
  [12 * 60, 16 * 60 + 30],
  [19 * 60, 24 * 60],
];

export const branches: Branch[] = [
  {
    id: "naharkhoran",
    name: "شعبه‌ی ناهارخوران",
    area: "جنوب گرگان، رو به جنگل",
    address: "گرگان، بلوار ناهارخوران، بین عدالت ۵۴ و ۵۶، پلاک ۲۱۸",
    phone: "+981732224455",
    phoneDisplay: "۰۱۷-۳۲۲۲ ۴۴۵۵",
    lat: 36.8152,
    lng: 54.4561,
    image: "/images/interior-arches.jpg",
    imageAlt: "سالن شعبه‌ی ناهارخوران با طاق‌های سبز و نور گرم",
    features: ["سالن خانوادگی", "پارکینگ اختصاصی", "فضای باز رو به جنگل"],
    hours: [
      { days: "شنبه تا چهارشنبه", lunch: "۱۲ تا ۱۶", dinner: "۱۹ تا ۲۳:۳۰" },
      { days: "پنجشنبه و جمعه", lunch: "۱۲ تا ۱۶:۳۰", dinner: "۱۹ تا ۲۴" },
    ],
    schedule: [weekday, weekday, weekday, weekday, weekday, weekend, weekend],
  },
  {
    id: "valiasr",
    name: "شعبه‌ی ولیعصر",
    area: "مرکز شهر",
    address: "گرگان، خیابان ولیعصر، نبش ولیعصر ۱۲، روبروی پارک شهر",
    phone: "+981732336677",
    phoneDisplay: "۰۱۷-۳۲۳۳ ۶۶۷۷",
    lat: 36.8393,
    lng: 54.4389,
    image: "/images/smoke-grill-man.jpg",
    imageAlt: "منقل کباب شعبه‌ی ولیعصر در میان دود زغال",
    features: ["منقل روباز", "بیرون‌بر سریع", "سالن ۸۰ نفره"],
    hours: [
      { days: "شنبه تا چهارشنبه", lunch: "۱۲ تا ۱۶", dinner: "۱۹ تا ۲۳:۳۰" },
      { days: "پنجشنبه و جمعه", lunch: "۱۲ تا ۱۶:۳۰", dinner: "۱۹ تا ۲۴" },
    ],
    schedule: [weekday, weekday, weekday, weekday, weekday, weekend, weekend],
  },
];

export const contact = {
  phone: "+981732224455",
  phoneDisplay: "۰۱۷-۳۲۲۲ ۴۴۵۵",
  mobile: "+989111234567",
  mobileDisplay: "۰۹۱۱ ۱۲۳ ۴۵۶۷",
  instagram: "daeibarar",
  instagramUrl: "https://instagram.com/daeibarar",
  telegram: "daeibarar_order",
  telegramUrl: "https://t.me/daeibarar_order",
};

export const testimonials = [
  {
    name: "نگار رحیمی",
    place: "مشتری شعبه‌ی ناهارخوران",
    text: "قرمه گوشتش رو که خوردم یاد غذای مادربزرگم افتادم. گوشتش با قاشق جدا می‌شه، اصلاً چاقو نخواستیم.",
  },
  {
    name: "حمید کاظمی",
    place: "سفارش برای مراسم",
    text: "برای ختم پدرم ۱۲۰ پرس سفارش دادیم. سر ساعت رسید، داغ بود، و هیچ‌کس نپرسید از کجا گرفتید چون همه می‌دونستن.",
  },
  {
    name: "سارا مقدم",
    place: "ارسال به خانه",
    text: "کوبیده تا خونه‌ی ما توی شهرک رسید هنوز بخار داشت. ارسال رایگانش هم واقعاً رایگانه، بدون حداقل خرید.",
  },
  {
    name: "مهدی یزدانی",
    place: "مشتری شعبه‌ی ولیعصر",
    text: "سی ساله مشتری دایی‌ام. منقلش عوض شده، صندلی‌هاش عوض شده، ولی طعم جوجه‌ش همونه که بود.",
  },
  {
    name: "الهام نوری",
    place: "تولد خانوادگی",
    text: "با بچه‌ها رفتیم، فضای سالن آروم و تمیز بود و گارسون‌ها حوصله داشتن. اکبر جوجه‌ش بهترین طعم شمالی بود که خوردم.",
  },
];

export const features = [
  {
    icon: "shield" as const,
    title: "بهداشت بدون تخفیف",
    text: "آشپزخونه‌ی باز، بازرسی روزانه و پرسنل با کارت سلامت؛ هر چی پشت پیشخون می‌گذره رو می‌تونید ببینید.",
  },
  {
    icon: "beef" as const,
    title: "گوشت همون روز",
    text: "هر صبح از دامدارهای محلی گلستان می‌خریم. فریزر ما فقط برای بستنیه.",
  },
  {
    icon: "sofa" as const,
    title: "فضای آروم خانوادگی",
    text: "سالن‌های روشن و دلباز، صندلی کودک و موسیقی ملایم؛ جای خوبی برای یه ناهار طولانی.",
  },
  {
    icon: "bike" as const,
    title: "ارسال سریع و رایگان",
    text: "تمام محدوده‌ی گرگان، معمولاً زیر ۴۵ دقیقه، با جعبه‌های حرارتی که غذا داغ برسه.",
  },
];

export const timeline = [
  {
    year: "۱۳۶۸",
    title: "یه منقل کنار جاده",
    text: "رحیم بیست‌ساله یه منقل و ده تا سیخ کنار جاده‌ی ناهارخوران گذاشت. مسافرهای جنگل اولین مشتری‌هاش بودن و اسمش رو گذاشتن «دایی برار».",
  },
  {
    year: "۱۳۷۴",
    title: "اولین مغازه، هشت میز",
    text: "با پس‌انداز شش سال، یه مغازه‌ی کوچیک اجاره کرد. هشت میز، یه یخچال و یه منقل که هنوز توی شعبه‌ی ناهارخوران نگهش داشتیم.",
  },
  {
    year: "۱۳۸۲",
    title: "قرمه گوشت وارد منو شد",
    text: "دستور قرمه‌ی مادرش رو، که فقط شب‌های عید پخته می‌شد، به منو اضافه کرد. یک سال بعد، نصف سفارش‌ها قرمه بود.",
  },
  {
    year: "۱۳۹۴",
    title: "شعبه‌ی دوم در ولیعصر",
    text: "مشتری‌های مرکز شهر خسته شده بودن از راه. شعبه‌ی ولیعصر با منقل روباز و سالن هشتاد نفره باز شد.",
  },
  {
    year: "۱۴۰۲",
    title: "ارسال رایگان در کل شهر",
    text: "پیک‌های خودمون با جعبه‌های حرارتی راه افتادن؛ بدون حداقل خرید و بدون هزینه‌ی ارسال.",
  },
  {
    year: "۱۴۰۵",
    title: "هنوز هر صبح، خودش",
    text: "سی‌وهفت سال گذشته و دایی هنوز ساعت شش صبح خودش گوشت رو انتخاب می‌کنه. می‌گه این کار رو به کسی نمی‌سپره.",
  },
];

export const imageCredits = [
  "عکس‌ها از Unsplash (atiyeh fathi، mahdi rezaei، Adam Mills و دیگران)",
  "ته‌چین: Darafsh، ویکی‌مدیا، CC BY-SA 4.0",
  "چلو زعفرانی: Rkarimiy، ویکی‌مدیا، CC BY-SA 4.0",
];
