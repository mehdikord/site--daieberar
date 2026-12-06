"use client";

import { useSyncExternalStore } from "react";
import type { Branch } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Current time in Tehran: minutes since midnight and weekday with Saturday = 0 */
function tehranNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tehran",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const order = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
  return { day: order.indexOf(get("weekday")), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function getStatus(branch: Branch): "open" | "closed" {
  const { day, minutes } = tehranNow();
  const windows = branch.schedule[day] ?? [];
  return windows.some(([s, e]) => minutes >= s && minutes < e) ? "open" : "closed";
}

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};

export function OpenStatus({ branch, className }: { branch: Branch; className?: string }) {
  const status = useSyncExternalStore(
    subscribe,
    () => getStatus(branch),
    () => null,
  );

  if (!status) return <span className={cn("inline-block h-7 w-24", className)} aria-hidden />;

  const open = status === "open";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold",
        open ? "bg-emerald-500/15 text-emerald-700" : "bg-zereshk-500/10 text-zereshk-600",
        className,
      )}
    >
      <span className="relative flex size-2">
        {open && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />}
        <span className={cn("relative size-2 rounded-full", open ? "bg-emerald-500" : "bg-zereshk-500")} />
      </span>
      {open ? "الان باز است" : "الان بسته است"}
    </span>
  );
}
