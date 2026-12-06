import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Timeline } from "@/components/about/timeline";
import { Stats } from "@/components/about/stats";

export const metadata: Metadata = {
  title: "درباره‌ی دایی برار",
  description: "داستان رحیم برارنژاد، معروف به دایی برار؛ از یه منقل کنار جاده‌ی ناهارخوران در سال ۱۳۶۸ تا دو شعبه در گرگان.",
};

export default function AboutPage() {
  return (
    <div className="bg-rice-100">
      {/* Intro */}
      <section className="girih overflow-hidden bg-jangal-900 px-5 pt-[calc(6rem+env(safe-area-inset-top))] pb-16 text-rice-50 md:px-8 md:pt-36 md:pb-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
          <div>
            <p className="text-lg text-saffron-400">رحیم برارنژاد</p>
            <h1 className="type-display mt-2 text-[clamp(3.4rem,10vw,7.5rem)] leading-[0.95]">همه بهش می‌گن دایی</h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-rice-100/75 md:text-lg md:leading-9">
              «دایی برار» توی گویش مازنی یعنی دایی‌جان، برادرِ مادر. اسمی که مسافرهای جاده‌ی ناهارخوران سال ۱۳۶۸ روی جوونِ بیست‌ساله‌ای گذاشتن که کنار جاده کباب می‌زد و با همه مثل فامیل حرف می‌زد. اسم موند، رفتار هم موند.
            </p>
            <figure className="mt-10 border-s-2 border-saffron-500 ps-5">
              <blockquote className="type-display text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.45] text-rice-50">
                «گوشت رو نمی‌شه گول زد. یا تازه‌ست، یا نیست؛ بقیه‌ش حرفه.»
              </blockquote>
              <figcaption className="mt-3 text-sm text-rice-100/60">دایی برار، صبح یه روز معمولی توی آشپزخونه</figcaption>
            </figure>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="clip-arch relative aspect-[3/4] overflow-hidden bg-jangal-800">
              <Image
                src="/images/owner.jpg"
                alt="رحیم برارنژاد، صاحب مجموعه‌ی دایی برار، با لبخند"
                fill
                priority
                sizes="(min-width: 768px) 30vw, 90vw"
                quality={80}
                className="object-cover object-top"
              />
            </div>
            <svg aria-hidden viewBox="0 0 100 133" preserveAspectRatio="none" className="pointer-events-none absolute -inset-3 size-[calc(100%+1.5rem)]">
              <path d="M0.5,133 V48 C0.5,23 27,9 50,0.6 C73,9 99.5,23 99.5,48 V133" fill="none" stroke="#f2a81d" strokeOpacity="0.5" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-7xl md:mt-28">
          <Stats />
        </div>
      </section>

      {/* History */}
      <section aria-labelledby="history-title" className="px-5 py-20 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <h2 id="history-title" className="type-display text-[clamp(2.4rem,5vw,3.9rem)] leading-[1.1] text-jangal-900">
              سی‌وهفت سال، یه منقل
            </h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              از یه منقل کنار جاده تا دو شعبه توی شهر. چیزهای زیادی عوض شد، ولی دستور غذا و ساعت شش صبحِ دایی نه.
            </p>
            <figure className="mt-8">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <Image
                  src="/images/archive-portrait.jpg"
                  alt="عکس سیاه‌وسفید قدیمی از مردی با سبیل"
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover grayscale"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">آلبوم خانوادگی، سال‌های اول مغازه</figcaption>
            </figure>
          </div>
          <Timeline />
        </div>
      </section>

      {/* What hasn't changed */}
      <section aria-labelledby="values-title" className="px-3 pb-20 md:px-6 md:pb-28">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-saffron-500 text-jangal-900 md:grid-cols-2 md:rounded-[2.75rem]">
          <div className="relative min-h-[280px]">
            <Image src="/images/spices.jpg" alt="ادویه‌های دایی: دارچین، هل، بادیان و فلفل" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-8 md:p-14">
            <h2 id="values-title" className="type-display text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.1]">
              چیزهایی که هیچ‌وقت عوض نمی‌شن
            </h2>
            <ul className="mt-7 space-y-5 text-base leading-8 font-medium">
              <li>گوشت رو خود دایی هر صبح انتخاب می‌کنه، از دامدارهایی که بیست ساله می‌شناسدشون.</li>
              <li>ادویه‌ی قرمه رو هنوز خودش توی خونه آسیاب می‌کنه و دستورش رو به کسی نگفته.</li>
              <li>هیچ غذایی از دیروز به امروز نمی‌رسه؛ هر چی بمونه، شب بین همسایه‌ها پخش می‌شه.</li>
            </ul>
            <Link
              href="/menu"
              className="mt-9 inline-block rounded-full bg-jangal-900 px-7 py-3.5 font-bold text-rice-50 transition-transform duration-150 active:scale-[0.97]"
            >
              امتحانش کنید
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
