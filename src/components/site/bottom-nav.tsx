"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Home, UtensilsCrossed, MapPin, BookOpen, MessageCircle } from "lucide-react";
import { navItems, isActive } from "@/lib/nav";
import { cn } from "@/lib/utils";

const icons = {
  home: Home,
  menu: UtensilsCrossed,
  branches: MapPin,
  about: BookOpen,
  contact: MessageCircle,
};

/** App-style tab bar, mobile only */
export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="منوی پایین"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-rice-50/10 bg-jangal-950/90 backdrop-blur-xl md:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-md grid-cols-5 px-2">
        {navItems.map((item) => {
          const Icon = icons[item.icon];
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href} className="relative">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-full flex-col items-center justify-center gap-1 text-[0.7rem] transition-colors duration-200",
                  active ? "text-saffron-400" : "text-rice-100/55",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute top-2 h-8 w-12 rounded-full bg-saffron-500/15"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  />
                )}
                <Icon className="relative size-5" strokeWidth={active ? 2.4 : 1.8} aria-hidden />
                <span className="relative">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
