"use client";

import CountUp from "@/components/reactbits/CountUp";

const stats = [
  { value: 37, label: "سال پشت منقل" },
  { value: 2, label: "شعبه در گرگان" },
  { value: 400, label: "پرس غذا در روز" },
  { value: 6, label: "ساعت صبح، خرید گوشت" },
];

export function Stats() {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="border-t border-rice-50/15 pt-5">
          <dt className="sr-only">{s.label}</dt>
          <dd className="type-display text-[clamp(3rem,7vw,5rem)] leading-none text-saffron-500">
            <CountUp to={s.value} duration={1.6} persianDigits />
          </dd>
          <dd aria-hidden className="mt-2 text-sm text-rice-100/70">
            {s.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
