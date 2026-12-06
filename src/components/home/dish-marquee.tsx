"use client";

import ScrollVelocity from "@/components/reactbits/ScrollVelocity";
import { dishes } from "@/lib/data";

/** Dish names drifting with scroll velocity, a band between the hero and the menu */
export function DishMarquee() {
  const line = dishes.map((d) => d.name).join("   ✦   ");
  return (
    <div aria-hidden className="overflow-hidden border-y border-saffron-500/15 bg-jangal-950 py-5 md:py-7" dir="ltr">
      <ScrollVelocity
        texts={[<span key="a" dir="rtl">{line}</span>, <span key="b" dir="rtl">{line}</span>]}
        velocity={40}
        numCopies={4}
        className="type-display px-6"
        fontSize="clamp(1.8rem, 4.4vw, 3.6rem)"
        color="#f2a81d"
        outlineAlternate
        separator="✦"
        gap={24}
      />
    </div>
  );
}
