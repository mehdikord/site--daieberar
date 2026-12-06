"use client";

import { useState } from "react";
import Image from "next/image";
import { Clock, Scale, Users, X } from "lucide-react";
import { toast } from "sonner";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { useMediaQuery } from "@/hooks/use-media-query";
import type { Dish } from "@/lib/data";
import { formatPrice, toFaDigits } from "@/lib/format";
import { useOrder } from "./order-context";
import { QtyStepper } from "./qty-stepper";

export function DishSheet({ dish, onOpenChange }: { dish: Dish | null; onOpenChange: (open: boolean) => void }) {
  const desktop = useMediaQuery("(min-width: 768px)");

  return (
    <Drawer
      open={!!dish}
      onOpenChange={onOpenChange}
      swipeDirection={desktop ? "left" : "down"}
      showSwipeHandle={!desktop}
    >
      <DrawerContent className="border-0 bg-rice-50 text-foreground data-[swipe-axis=x]:sm:[--drawer-content-width:30rem] data-[swipe-direction=down]:rounded-t-[1.75rem] data-[swipe-direction=left]:rounded-r-[1.75rem] [--drawer-bleed-background:var(--color-rice-50)]">
        {dish && <DishSheetBody key={dish.slug} dish={dish} />}
      </DrawerContent>
    </Drawer>
  );
}

function DishSheetBody({ dish }: { dish: Dish }) {
  const { add } = useOrder();
  const [qty, setQty] = useState(1);

  const facts = [
    { Icon: Users, label: dish.serves },
    { Icon: Clock, label: dish.cookTime },
    { Icon: Scale, label: dish.weight },
  ];

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[5/4]">
          <Image src={dish.image} alt={dish.imageAlt} fill sizes="(min-width: 768px) 480px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-rice-50 via-transparent to-transparent" />
          <DrawerClose
            aria-label="بستن"
            className="absolute top-4 left-4 grid size-10 place-items-center rounded-full bg-jangal-950/60 text-rice-50 backdrop-blur transition-transform active:scale-90"
          >
            <X className="size-5" aria-hidden />
          </DrawerClose>
          {dish.badge && (
            <span className="absolute top-4 right-4 rounded-full bg-zereshk-500 px-3 py-1 text-xs font-bold text-rice-50">{dish.badge}</span>
          )}
        </div>

        <div className="relative -mt-6 px-6 pb-6">
          <DrawerTitle className="type-display text-[2.1rem] leading-tight text-jangal-900">{dish.name}</DrawerTitle>
          <p className="mt-1 text-lg font-bold text-saffron-600">{formatPrice(dish.price)}</p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="مشخصات">
            {facts.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-1.5 rounded-full bg-jangal-900/[0.06] px-3 py-1.5 text-xs text-jangal-900">
                <Icon className="size-3.5 text-saffron-600" aria-hidden />
                {label}
              </li>
            ))}
          </ul>

          <DrawerDescription className="mt-5 text-start text-[0.95rem] leading-8 text-foreground/80">{dish.description}</DrawerDescription>

          <h3 className="type-display mt-7 text-xl text-jangal-900">چه چیزهایی توشه</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {dish.ingredients.map((item) => (
              <li key={item} className="rounded-xl border border-jangal-900/10 bg-card px-3 py-2 text-sm text-jangal-900">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pb-safe flex items-center gap-3 border-t border-jangal-900/10 bg-rice-50 px-5 pt-4 md:pb-4">
        <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(30, n)))} label={dish.name} />
        <DrawerClose
          onClick={() => {
            add(dish.slug, qty);
            toast.success(`${toFaDigits(qty)} پرس ${dish.name} به سفارش اضافه شد`);
          }}
          className="flex h-12 min-w-0 flex-1 items-center justify-between gap-2 rounded-full bg-saffron-500 px-5 text-sm font-bold whitespace-nowrap text-jangal-900 transition-transform duration-150 active:scale-[0.98]"
        >
          <span>افزودن<span className="hidden sm:inline"> به سفارش</span></span>
          <span>{formatPrice(dish.price * qty)}</span>
        </DrawerClose>
      </div>
    </div>
  );
}
