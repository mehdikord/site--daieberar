"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Clock, Plus, Users } from "lucide-react";
import { toast } from "sonner";
import { categories, dishes, signatureDish, type CategoryId, type Dish } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { OrderProvider, useOrder } from "./order-context";
import { QtyStepper } from "./qty-stepper";
import { DishSheet } from "./dish-sheet";
import { OrderTray } from "./order-tray";

export function MenuBrowser() {
  return (
    <OrderProvider>
      <MenuContent />
      <OrderTray />
    </OrderProvider>
  );
}

function MenuContent() {
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const [openDish, setOpenDish] = useState<Dish | null>(null);
  // The signature dish already has the featured card above, so it is listed only under its own category.
  const visible = filter === "all" ? dishes.filter((d) => !d.signature) : dishes.filter((d) => d.category === filter);

  return (
    <>
      <FeaturedDish onOpen={() => setOpenDish(signatureDish)} />

      <div className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-20 mt-14 border-y border-jangal-900/[0.07] bg-rice-100/85 backdrop-blur-xl md:top-20 md:mt-20">
        <div role="tablist" aria-label="دسته‌بندی غذاها" className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 md:px-8">
          {categories.map((c) => {
            const active = filter === c.id;
            const n = c.id === "all" ? dishes.length : dishes.filter((d) => d.category === c.id).length;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(c.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200",
                  active ? "text-jangal-900" : "text-jangal-900/60 hover:text-jangal-900",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="menu-chip"
                    className="absolute inset-0 rounded-full bg-saffron-500"
                    transition={{ type: "spring", stiffness: 480, damping: 36 }}
                  />
                )}
                <span className="relative">
                  {c.label} <span className="text-xs opacity-60">{n.toLocaleString("fa-IR")}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mx-auto max-w-7xl px-5 pt-10 pb-16 md:px-8 md:pt-16 md:pb-28">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((dish, i) => (
            <motion.li
              key={dish.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <DishRow dish={dish} flip={i % 2 === 1} onOpen={() => setOpenDish(dish)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <DishSheet dish={openDish} onOpenChange={(o) => !o && setOpenDish(null)} />
    </>
  );
}

function AddControl({ dish, tone = "light" }: { dish: Dish; tone?: "light" | "dark" }) {
  const { qtyOf, add, setQty } = useOrder();
  const qty = qtyOf(dish.slug);

  if (qty > 0) {
    return (
      <QtyStepper
        value={qty}
        onChange={(n) => setQty(dish.slug, n)}
        label={dish.name}
        tone={tone}
        className={cn("rounded-full p-1", tone === "dark" ? "bg-rice-50/10" : "bg-card ring-1 ring-jangal-900/10")}
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => {
        add(dish.slug);
        toast.success(`${dish.name} به سفارش اضافه شد`);
      }}
      className="flex h-11 items-center gap-2 rounded-full bg-saffron-500 ps-4 pe-5 text-sm font-bold text-jangal-900 transition-transform duration-150 active:scale-95"
    >
      <Plus className="size-4" aria-hidden />
      افزودن
    </button>
  );
}

function FeaturedDish({ onOpen }: { onOpen: () => void }) {
  const dish = signatureDish;
  return (
    <div className="mx-auto -mt-28 max-w-7xl px-3 md:-mt-40 md:px-8">
      <article className="grain grid overflow-hidden rounded-[2rem] bg-jangal-800 text-rice-50 shadow-[0_40px_90px_-40px_rgb(8_32_26/0.8)] md:grid-cols-[1.1fr_1fr] md:rounded-[2.5rem]">
        <button
          type="button"
          onClick={onOpen}
          className="group relative aspect-[4/3] overflow-hidden md:order-last md:aspect-auto md:min-h-[440px]"
          aria-label={`جزئیات ${dish.name}`}
        >
          <Image
            src={dish.image}
            alt={dish.imageAlt}
            fill
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
            quality={80}
            className="object-cover transition-transform duration-700 ease-out-quint group-hover:scale-[1.03]"
          />
        </button>
        <div className="relative z-10 flex flex-col justify-center p-7 md:p-12">
          <span className="w-fit rounded-full bg-zereshk-500 px-3 py-1 text-xs font-bold">{dish.badge}</span>
          <h2 id={dish.slug} className="type-display mt-4 scroll-mt-40 text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] text-saffron-500">
            {dish.name}
          </h2>
          <p className="mt-4 max-w-md text-base leading-8 text-rice-100/80">{dish.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="type-display me-2 text-3xl">{formatPrice(dish.price)}</span>
            <AddControl dish={dish} tone="dark" />
            <button
              type="button"
              onClick={onOpen}
              className="h-11 rounded-full border border-rice-50/20 px-5 text-sm text-rice-50 transition-colors hover:border-saffron-400"
            >
              مواد و جزئیات
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

function DishRow({ dish, flip, onOpen }: { dish: Dish; flip: boolean; onOpen: () => void }) {
  const reduce = useReducedMotion();
  return (
    <article
      id={dish.signature ? undefined : dish.slug}
      className="grid scroll-mt-40 items-center gap-5 border-b border-jangal-900/10 py-8 last:border-0 md:grid-cols-2 md:gap-16 md:py-14"
    >
      <motion.button
        type="button"
        onClick={onOpen}
        aria-label={`جزئیات ${dish.name}`}
        className={cn("group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] md:aspect-[5/4] md:rounded-[2.25rem]", flip && "md:order-last")}
        initial={reduce ? false : { clipPath: "inset(10% 10% 10% 10% round 2rem)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0rem)" }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={dish.image}
          alt={dish.imageAlt}
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]"
        />
        {dish.badge && (
          <span className="absolute top-4 right-4 rounded-full bg-zereshk-500 px-3 py-1 text-xs font-bold text-rice-50">{dish.badge}</span>
        )}
      </motion.button>

      <div className="md:max-w-lg">
        <h2 className="type-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] text-jangal-900">
          <button type="button" onClick={onOpen} className="text-start">
            {dish.name}
          </button>
        </h2>
        <p className="mt-2 text-base leading-8 text-foreground/75 md:text-lg">{dish.short}</p>
        <p className="mt-3 hidden text-[0.95rem] leading-8 text-muted-foreground md:line-clamp-3">{dish.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2 text-xs text-jangal-900/80" aria-label="مشخصات">
          <li className="flex items-center gap-1.5 rounded-full bg-jangal-900/[0.06] px-3 py-1.5">
            <Users className="size-3.5 text-saffron-600" aria-hidden />
            {dish.serves}
          </li>
          <li className="flex items-center gap-1.5 rounded-full bg-jangal-900/[0.06] px-3 py-1.5">
            <Clock className="size-3.5 text-saffron-600" aria-hidden />
            {dish.cookTime}
          </li>
        </ul>

        <div className="mt-6 flex items-center justify-between gap-4 md:justify-start md:gap-6">
          <span className="type-display text-2xl text-jangal-900 md:text-3xl">{formatPrice(dish.price)}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpen}
              className="hidden h-11 rounded-full border border-jangal-900/15 px-5 text-sm font-semibold text-jangal-900 transition-colors hover:border-jangal-900 sm:block"
            >
              جزئیات
            </button>
            <AddControl dish={dish} />
          </div>
        </div>
      </div>
    </article>
  );
}
