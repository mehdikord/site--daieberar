import Image from "next/image";
import Link from "next/link";
import { Bike, Beef, ShieldCheck, Sofa, MapPin, Clock } from "lucide-react";
import { branches, features } from "@/lib/data";
import { SectionHeading } from "@/components/site/section-heading";
import { OpenStatus } from "@/components/site/open-status";

const featureIcons = { shield: ShieldCheck, beef: Beef, sofa: Sofa, bike: Bike };

export function BranchesPreview() {
  return (
    <section aria-labelledby="branches-title" className="bg-rice-100 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="branches-title"
          title="دو شعبه در گرگان، یه طعم"
          lead="هر دو شعبه با همون منقل، همون گوشت و همون دستور کار می‌کنن. نزدیک‌ترین رو انتخاب کنید یا بذارید غذا بیاد پیش شما."
        />

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-8">
          {branches.map((b) => (
            <Link
              key={b.id}
              href={`/branches#${b.id}`}
              className="group overflow-hidden rounded-[1.75rem] bg-card shadow-[0_1px_0_rgb(16_35_29/0.06),0_24px_60px_-36px_rgb(16_35_29/0.45)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={b.image}
                  alt={b.imageAlt}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out-quint group-hover:scale-[1.03]"
                />
                <OpenStatus branch={b} className="absolute top-4 right-4 bg-rice-50/90 backdrop-blur" />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="type-display text-3xl text-jangal-900">{b.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{b.area}</p>
                <p className="mt-4 flex items-start gap-2 text-sm leading-7 text-foreground/80">
                  <MapPin className="mt-1 size-4 shrink-0 text-saffron-600" aria-hidden />
                  {b.address}
                </p>
                <p className="mt-2 flex items-start gap-2 text-sm leading-7 text-foreground/80">
                  <Clock className="mt-1 size-4 shrink-0 text-saffron-600" aria-hidden />
                  هر روز، ناهار {b.hours[0].lunch} و شام {b.hours[0].dinner}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Free delivery band */}
        <div className="girih relative mt-8 flex flex-col items-start gap-5 overflow-hidden rounded-[1.75rem] bg-jangal-900 p-7 text-rice-50 md:mt-10 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="flex items-center gap-5">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-saffron-500 text-jangal-900">
              <Bike className="size-8" aria-hidden />
            </span>
            <div>
              <p className="type-display text-3xl md:text-4xl">ارسال سریع و رایگان</p>
              <p className="mt-1 text-sm leading-7 text-rice-100/70 md:text-base">
                کل گرگان، معمولاً زیر ۴۵ دقیقه، بدون حداقل خرید.
              </p>
            </div>
          </div>
          <Link
            href="/menu"
            className="rounded-full border border-saffron-500/60 px-6 py-3 text-sm font-semibold text-saffron-400 transition-colors hover:bg-saffron-500 hover:text-jangal-900"
          >
            انتخاب غذا
          </Link>
        </div>

        <ul className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 md:mt-24">
          {features.map((f) => {
            const Icon = featureIcons[f.icon];
            return (
              <li key={f.title}>
                <Icon className="size-8 text-saffron-600" strokeWidth={1.6} aria-hidden />
                <h3 className="type-display mt-4 text-2xl text-jangal-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{f.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
