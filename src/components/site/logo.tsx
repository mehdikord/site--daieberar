import { cn } from "@/lib/utils";

/** Mark: a pointed Persian arch with a flame inside it — the grill seen through a doorway */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 46" aria-hidden="true" className={cn("h-9 w-8", className)}>
      <path d="M2 45V22.5C2 11.5 10 5 20 1c10 4 18 10.5 18 21.5V45z" fill="currentColor" />
      <path
        d="M20 37.5c-5.6-2.4-7.2-7.6-3.6-13 .2 2.8 1.6 4.2 3 4.4-.6-3.6.8-7.2 4.2-9.6-.6 3.4.6 5.8 2.4 7.6 2.6 4.6.6 9.2-6 10.6z"
        className="fill-jangal-900"
      />
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="text-saffron-500" />
      <span className="flex flex-col leading-none">
        <span className="type-display text-[1.45rem] text-rice-50">دایی برار</span>
        {!compact && <span className="mt-1 text-[0.68rem] text-rice-100/60">کبابی گرگانی از ۱۳۶۸</span>}
      </span>
    </span>
  );
}
