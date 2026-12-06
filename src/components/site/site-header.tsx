"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { Logo } from "./logo";
import { navItems, isActive } from "@/lib/nav";
import { contact } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        scrolled
          ? "bg-jangal-950/95 shadow-[0_1px_0_rgb(242_168_29/0.12)] backdrop-blur-xl"
          : "bg-gradient-to-b from-jangal-950/70 to-transparent",
      )}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:h-20 md:px-8">
        <Link href="/" aria-label="دایی برار، صفحه‌ی اصلی" className="rounded-lg">
          <Logo className="md:hidden" compact />
          <Logo className="hidden md:flex" />
        </Link>

        <nav aria-label="منوی اصلی" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-rice-50/10 bg-jangal-900/50 p-1.5 backdrop-blur-md">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-4 py-2 text-sm transition-colors duration-200",
                      active
                        ? "bg-saffron-500 font-semibold text-jangal-900"
                        : "text-rice-100/80 hover:bg-rice-50/10 hover:text-rice-50",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={`tel:${contact.phone}`}
          className="flex items-center gap-2 rounded-full bg-saffron-500 px-3 py-2.5 text-sm font-semibold text-jangal-900 transition-transform duration-150 active:scale-[0.97] md:px-5"
        >
          <Phone className="size-4" aria-hidden />
          <span className="hidden sm:inline">سفارش تلفنی</span>
          <span className="sr-only sm:hidden">تماس برای سفارش</span>
        </a>
      </div>
    </header>
  );
}
