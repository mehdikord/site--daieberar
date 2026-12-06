"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Flame, UtensilsCrossed } from "lucide-react";
import CircularText from "@/components/reactbits/CircularText";
import { Embers } from "./embers";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Pt = [number, number];
const SEGMENTS = 18;

/**
 * Builds a two-centred pointed Persian arch as a polygon, plus the matching
 * full-screen rectangle with the same number of points, so GSAP can morph one
 * into the other.
 */
function archGeometry(w: number, h: number, mobile: boolean) {
  const hw = mobile ? w * 0.42 : Math.min(w * 0.17, 330);
  const C = w / 2;
  const L = C - hw;
  const R = C + hw;
  const top = mobile ? h * 0.2 : h * 0.15;
  const bottom = h;
  const ah = hw * 1.18; // height of the arch head above the springline
  const k = (ah * ah - hw * hw) / (2 * hw);
  const r = hw + k;
  const S = top + ah;
  const thetaApex = Math.acos(-k / r);

  const left = (i: number): Pt => {
    const th = Math.PI - (Math.PI - thetaApex) * (i / SEGMENTS);
    return [C + k + r * Math.cos(th), S - r * Math.sin(th)];
  };
  const arch: Pt[] = [[L, bottom]];
  const full: Pt[] = [[0, h]];
  for (let i = 0; i <= SEGMENTS; i++) {
    arch.push(left(i));
    full.push([(w / 2) * (i / SEGMENTS), 0]);
  }
  for (let i = SEGMENTS - 1; i >= 0; i--) {
    const [x, y] = left(i);
    arch.push([2 * C - x, y]);
    full.push([w - (w / 2) * (i / SEGMENTS), 0]);
  }
  arch.push([R, bottom]);
  full.push([w, h]);

  const toPolygon = (pts: Pt[]) =>
    `polygon(${pts.map(([x, y]) => `${((x / w) * 100).toFixed(3)}% ${((y / h) * 100).toFixed(3)}%`).join(", ")})`;

  const o = 14; // decorative outline, offset outside the arch
  const outline = `M${L - o},${bottom} V${S} ${arch
    .slice(1, -1)
    .map(([x, y]) => {
      const nx = x < C ? x - o * ((C - x) / hw) : x + o * ((x - C) / hw);
      return `L${nx.toFixed(1)},${(y - o).toFixed(1)}`;
    })
    .join(" ")} L${R + o},${S} V${bottom}`;

  return { arch: toPolygon(arch), full: toPolygon(full), outline };
}

const storyLines = [
  "زغالِ سرخ،",
  "گوشتِ تازه‌ی همون روز،",
  "و دستپختی که ۳۷ ساله همونه.",
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const frame = q("[data-frame]")[0] as HTMLElement;
      const outlinePath = el.querySelector<SVGPathElement>(
        "[data-outline] path",
      )!;
      const outlineSvg = el.querySelector<SVGSVGElement>("[data-outline]")!;
      const lines = q("[data-line]");
      const mm = gsap.matchMedia();

      ScrollTrigger.config({ ignoreMobileResize: true });

      mm.add(
        {
          mobile: "(max-width: 767px)",
          desktop: "(min-width: 768px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { mobile, reduce } = ctx.conditions as {
            mobile: boolean;
            reduce: boolean;
          };
          const geo = () =>
            archGeometry(window.innerWidth, window.innerHeight, mobile);
          const syncOutline = () => {
            outlineSvg.setAttribute(
              "viewBox",
              `0 0 ${window.innerWidth} ${window.innerHeight}`,
            );
            outlinePath.setAttribute("d", geo().outline);
          };
          syncOutline();
          gsap.set(frame, { visibility: "visible", clipPath: geo().arch });

          if (reduce) {
            gsap.set(frame, { clipPath: geo().full });
            gsap.set(q("[data-title], [data-meta], [data-outline], [data-portrait]"), {
              autoAlpha: 0,
            });
            gsap.set(q("[data-shade]"), { opacity: 1 });
            gsap.set([...lines, ...q("[data-cta]")], {
              autoAlpha: 1,
              yPercent: 0,
            });
            return;
          }

          // Page-load sequence: the arch rises like a door opening onto the grill.
          const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
          intro
            .fromTo(
              q("[data-reveal]"),
              { clipPath: "inset(100% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.5,
                ease: "power4.inOut",
              },
            )
            .from(
              q("[data-zoom]"),
              { scale: 1.25, duration: 2.2, ease: "power2.out" },
              0,
            )
            .fromTo(
              outlinePath,
              { strokeDasharray: 4000, strokeDashoffset: 4000 },
              { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut" },
              0.3,
            )
            .from(
              q("[data-title-in]"),
              { yPercent: 60, autoAlpha: 0, duration: 1.2 },
              0.7,
            )
            .from(
              q("[data-meta]"),
              { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.12 },
              1,
            );

          // Scroll story: the arch opens to the full frame, then the lines arrive.
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: () => `+=${window.innerHeight * (mobile ? 2.4 : 3)}`,
              pin: true,
              scrub: 0.9,
              invalidateOnRefresh: true,
              onRefresh: (self) => {
                syncOutline();
                if (self.progress === 0)
                  gsap.set(frame, { clipPath: geo().arch });
              },
            },
          });

          tl.fromTo(
            frame,
            { clipPath: () => geo().arch },
            { clipPath: () => geo().full, duration: 1, ease: "power2.inOut" },
            0,
          )
            .fromTo(
              q("[data-img]"),
              { scale: 1.15 },
              { scale: 1, duration: 1.4 },
              0,
            )
            // As the arch widens, Daei's portrait dissolves into the koobideh on the coals.
            .fromTo(
              q("[data-portrait]"),
              { autoAlpha: 1, filter: "blur(0px)" },
              {
                autoAlpha: 0,
                filter: "blur(6px)",
                duration: 0.5,
                ease: "power1.inOut",
              },
              0.08,
            )
            .to(
              q("[data-outline]"),
              {
                autoAlpha: 0,
                scale: 1.08,
                transformOrigin: "50% 100%",
                duration: 0.4,
              },
              0,
            )
            .to(
              q("[data-title]"),
              {
                scale: 1.45,
                autoAlpha: 0,
                filter: "blur(10px)",
                duration: 0.65,
                ease: "power1.in",
              },
              0.05,
            )
            .to(q("[data-meta]"), { autoAlpha: 0, y: -24, duration: 0.35 }, 0)
            .to(q("[data-shade]"), { opacity: 1, duration: 0.8 }, 0.45);

          lines.forEach((line, i) => {
            const at = 1.1 + i * 0.55;
            tl.fromTo(
              line,
              { autoAlpha: 0, yPercent: 70 },
              { autoAlpha: 1, yPercent: 0, duration: 0.45, ease: "power2.out" },
              at,
            );
            if (i > 0)
              tl.to(lines[i - 1], { opacity: 0.38, duration: 0.3 }, at);
          });
          tl.to(lines[lines.length - 1], { opacity: 1, duration: 0.1 }, ">")
            .fromTo(
              q("[data-cta]"),
              { autoAlpha: 0, y: 30 },
              { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" },
              ">-0.05",
            )
            .to({}, { duration: 0.35 });
        },
      );
    },
    { scope: root },
  );

  return (
    // The wrapper keeps GSAP's pin-spacer inside a node React owns, so client navigation can
    // still insert siblings next to the hero without hitting a moved DOM node.
    <div>
      <section
        ref={root}
        aria-label="دایی برار"
        className="grain relative h-svh min-h-[560px] overflow-hidden bg-jangal-900 text-rice-50"
      >
        <div className="girih absolute inset-0 opacity-70" aria-hidden />

        {/* The arch-framed grill photo. Clip path is set and animated by GSAP. */}
        <div
          data-frame
          className="invisible absolute inset-0 z-10 will-change-[clip-path]"
        >
          <div data-reveal className="absolute inset-0">
            <div data-zoom className="absolute inset-0">
              {/* Revealed once the arch opens: koobideh over the coals. */}
              <div data-img className="absolute inset-0">
                <Image
                  src="/images/koobideh-grill.jpg"
                  alt="سیخ‌های کباب کوبیده روی منقل زغالی، با دود و آتش"
                  fill
                  loading="eager"
                  sizes="100vw"
                  quality={80}
                  className="object-cover object-[50%_52%]"
                />
              </div>
              {/* First frame inside the arch: Daei himself, welcoming guests. Sized to the
                  arch (not the viewport) so his face and the dish both fit, with feathered
                  sides so the box edge never shows while the arch widens and he fades out. */}
              <div
                data-portrait
                className="absolute top-[20%] bottom-0 left-1/2 w-[98%] -translate-x-1/2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] md:top-[15%] md:w-[min(40%,766px)]"
              >
                <Image
                  src="/main/daie1.webp"
                  alt="دایی برار با لبخند، ظرفی از غذا و سبزی خوردن را جلوی رستوران تعارف می‌کند"
                  fill
                  preload
                  sizes="(min-width: 768px) 40vw, 100vw"
                  quality={80}
                  className="object-cover object-[50%_30%]"
                />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-jangal-950/85 via-jangal-950/10 to-jangal-950/30" />
            <div
              data-shade
              className="absolute inset-0 bg-jangal-950/65 opacity-0"
            />
          </div>
        </div>

        <svg
          data-outline
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 size-full"
          preserveAspectRatio="none"
        >
          <path
            fill="none"
            stroke="#f2a81d"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </svg>

        {/* Brand title sitting on the arch threshold */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[7svh] z-20 flex justify-center md:bottom-[5svh]">
          <div data-title className="will-change-transform">
            <h1
              data-title-in
              className="type-display text-center text-[clamp(5.5rem,24vw,15rem)] leading-[0.95] text-saffron-500 drop-shadow-[0_8px_40px_rgb(8_32_26/0.6)]"
            >
              دایی برار
            </h1>
          </div>
        </div>

        {/* Side meta (desktop) / top meta (mobile) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto flex h-full max-w-7xl px-5 md:px-8">
          <div
            data-meta
            className="pointer-events-auto absolute inset-x-5 top-[calc(4.5rem+env(safe-area-inset-top))] text-center md:inset-x-auto md:top-[38%] md:right-8 md:max-w-[13rem] md:text-right lg:max-w-[15rem]"
          >
            <p className="type-display text-xl text-rice-50 md:text-2xl md:leading-[1.35] lg:text-3xl">
              <span className="md:whitespace-nowrap">تجربه‌ای فراموش‌نشدنی</span>{" "}
              <br className="hidden md:block" />
              <span className="md:text-saffron-400">از گرگان</span>
            </p>
            <p className="mt-2 hidden text-sm leading-7 text-rice-100/70 md:block">
              دو شعبه در گرگان. منقلِ زغالی، قرمه‌ی گوشتِ مخصوص و ارسال رایگان تا
              درِ خونه.
            </p>
          </div>

          <div
            data-meta
            className="pointer-events-auto absolute top-[38%] left-8 hidden md:block"
          >
            <CircularText
              text="DAEI BARAR * GORGAN * SINCE 1989 * "
              size={150}
              fontSize={13}
              color="#f6bd45"
              spinDuration={24}
              onHover="slowDown"
            >
              <Flame className="size-7 text-saffron-500" aria-hidden />
            </CircularText>
          </div>

          <div
            data-meta
            className="absolute bottom-8 left-8 hidden flex-col items-center gap-2 text-xs text-rice-100/60 md:flex"
          >
            <span>اسکرول کنید</span>
            <span className="relative h-10 w-px overflow-hidden bg-rice-50/15">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-hint_1.8s_ease-in-out_infinite] bg-saffron-500" />
            </span>
          </div>
        </div>

        {/* Story lines, revealed by scroll */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
          <div className="max-w-4xl">
            {storyLines.map((line) => (
              <p
                key={line}
                data-line
                className="type-display invisible text-[clamp(2.4rem,7.4vw,5.8rem)] leading-[1.2] text-rice-50 opacity-0"
              >
                {line}
              </p>
            ))}
          </div>
          <div
            data-cta
            className="invisible mt-10 flex flex-col items-center gap-3 opacity-0 sm:flex-row"
          >
            <Link
              href="/menu"
              className="flex items-center gap-2 rounded-full bg-saffron-500 px-7 py-3.5 text-base font-bold text-jangal-900 transition-transform duration-150 active:scale-[0.97]"
            >
              <UtensilsCrossed className="size-5" aria-hidden />
              دیدن منوی دایی
            </Link>
            <a
              href="#signature"
              className="rounded-full border border-rice-50/30 px-7 py-3.5 text-base text-rice-50 backdrop-blur-sm transition-colors hover:border-saffron-400 hover:text-saffron-300"
            >
              قرمه گوشتِ معروف
            </a>
          </div>
        </div>

        <Embers className="pointer-events-none absolute inset-0 z-30 size-full" />
      </section>
    </div>
  );
}
