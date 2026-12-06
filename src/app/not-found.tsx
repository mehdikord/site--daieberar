import Link from "next/link";
import { LogoMark } from "@/components/site/logo";

export default function NotFound() {
  return (
    <section className="girih grid min-h-[80svh] place-items-center bg-jangal-900 px-6 pt-24 pb-28 text-center text-rice-50">
      <div className="max-w-lg">
        <LogoMark className="mx-auto h-20 w-16 text-saffron-500" />
        <h1 className="type-display mt-6 text-5xl md:text-6xl">این صفحه پیدا نشد</h1>
        <p className="mt-4 leading-8 text-rice-100/70">
          آدرسی که باز کردید وجود نداره یا جابه‌جا شده. از منو یا صفحه‌ی اصلی ادامه بدید.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/menu" className="rounded-full bg-saffron-500 px-7 py-3.5 font-bold text-jangal-900">
            دیدن منو
          </Link>
          <Link href="/" className="rounded-full border border-rice-50/25 px-7 py-3.5 text-rice-50">
            صفحه‌ی اصلی
          </Link>
        </div>
      </div>
    </section>
  );
}
