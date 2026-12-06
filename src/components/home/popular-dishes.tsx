"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, Clock3, Flame, Plus, Scale } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { categories, dishes, popularSlugs } from "@/lib/data";
import { formatPrice, toFaDigits } from "@/lib/format";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const popular = popularSlugs.map((slug) => dishes.find((d) => d.slug === slug)!);

/** Per-dish presentation details for this section only (mock figures) */
const extras: Record<string, { tag: string; stat: string; focus: string }> = {
  "chelo-koobideh": { tag: "پرفروش‌ترین", stat: "هفته‌ای ۱٬۴۰۰+ پرس", focus: "32% 62%" },
  "chelo-joojeh": { tag: "محبوب خانواده‌ها", stat: "هفته‌ای ۹۰۰+ پرس", focus: "48% 50%" },
  "chelo-akbar-joojeh": { tag: "طعم اصیل شمال", stat: "هفته‌ای ۷۰۰+ پرس", focus: "52% 48%" },
};

const categoryLabel = (id: string) => categories.find((c) => c.id === id)?.label ?? "";

const AUTOPLAY_MS = 6000;

export function PopularDishes() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [inView, setInView] = useState(false);
  const [hovering, setHovering] = useState(false);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const playing = autoplay && inView && !reduced;

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const select = (i: number) => {
    setActive(i);
    setAutoplay(false);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-pop-word]", {
          yPercent: 110,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
        gsap.from("[data-pop-fade]", {
          y: 24,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          delay: 0.2,
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
        gsap.from("[data-panel]", {
          y: 90,
          autoAlpha: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: stage.current, start: "top 85%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="popular-title" className="relative overflow-hidden bg-rice-100 py-20 lg:py-32">
      {/* Soft warm light behind the panels */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(242_168_29/0.16),transparent)]"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 lg:flex-row lg:items-end lg:px-8">
        <div className="max-w-2xl">
          <p data-pop-fade className="flex items-center gap-3 text-sm font-semibold text-saffron-600">
            <span className="h-px w-8 bg-saffron-500" aria-hidden />
            انتخاب مشتری‌ها
          </p>
          <h2 id="popular-title" className="type-display mt-4 text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.05] text-jangal-900">
            {["پرطرفدارترین‌های", "دایی"].map((w) => (
              <span key={w} className="inline-block overflow-hidden pb-2 align-bottom">
                <span data-pop-word className="inline-block">
                  {w}
                </span>{" "}
              </span>
            ))}
          </h2>
          <p data-pop-fade className="mt-3 max-w-xl text-base leading-8 text-muted-foreground lg:text-lg lg:leading-9">
            سه غذایی که بیشتر از همه سفارش داده می‌شن. اگه بار اوله که میاید، از یکی از همین‌ها شروع کنید.
          </p>
        </div>
        <Link
          data-pop-fade
          href="/menu"
          className="group hidden shrink-0 items-center gap-3 rounded-full bg-jangal-900 py-2 ps-6 pe-2 text-sm font-semibold text-rice-50 transition-colors hover:bg-jangal-800 lg:inline-flex"
        >
          همه‌ی غذاها
          <span className="grid size-9 place-items-center rounded-full bg-saffron-500 text-jangal-900 transition-transform duration-300 ease-out-quint group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpLeft className="size-4" aria-hidden />
          </span>
        </Link>
      </div>

      <ul
        ref={stage}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHovering(false)}
        className="relative mx-auto mt-10 flex h-[37rem] max-w-7xl flex-col gap-2.5 px-3 [--grow:4.6] [--panel-w:calc((min(100vw,80rem)-6rem)*0.643)] lg:mt-14 lg:[--grow:3.6] lg:h-[min(36rem,calc(100svh-8.5rem))] lg:flex-row lg:gap-4 lg:px-8 xl:h-[min(40rem,calc(100svh-8.5rem))]"
      >
        {popular.map((dish, i) => {
          const isActive = i === active;
          const x = extras[dish.slug];
          return (
            <li
              key={dish.slug}
              data-panel
              data-active={isActive}
              style={{ flexGrow: isActive ? "var(--grow)" : 1 }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="group/panel relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-[1.75rem] bg-jangal-900 shadow-[0_30px_80px_-40px_rgb(8_32_26/0.7)] transition-[flex-grow] duration-700 ease-out-quint lg:rounded-[2.25rem]"
            >
              {/* The image is a fixed-size window: the panel grows around it instead of rescaling it */}
              <div className="absolute inset-x-0 top-1/2 h-[26rem] -translate-y-1/2 lg:inset-y-0 lg:top-0 lg:right-auto lg:left-1/2 lg:h-auto lg:w-[var(--panel-w)] lg:-translate-x-1/2 lg:translate-y-0">
                <Image
                  src={dish.image}
                  alt={dish.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  style={{ objectPosition: x.focus }}
                  className="object-cover saturate-[0.55] transition-[transform,filter] duration-[1400ms] ease-out-quint group-data-[active=true]/panel:scale-[1.04] group-data-[active=true]/panel:saturate-100"
                />
              </div>
              <div
                aria-hidden
                className="absolute inset-0 bg-jangal-950/55 transition-opacity duration-700 group-data-[active=true]/panel:opacity-0"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-jangal-950 via-jangal-950/35 via-40% to-jangal-950/25"
              />

              {/* Whole-panel trigger: hover/focus/tap opens it */}
              <button
                type="button"
                aria-expanded={isActive}
                aria-controls={`pop-${dish.slug}`}
                onClick={() => select(i)}
                onFocus={() => select(i)}
                className="absolute inset-0 z-10 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-400 focus-visible:ring-inset"
              >
                <span className="sr-only">نمایش {dish.name}</span>
              </button>

              {/* Rank + tag */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-5 transition-opacity duration-500 max-lg:opacity-0 max-lg:group-data-[active=true]/panel:opacity-100 lg:p-7">
                <span
                  aria-hidden
                  className="type-display text-[3rem] leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(250_251_247/0.8)] lg:text-[4.5rem]"
                >
                  {toFaDigits(`0${i + 1}`)}
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-rice-50/12 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-rice-50 opacity-0 ring-1 ring-rice-50/20 backdrop-blur-md transition-opacity delay-200 duration-500 group-data-[active=true]/panel:opacity-100">
                  <Flame className="size-3.5 text-saffron-400" aria-hidden />
                  {x.tag}
                </span>
              </div>

              {/* Collapsed label */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-20 flex items-center justify-between gap-3 px-5 transition-[opacity,transform] duration-300 group-data-[active=true]/panel:translate-y-3 group-data-[active=true]/panel:opacity-0 lg:top-auto lg:items-end lg:p-7"
              >
                <span className="flex items-center gap-3">
                  <span className="type-display text-2xl text-transparent [-webkit-text-stroke:1px_rgb(250_251_247/0.8)] lg:hidden">
                    {toFaDigits(`0${i + 1}`)}
                  </span>
                  <span className="type-display text-[1.6rem] leading-tight text-balance text-rice-50">{dish.name}</span>
                </span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-rice-50/12 text-rice-50 ring-1 ring-rice-50/20 backdrop-blur-md">
                  <Plus className="size-4" />
                </span>
              </div>

              {/* Expanded details */}
              <div
                id={`pop-${dish.slug}`}
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 translate-y-5 p-5 opacity-0 group-data-[active=true]/panel:pointer-events-auto transition-[opacity,transform] duration-300 group-data-[active=true]/panel:translate-y-0 group-data-[active=true]/panel:opacity-100 group-data-[active=true]/panel:delay-300 group-data-[active=true]/panel:duration-700 lg:w-[var(--panel-w)] lg:p-8"
              >
                <p className="flex items-center gap-2 text-xs font-semibold text-saffron-300 lg:text-sm">
                  {categoryLabel(dish.category)}
                  <span className="size-1 rounded-full bg-saffron-300/60" aria-hidden />
                  <span className="text-rice-100/75">{x.stat}</span>
                </p>
                <h3 className="type-display mt-1.5 text-[2.1rem] leading-[1.1] text-rice-50 lg:mt-2 lg:text-[3.4rem]">{dish.name}</h3>
                <p className="mt-1 hidden max-w-lg text-base leading-8 text-rice-100/75 lg:block">{dish.short}</p>
                <div className="mt-4 flex items-center justify-between gap-4 lg:mt-6">
                  <div className="flex items-center gap-3">
                    <p className="type-display text-[1.35rem] text-saffron-400 lg:text-[1.9rem]">{formatPrice(dish.price)}</p>
                    <ul className="hidden items-center gap-2 xl:flex" aria-label="مشخصات">
                      <li className="flex items-center gap-1.5 rounded-full bg-rice-50/10 px-3 py-1.5 text-xs text-rice-100 ring-1 ring-rice-50/10 backdrop-blur-md">
                        <Clock3 className="size-3.5 text-saffron-400" aria-hidden />
                        {dish.cookTime}
                      </li>
                      <li className="flex items-center gap-1.5 rounded-full bg-rice-50/10 px-3 py-1.5 text-xs text-rice-100 ring-1 ring-rice-50/10 backdrop-blur-md">
                        <Scale className="size-3.5 text-saffron-400" aria-hidden />
                        {dish.weight}
                      </li>
                    </ul>
                  </div>
                  <Link
                    href={`/menu#${dish.slug}`}
                    tabIndex={isActive ? 0 : -1}
                    className="group/cta relative z-30 flex shrink-0 items-center gap-2 rounded-full bg-saffron-500 py-1.5 ps-5 pe-1.5 text-sm font-bold whitespace-nowrap text-jangal-900 shadow-[0_14px_30px_-12px_rgb(242_168_29/0.8)] transition-transform duration-150 active:scale-[0.96] lg:py-2 lg:ps-6 lg:pe-2 lg:text-base"
                  >
                    سفارش
                    <span className="grid size-8 place-items-center rounded-full bg-jangal-900 text-saffron-400 transition-transform duration-300 ease-out-quint group-hover/cta:-rotate-45 lg:size-9">
                      <ArrowUpLeft className="size-4" aria-hidden />
                    </span>
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Story-style progress: shows the autoplay and doubles as a pager on touch */}
      <div aria-hidden className="relative mx-auto mt-6 flex max-w-7xl items-center gap-3 px-5 lg:mt-8 lg:px-8">
        {popular.map((dish, i) => (
          <button
            key={dish.slug}
            type="button"
            tabIndex={-1}
            onClick={() => select(i)}
            className="group flex flex-1 items-center gap-3 py-2"
          >
            <span
              className={cn(
                "type-display text-sm transition-colors",
                i === active ? "text-jangal-900" : "text-jangal-900/35 group-hover:text-jangal-900/60",
              )}
            >
              {toFaDigits(`0${i + 1}`)}
            </span>
            <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-jangal-900/10">
              {i === active &&
                (playing ? (
                  <span
                    key={`fill-${active}`}
                    onAnimationEnd={(e) => {
                      if (e.target === e.currentTarget) setActive((a) => (a + 1) % popular.length);
                    }}
                    style={{
                      animation: `fill-x ${AUTOPLAY_MS}ms linear forwards`,
                      animationPlayState: hovering ? "paused" : "running",
                    }}
                    className="absolute inset-0 origin-right rounded-full bg-saffron-500"
                  />
                ) : (
                  <span className="absolute inset-0 rounded-full bg-saffron-500" />
                ))}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 px-5 lg:hidden">
        <Link
          href="/menu"
          className="flex items-center justify-center gap-2 rounded-full bg-jangal-900 py-3.5 text-sm font-semibold text-rice-50"
        >
          همه‌ی غذاها
          <ArrowUpLeft className="size-4 text-saffron-400" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
