"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { timeline } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** History of Daei Barar. The saffron line fills as the reader moves through the years. */
export function Timeline() {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-progress]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.4 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-year-item]").forEach((item) => {
          ScrollTrigger.create({
            trigger: item,
            start: "top 68%",
            onEnter: () => item.classList.add("is-reached"),
            onLeaveBack: () => item.classList.remove("is-reached"),
          });
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray<HTMLElement>("[data-year-item]").forEach((item) => item.classList.add("is-reached"));
      });
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="relative ms-3 md:ms-0">
      <span aria-hidden className="absolute top-2 bottom-2 start-0 w-px bg-jangal-900/15 md:start-[9.5rem]" />
      <span
        aria-hidden
        data-progress
        className="absolute top-2 bottom-2 start-0 w-[3px] origin-top -translate-x-px rounded-full bg-saffron-500 md:start-[9.5rem] rtl:translate-x-px"
      />
      {timeline.map((t) => (
        <li
          key={t.year}
          data-year-item
          className="group relative grid gap-2 pb-14 ps-8 last:pb-0 md:grid-cols-[9.5rem_1fr] md:gap-0 md:ps-0"
        >
          <span
            aria-hidden
            className="absolute top-2.5 start-0 size-3.5 -translate-x-[45%] rounded-full border-2 border-jangal-900/25 bg-rice-100 transition-colors duration-500 group-[.is-reached]:border-saffron-500 group-[.is-reached]:bg-saffron-500 md:start-[9.5rem] rtl:translate-x-[45%]"
          />
          <p className="type-display text-4xl text-jangal-900/30 transition-colors duration-500 group-[.is-reached]:text-saffron-600 md:pe-10 md:text-5xl">
            {t.year}
          </p>
          <div className="md:ps-12">
            <h3 className="type-display text-2xl text-jangal-900 md:text-3xl">{t.title}</h3>
            <p className="mt-2 max-w-xl leading-8 text-muted-foreground">{t.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
