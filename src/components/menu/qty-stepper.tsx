"use client";

import { Minus, Plus } from "lucide-react";
import { toFaDigits } from "@/lib/format";
import { cn } from "@/lib/utils";

export function QtyStepper({
  value,
  onChange,
  label,
  tone = "light",
  className,
}: {
  value: number;
  onChange: (next: number) => void;
  label: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const btn = cn(
    "grid size-9 place-items-center rounded-full transition-[background-color,transform] duration-150 active:scale-90",
    tone === "dark" ? "bg-rice-50/10 text-rice-50 hover:bg-rice-50/20" : "bg-jangal-900/[0.07] text-jangal-900 hover:bg-jangal-900/[0.12]",
  );
  return (
    <div role="group" aria-label={`تعداد ${label}`} className={cn("flex items-center gap-1", className)}>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} aria-label={`یکی بیشتر از ${label}`}>
        <Plus className="size-4" aria-hidden />
      </button>
      <output aria-live="polite" className="w-8 text-center text-base font-bold tabular-nums">
        {toFaDigits(value)}
      </output>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} aria-label={`یکی کمتر از ${label}`}>
        <Minus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
