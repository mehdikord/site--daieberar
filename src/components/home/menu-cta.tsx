"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { UtensilsCrossed } from "lucide-react";
import Magnet from "@/components/reactbits/Magnet";
import { dishes } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function MenuCta() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-cta-bg]",
          { yPercent: -10 },
          { yPercent: 10, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="menu-cta-title" className="relative isolate overflow-hidden bg-jangal-950 text-rice-50">
      <div data-cta-bg className="absolute -inset-y-[12%] inset-x-0 -z-10">
        <Image src="/images/skewers-raw.jpg" alt="" fill sizes="100vw" className="object-cover opacity-60" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-l from-jangal-950/95 via-jangal-950/70 to-jangal-950/30" />

      <div className="mx-auto flex min-h-[78svh] max-w-7xl flex-col justify-center px-5 py-24 md:min-h-[86svh] md:px-8">
        <h2 id="menu-cta-title" className="type-display max-w-3xl text-[clamp(2.6rem,7vw,5.6rem)] leading-[1.08] text-balance">
          منوی ما کوتاهه؛ <br className="hidden sm:block" />
          چون هر غذاش رو سال‌ها تمرین کردیم.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-8 text-rice-100/75 md:text-lg md:leading-9">
          {dishes.length.toLocaleString("fa-IR")} غذا، با قیمت، مواد و توضیح کامل. ببینید، انتخاب کنید و با یه تماس سفارش بدید.
        </p>
        <div className="mt-10 w-fit">
          <Magnet padding={80} magnetStrength={4}>
            <Link
              href="/menu"
              className="flex items-center gap-3 rounded-full bg-saffron-500 py-4 ps-6 pe-4 text-lg font-bold text-jangal-900 shadow-[0_18px_40px_-14px_rgb(242_168_29/0.7)] transition-colors hover:bg-saffron-400"
            >
              ورود به منوی کامل
              <span className="grid size-10 place-items-center rounded-full bg-jangal-900 text-saffron-400">
                <UtensilsCrossed className="size-5" aria-hidden />
              </span>
            </Link>
          </Magnet>
        </div>
      </div>
    </section>
  );
}
