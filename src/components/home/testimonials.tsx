"use client";

import { Quote, Star } from "lucide-react";
import Stack from "@/components/reactbits/Stack";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/site/section-heading";
import { cn } from "@/lib/utils";

const tones = [
  "bg-jangal-900 text-rice-50",
  "bg-saffron-500 text-jangal-900",
  "bg-rice-50 text-jangal-900 ring-1 ring-jangal-900/10",
];

export function Testimonials() {
  const cards = testimonials.map((t, i) => (
    <figure key={t.name} dir="rtl" className={cn("flex h-full flex-col p-7 md:p-9", tones[i % tones.length])}>
      <Quote className={cn("size-9", i % 3 === 1 ? "text-jangal-900" : "text-saffron-500")} aria-hidden />
      <blockquote className="mt-5 flex-1 text-[1.05rem] leading-8 font-medium md:text-lg md:leading-9">{t.text}</blockquote>
      <figcaption className="mt-6 flex items-center justify-between gap-3">
        <span>
          <span className="type-display block text-xl">{t.name}</span>
          <span className="text-xs opacity-70">{t.place}</span>
        </span>
        <span className="flex gap-0.5" aria-label="پنج ستاره">
          {Array.from({ length: 5 }).map((_, s) => (
            <Star key={s} className="size-3.5 fill-current" aria-hidden />
          ))}
        </span>
      </figcaption>
    </figure>
  ));

  return (
    <section aria-labelledby="reviews-title" className="overflow-hidden bg-rice-50 py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-2 md:gap-10 md:px-8">
        <div>
          <SectionHeading
            id="reviews-title"
            title="مشتری‌ها چی می‌گن"
            lead="پیام‌هایی که توی اینستاگرام و دفترِ یادگاری شعبه‌ها برامون گذاشتید. کارت بالایی رو بکشید و کنار بزنید تا بعدی رو ببینید."
          />
          <dl className="mt-10 flex gap-8 md:gap-10">
            <div>
              <dt className="text-sm text-muted-foreground">امتیاز در گوگل‌مپ و نشان</dt>
              <dd className="type-display mt-1 text-3xl text-jangal-900 md:text-4xl">۴٫۸ از ۵</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">نظر ثبت‌شده</dt>
              <dd className="type-display mt-1 text-3xl whitespace-nowrap text-jangal-900 md:text-4xl">بیش از ۲٬۳۰۰</dd>
            </div>
          </dl>
        </div>

        <div className="mx-auto h-[340px] w-[min(86vw,360px)] md:h-[380px] md:w-[420px]">
          <Stack
            cards={cards}
            layout="pile"
            visible={3}
            radius={28}
            spread={0.4}
            autoplay
            autoplayDelay={5000}
            pauseOnHover
            sendToBackOnClick
          />
        </div>
      </div>
    </section>
  );
}
