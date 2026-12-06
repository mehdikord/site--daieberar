"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import CircularText from "@/components/reactbits/CircularText";
import CountUp from "@/components/reactbits/CountUp";
import ShinyText from "@/components/reactbits/ShinyText";
import { signatureDish } from "@/lib/data";
import { formatPrice, toFaDigits } from "@/lib/format";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  Desktop stage is drawn in a 640×560 coordinate space: the SVG callout lines use it
  directly and the HTML pieces are placed with the same numbers as percentages.
*/
const W = 640;
const H = 560;
const PLATE = { cx: 444, cy: 280, r: 192 };
const CARD_W = 252;

const ingredients = [
  {
    title: "گوشت تازه‌ی گوسفندی",
    text: "هر صبح از دامدارهای گلستان؛ فقط ران و سردست، هیچ‌وقت منجمد نمی‌شه.",
    image: "/images/lamb-fresh.jpg",
    alt: "گوشت تازه‌ی گوسفندی با رزماری",
    cardY: 100,
    dot: { x: 390, y: 214 },
  },
  {
    title: "ادویه‌های اختصاصی دایی",
    text: "ترکیبی که فقط خودش می‌دونه؛ زعفرون قائنات، زردچوبه و چند تا رازِ دیگه.",
    image: "/images/spices.jpg",
    alt: "ادویه‌های کامل: دارچین، هل، بادیان و میخک",
    cardY: 280,
    dot: { x: 488, y: 262 },
  },
  {
    title: "برنج درجه یک ایرانی",
    text: "طارم هاشمیِ کهنه از شالیزارهای شمال، دم‌کشیده با کره‌ی محلی.",
    image: "/images/saffron-rice.jpg",
    alt: "چلوی زعفرانی کنار گوجه‌ی کبابی",
    cardY: 460,
    dot: { x: 368, y: 356 },
  },
];

const stats = [
  { to: 5, label: "ساعت پخت آرام" },
  { to: 350, label: "گرم گوشت در هر پرس" },
  { to: 37, label: "سال، همون دستور" },
];

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

function Steam() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-[25%] top-[4%] h-[45%]">
      {[
        { left: "18%", delay: "0s", dur: "5s" },
        { left: "44%", delay: "1.6s", dur: "5.6s" },
        { left: "68%", delay: "3.1s", dur: "4.8s" },
      ].map((s) => (
        <svg
          key={s.left}
          viewBox="0 0 40 120"
          className="absolute bottom-0 w-[22%] opacity-0 blur-[5px]"
          style={{ left: s.left, animation: `steam ${s.dur} ease-out ${s.delay} infinite` }}
        >
          <path d="M20 118C6 96 34 80 20 58S8 22 22 2" fill="none" stroke="#fffaf0" strokeWidth="7" strokeLinecap="round" />
        </svg>
      ))}
    </div>
  );
}

function Plate({ className, plateAttr, sizes, badge = true }: { className?: string; plateAttr: string; sizes: string; badge?: boolean }) {
  return (
    <div className={cn("relative aspect-square", className)} {...{ [plateAttr]: "" }}>
      <div
        aria-hidden
        className="absolute -inset-[22%] rounded-full bg-[radial-gradient(closest-side,rgb(242_168_29/0.34),rgb(179_32_42/0.12)_55%,transparent)]"
      />
      <svg aria-hidden viewBox="0 0 100 100" className="absolute -inset-[8%] animate-[spin-slow_70s_linear_infinite] motion-reduce:animate-none">
        <circle cx="50" cy="50" r="49.5" fill="none" stroke="#f2a81d" strokeOpacity="0.45" strokeWidth="0.25" strokeDasharray="0.5 2" />
      </svg>
      <svg aria-hidden viewBox="0 0 100 100" className="absolute -inset-[3%]">
        <circle cx="50" cy="50" r="49.6" fill="none" stroke="#f2a81d" strokeOpacity="0.18" strokeWidth="0.2" />
      </svg>
      <div className="absolute inset-0 overflow-hidden rounded-full shadow-[0_50px_100px_-30px_rgb(0_0_0/0.85),0_0_0_1px_rgb(242_168_29/0.3)]">
        <Image
          src="/images/ghormeh-plate.jpg"
          alt={signatureDish.imageAlt}
          fill
          sizes={sizes}
          quality={80}
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 rounded-full shadow-[inset_0_0_70px_18px_rgb(8_32_26/0.6)]" />
      </div>
      <Steam />
      {badge && (
        <div className="absolute -right-[4%] -bottom-[4%] grid size-[30%] place-items-center rounded-full bg-saffron-500 text-jangal-900 shadow-[0_20px_50px_-12px_rgb(0_0_0/0.6)]">
          <CircularText
            text="GHORMEH GOOSHT * SINCE 1368 * "
            size={140}
            fontSize={11}
            fontWeight={700}
            color="#0e2a22"
            spinDuration={20}
            className="scale-[0.62] sm:scale-[0.8] xl:scale-[0.9]"
          >
            <span className="type-display text-lg leading-tight">امضای<br />دایی</span>
          </CircularText>
        </div>
      )}
    </div>
  );
}

export function SignatureDish() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: root.current, start: "top 70%" };
        gsap.from("[data-sig-word]", { yPercent: 115, rotate: 3, duration: 1.15, ease: "expo.out", stagger: 0.09, scrollTrigger: st });
        gsap.from("[data-sig-fade]", { y: 28, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.1, delay: 0.3, scrollTrigger: st });
      });

      // Desktop: pinned "anatomy of the dish" — the plate settles, then each ingredient is drawn out of it
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const lines = gsap.utils.toArray<SVGPathElement>("[data-sig-line]");
        const dots = gsap.utils.toArray<HTMLElement>("[data-sig-dot]");
        const cards = gsap.utils.toArray<HTMLElement>("[data-sig-card]");
        const step = root.current?.querySelector<HTMLElement>("[data-sig-step]");

        gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(dots, { scale: 0, autoAlpha: 0 });
        gsap.set(cards, { autoAlpha: 0, x: -36, filter: "blur(8px)" });
        gsap.set("[data-sig-bar]", { scaleX: 0 });
        gsap.set("[data-sig-plate]", { xPercent: -30, scale: 0.9, rotate: -18 });

        const START = 0.8;
        const GAP = 1.15;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          // On the timeline (not the trigger) so the counter follows the smoothed scrub
          onUpdate: () => {
            if (!step) return;
            const n = Math.min(3, Math.max(1, Math.floor((tl.time() - START) / GAP) + 1));
            step.textContent = toFaDigits(`0${n}`);
          },
          scrollTrigger: {
            trigger: "[data-sig-pin]",
            start: "top top",
            end: "+=220%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        tl.to("[data-sig-plate]", { scale: 1, rotate: 0, duration: 1.2, ease: "power2.out" }, 0)
          .to("[data-sig-plate]", { xPercent: 0, duration: 0.6, ease: "power2.inOut" }, START - 0.6)
          .to(
          "[data-sig-ghost]",
          { xPercent: 18, duration: START + GAP * 3 + 0.6 },
          0,
        );
        ingredients.forEach((_, i) => {
          const at = START + i * GAP;
          tl.to(lines[i], { strokeDashoffset: 0, duration: 0.55, ease: "power1.inOut" }, at)
            .to(dots[i], { scale: 1, autoAlpha: 1, duration: 0.25, ease: "back.out(3)" }, at)
            .to(cards[i], { autoAlpha: 1, x: 0, filter: "blur(0px)", duration: 0.55, ease: "power2.out" }, at + 0.35)
            .to("[data-sig-bar]", { scaleX: (i + 1) / ingredients.length, duration: 0.6, ease: "power1.out" }, at);
        });
        tl.to({}, { duration: 0.6 });
      });

      // Mobile: the plate turns into place as it scrolls in, ingredients slide in after it
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-sig-mplate]", { scale: 0.78, rotate: -20 });
        gsap.to("[data-sig-mplate]", {
          scale: 1,
          rotate: 0,
          ease: "none",
          scrollTrigger: { trigger: "[data-sig-mstage]", start: "top bottom", end: "center 55%", scrub: 0.6 },
        });
        gsap.to("[data-sig-ghost]", {
          xPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.from("[data-sig-mitem]", {
          x: -48,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-sig-mlist]", start: "top 82%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="signature"
      aria-labelledby="signature-title"
      className="relative scroll-mt-16 overflow-hidden bg-ink text-rice-50"
    >
      <div data-sig-pin className="grain relative flex items-center overflow-hidden py-20 lg:h-svh lg:min-h-[44rem] lg:py-0 lg:pt-16">
        {/* Background: forest lattice, ember light and a giant drifting word */}
        <div aria-hidden className="girih absolute inset-0 opacity-50" />
        <div
          aria-hidden
          className="absolute top-1/2 left-[22%] size-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(242_168_29/0.13),rgb(179_32_42/0.07)_45%,transparent)]"
        />
        <p
          data-sig-ghost
          aria-hidden
          className="type-display pointer-events-none absolute -bottom-[0.32em] right-[-6%] text-[clamp(12rem,34vw,32rem)] leading-none whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_rgb(242_168_29/0.13)]"
        >
          قرمه گوشت
        </p>

        <div className="relative z-[2] mx-auto grid w-full max-w-7xl gap-y-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-[auto_auto] lg:gap-x-10 lg:gap-y-0 lg:px-8 xl:gap-x-16">
          {/* A — heading */}
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <p data-sig-fade className="flex items-center gap-2.5 text-sm font-bold">
              <span className="relative flex size-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-zereshk-500/70 motion-reduce:animate-none" />
                <span className="relative size-2.5 rounded-full bg-zereshk-500" />
              </span>
              <ShinyText text="غذای مخصوص دایی" color="#f6bd45" shineColor="#fffaf0" speed={3} />
            </p>
            <h2 id="signature-title" className="type-display mt-5 text-[clamp(3rem,6.2vw,5.6rem)] short:mt-3 short:text-[clamp(3rem,9.4svh,5rem)] leading-[1.02]">
              <span className="block">
                {["قرمه", "گوشتِ"].map((w) => (
                  <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <span data-sig-word className="inline-block origin-bottom-right">
                      {w}
                    </span>
                    &nbsp;
                  </span>
                ))}
              </span>
              <span className="block text-saffron-500">
                {["دایی", "برار"].map((w) => (
                  <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <span data-sig-word className="inline-block origin-bottom-right">
                      {w}
                    </span>
                    &nbsp;
                  </span>
                ))}
              </span>
            </h2>
            <p data-sig-fade className="mt-5 short:mt-3 max-w-md text-base leading-8 text-rice-100/70 lg:text-[1.05rem] lg:leading-8">
              گوشت گوسفندیِ همون روز، درشت خرد می‌شه، با پیاز و ادویه‌ی دایی تفت می‌خوره و پنج ساعت توی دیگ مسی جا می‌افته؛ اون‌قدر که با قاشق از هم باز بشه.
            </p>
          </div>

          {/* B — the stage */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            {/* Desktop: plate with drawn-out ingredient callouts */}
            <div
              className="relative mx-auto hidden w-full lg:block"
              style={{ aspectRatio: `${W} / ${H}`, maxWidth: `calc((100svh - 8rem) * ${W / H})` }}
            >
              <div
                className="absolute"
                style={{
                  left: pct(PLATE.cx - PLATE.r, W),
                  top: pct(PLATE.cy - PLATE.r, H),
                  width: pct(PLATE.r * 2, W),
                }}
              >
                <Plate plateAttr="data-sig-plate" sizes="(min-width: 1280px) 440px, 36vw" />
              </div>

              <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 size-full overflow-visible">
                {ingredients.map((it) => (
                  <path
                    key={it.title}
                    data-sig-line
                    pathLength={1}
                    d={`M${CARD_W + 6} ${it.cardY} H${CARD_W + 34} L${it.dot.x} ${it.dot.y}`}
                    fill="none"
                    stroke="#f2a81d"
                    strokeOpacity="0.75"
                    strokeWidth="1.2"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>

              {ingredients.map((it) => (
                <span
                  key={it.title}
                  data-sig-dot
                  aria-hidden
                  className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-saffron-400 ring-4 ring-saffron-400/30"
                  style={{ left: pct(it.dot.x, W), top: pct(it.dot.y, H) }}
                >
                  <span className="absolute inset-0 animate-ping rounded-full bg-saffron-300/70 motion-reduce:animate-none" />
                </span>
              ))}

              <ul aria-label="مواد اصلی قرمه گوشت">
                {ingredients.map((it, i) => (
                  <li
                    key={it.title}
                    data-sig-card
                    className="absolute left-0 -translate-y-1/2"
                    style={{ top: pct(it.cardY, H), width: pct(CARD_W, W) }}
                  >
                    <div className="flex items-start gap-3 rounded-[1.25rem] bg-rice-50/[0.06] p-3 ring-1 ring-rice-50/10">
                      <div className="relative size-14 shrink-0 overflow-hidden rounded-[0.9rem] xl:size-16">
                        <Image src={it.image} alt={it.alt} fill sizes="64px" className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-saffron-400">{toFaDigits(`0${i + 1}`)}</p>
                        <h3 className="type-display text-[1.05rem] leading-snug text-rice-50 xl:text-lg">{it.title}</h3>
                        <p className="mt-1 text-xs leading-6 text-rice-100/60 xl:text-[13px]">{it.text}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile: plate, then the ingredients as a list */}
            <div data-sig-mstage className="lg:hidden">
              <Plate plateAttr="data-sig-mplate" sizes="82vw" className="mx-auto w-[min(78vw,24rem)]" />
              <ul data-sig-mlist aria-label="مواد اصلی قرمه گوشت" className="mt-16 space-y-3">
                {ingredients.map((it, i) => (
                  <li
                    key={it.title}
                    data-sig-mitem
                    className="flex items-center gap-4 rounded-[1.5rem] bg-rice-50/[0.06] p-3 pe-4 ring-1 ring-rice-50/10"
                  >
                    <div className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-[1.1rem]">
                      <Image src={it.image} alt={it.alt} fill sizes="72px" className="object-cover" />
                      <span className="type-display absolute start-1.5 top-1 text-sm text-rice-50 [text-shadow:0_1px_6px_rgb(0_0_0/0.6)]">
                        {toFaDigits(`0${i + 1}`)}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="type-display text-xl text-rice-50">{it.title}</h3>
                      <p className="mt-1 text-[13px] leading-6 text-rice-100/65">{it.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* C — numbers, order and scroll progress */}
          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <dl data-sig-fade className="mt-0 grid grid-cols-3 divide-x divide-rice-50/10 border-y border-rice-50/10 py-5 lg:mt-8 short:mt-5 short:py-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-1 px-3 first:ps-0 last:pe-0">
                  <dt className="text-xs leading-5 text-rice-100/60">{s.label}</dt>
                  <dd className="type-display text-[2rem] leading-none text-saffron-400 lg:text-[2.4rem]">
                    <CountUp to={s.to} duration={1.8} persianDigits />
                  </dd>
                </div>
              ))}
            </dl>

            <div data-sig-fade className="mt-7 short:mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href={`/menu#${signatureDish.slug}`}
                className="group flex items-center gap-3 rounded-full bg-saffron-500 py-2 ps-6 pe-2 font-bold text-jangal-900 shadow-[0_18px_40px_-14px_rgb(242_168_29/0.7)] transition-transform duration-150 active:scale-[0.97]"
              >
                سفارش قرمه گوشت
                <span className="grid size-10 place-items-center rounded-full bg-jangal-900 text-saffron-400 transition-transform duration-300 ease-out-quint group-hover:-rotate-45">
                  <ArrowUpLeft className="size-4" aria-hidden />
                </span>
              </Link>
              <p className="text-sm text-rice-100/60">
                هر پرس
                <span className="type-display ms-2 text-xl text-rice-50">{formatPrice(signatureDish.price)}</span>
              </p>
            </div>

            <div aria-hidden data-sig-fade className="mt-10 short:mt-6 hidden items-center gap-4 text-sm text-rice-100/50 lg:flex">
              <span className="type-display text-lg text-saffron-400" data-sig-step>
                ۰۱
              </span>
              <span className="relative h-px w-28 bg-rice-50/15">
                <span data-sig-bar className="absolute inset-0 origin-right bg-saffron-400" />
              </span>
              <span className="type-display text-lg">۰۳</span>
              <span className="ms-2">مواد اصلی؛ اسکرول کنید</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
