import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bike, Check, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { branches, type Branch } from "@/lib/data";
import { OpenStatus } from "@/components/site/open-status";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "شعبه‌ها",
  description: "آدرس، ساعت کاری و مسیریابی شعبه‌های دایی برار در گرگان: شعبه‌ی ناهارخوران و شعبه‌ی ولیعصر.",
};

function mapLinks(b: Branch) {
  return [
    { label: "نشان", href: `https://neshan.org/maps/@${b.lat},${b.lng},16z` },
    { label: "بلد", href: `https://balad.ir/location?latitude=${b.lat}&longitude=${b.lng}&zoom=16` },
    { label: "گوگل‌مپ", href: `https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lng}` },
  ];
}

function osmEmbed(b: Branch) {
  const d = 0.006;
  const bbox = [b.lng - d * 1.6, b.lat - d, b.lng + d * 1.6, b.lat + d].join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${b.lat},${b.lng}`;
}

export default function BranchesPage() {
  return (
    <div className="bg-rice-100">
      <header className="girih bg-jangal-900 px-5 pt-[calc(6.5rem+env(safe-area-inset-top))] pb-16 text-rice-50 md:px-8 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <h1 className="type-display text-[clamp(3rem,9vw,6.5rem)] leading-none">شعبه‌های دایی برار</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-rice-100/70 md:text-lg md:leading-9">
            دو شعبه در گرگان، یکی رو به جنگل و یکی وسط شهر. منقل، گوشت و دستور هر دو یکیه؛ نزدیک‌ترین رو انتخاب کنید.
          </p>
          <nav aria-label="پرش به شعبه" className="mt-8 flex flex-wrap gap-2">
            {branches.map((b) => (
              <a
                key={b.id}
                href={`#${b.id}`}
                className="flex items-center gap-2 rounded-full border border-rice-50/15 px-4 py-2.5 text-sm transition-colors hover:border-saffron-400 hover:text-saffron-300"
              >
                <MapPin className="size-4 text-saffron-400" aria-hidden />
                {b.name}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {branches.map((b, i) => (
        <section key={b.id} id={b.id} aria-labelledby={`${b.id}-title`} className="scroll-mt-20 border-b border-jangal-900/10 py-16 last:border-0 md:py-28">
          <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-8">
            <div className={cn("relative", i % 2 === 1 && "md:order-last")}>
              <div className="clip-arch relative aspect-[4/5] overflow-hidden bg-jangal-800">
                <Image src={b.image} alt={b.imageAlt} fill priority={i === 0} sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <OpenStatus branch={b} className="bg-card ring-1 ring-jangal-900/10" />
                <span className="text-sm text-muted-foreground">{b.area}</span>
              </div>
              <h2 id={`${b.id}-title`} className="type-display mt-4 text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] text-jangal-900">
                {b.name}
              </h2>

              <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="size-4 text-saffron-600" aria-hidden />
                    آدرس
                  </dt>
                  <dd className="mt-2 leading-8 text-jangal-900">{b.address}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="size-4 text-saffron-600" aria-hidden />
                    تلفن شعبه
                  </dt>
                  <dd className="mt-2">
                    <a href={`tel:${b.phone}`} dir="ltr" className="type-display text-2xl text-jangal-900 hover:text-saffron-600">
                      {b.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 overflow-hidden rounded-3xl bg-card ring-1 ring-jangal-900/10">
                <p className="flex items-center gap-2 border-b border-jangal-900/10 px-5 py-3.5 text-sm font-semibold text-jangal-900">
                  <Clock className="size-4 text-saffron-600" aria-hidden />
                  ساعت کاری
                </p>
                <table className="w-full text-sm">
                  <thead className="sr-only">
                    <tr>
                      <th>روزها</th>
                      <th>ساعت باز بودن</th>
                    </tr>
                  </thead>
                  <tbody>
                    {b.hours.map((h) => (
                      <tr key={h.days} className="border-b border-jangal-900/[0.06] last:border-0">
                        <th scope="row" className="px-5 py-3.5 text-start font-medium text-jangal-900">
                          {h.days}
                        </th>
                        <td className="px-5 py-3.5 text-muted-foreground">
                          <span className="flex flex-col gap-1 sm:flex-row sm:justify-end sm:gap-6">
                            <span>ناهار {h.lunch}</span>
                            <span>شام {h.dinner}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="امکانات شعبه">
                {b.features.map((f) => (
                  <li key={f} className="flex items-center gap-1.5 rounded-full bg-jangal-900/[0.06] px-3.5 py-2 text-sm text-jangal-900">
                    <Check className="size-4 text-emerald-700" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-7xl px-5 md:mt-16 md:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-rice-200 ring-1 ring-jangal-900/10">
              <iframe
                title={`نقشه‌ی ${b.name}`}
                src={osmEmbed(b)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[320px] w-full border-0 [filter:saturate(0.75)_sepia(0.12)] md:h-[420px]"
              />
              <div className="flex flex-col gap-3 bg-jangal-900 p-4 text-rice-50 sm:flex-row sm:items-center sm:justify-between md:px-6">
                <p className="flex items-center gap-2 text-sm">
                  <Navigation className="size-4 text-saffron-400" aria-hidden />
                  مسیریابی با
                </p>
                <ul className="grid grid-cols-3 gap-2">
                  {mapLinks(b).map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-full bg-rice-50/10 px-4 py-2.5 text-center text-sm font-semibold transition-colors hover:bg-saffron-500 hover:text-jangal-900"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby="delivery-title" className="px-3 pb-20 md:px-6 md:pb-28">
        <div className="girih mx-auto flex max-w-7xl flex-col items-start gap-6 rounded-[2rem] bg-jangal-900 p-8 text-rice-50 md:flex-row md:items-center md:justify-between md:rounded-[2.5rem] md:p-14">
          <div className="flex items-start gap-5">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-saffron-500 text-jangal-900">
              <Bike className="size-8" aria-hidden />
            </span>
            <div>
              <h2 id="delivery-title" className="type-display text-3xl md:text-5xl">
                حوصله‌ی بیرون اومدن ندارید؟
              </h2>
              <p className="mt-2 max-w-xl leading-8 text-rice-100/70">
                ارسال به کل گرگان رایگانه و معمولاً زیر ۴۵ دقیقه می‌رسه. غذا توی جعبه‌ی حرارتی میاد که داغ بمونه.
              </p>
            </div>
          </div>
          <Link
            href="/menu"
            className="shrink-0 rounded-full bg-saffron-500 px-7 py-3.5 font-bold text-jangal-900 transition-transform duration-150 active:scale-[0.97]"
          >
            انتخاب از منو
          </Link>
        </div>
      </section>
    </div>
  );
}
