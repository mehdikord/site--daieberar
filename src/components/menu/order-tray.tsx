"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Copy, Phone, ShoppingBag, Trash2, Bike } from "lucide-react";
import { toast } from "sonner";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { contact } from "@/lib/data";
import { formatPrice, toFaDigits } from "@/lib/format";
import { useOrder } from "./order-context";
import { QtyStepper } from "./qty-stepper";

export function OrderTray() {
  const { items, count, total, setQty, clear } = useOrder();
  const [open, setOpen] = useState(false);

  const orderText = [
    "سفارش از سایت دایی برار:",
    ...items.map(({ dish, qty }) => `${toFaDigits(qty)} پرس ${dish.name}`),
    `جمع: ${formatPrice(total)}`,
  ].join("\n");

  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      toast.success("متن سفارش کپی شد؛ می‌تونید توی تلگرام یا اینستاگرام برامون بفرستید");
    } catch {
      toast.error("کپی انجام نشد. متن سفارش رو دستی انتخاب کنید.");
    }
  };

  return (
    <>
      <AnimatePresence>
        {count > 0 && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-lg md:bottom-6"
          >
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex w-full items-center gap-3 rounded-full bg-jangal-900 p-2 ps-2 pe-5 text-rice-50 shadow-[0_18px_50px_-12px_rgb(8_32_26/0.7)] transition-transform duration-150 active:scale-[0.98]"
            >
              <span className="relative grid size-11 place-items-center rounded-full bg-saffron-500 text-jangal-900">
                <ShoppingBag className="size-5" aria-hidden />
                <motion.span
                  key={count}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -left-1 grid min-w-5 place-items-center rounded-full bg-zereshk-500 px-1 text-[0.68rem] font-bold text-rice-50"
                >
                  {toFaDigits(count)}
                </motion.span>
              </span>
              <span className="flex-1 text-start text-sm font-semibold">مشاهده‌ی سفارش</span>
              <span className="text-sm font-bold text-saffron-400">{formatPrice(total)}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Drawer open={open && count > 0} onOpenChange={setOpen} showSwipeHandle>
        <DrawerContent className="mx-auto max-w-xl border-0 bg-rice-50 data-[swipe-direction=down]:rounded-t-[1.75rem] [--drawer-bleed-background:var(--color-rice-50)]">
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex items-start justify-between px-6 pt-4">
              <div>
                <DrawerTitle className="type-display text-3xl text-jangal-900">سفارش شما</DrawerTitle>
                <DrawerDescription className="mt-1 text-start text-sm text-muted-foreground">
                  سفارش آنلاین نداریم؛ با یه تماس یا پیام ثبتش کنید.
                </DrawerDescription>
              </div>
              <button
                type="button"
                onClick={() => {
                  clear();
                  setOpen(false);
                }}
                className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs whitespace-nowrap text-zereshk-600 hover:bg-zereshk-500/10"
              >
                <Trash2 className="size-4" aria-hidden />
                خالی کردن
              </button>
            </div>

            <ul className="mt-4 min-h-0 flex-1 divide-y divide-jangal-900/10 overflow-y-auto px-6">
              {items.map(({ dish, qty }) => (
                <li key={dish.slug} className="flex items-center gap-4 py-4">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl">
                    <Image src={dish.image} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="type-display truncate text-lg text-jangal-900">{dish.name}</p>
                    <p className="text-sm text-muted-foreground">{formatPrice(dish.price * qty)}</p>
                  </div>
                  <QtyStepper value={qty} onChange={(n) => setQty(dish.slug, n)} label={dish.name} />
                </li>
              ))}
            </ul>

            <div className="pb-safe border-t border-jangal-900/10 px-6 pt-4 md:pb-5">
              <p className="flex items-center gap-2 text-sm text-emerald-700">
                <Bike className="size-4" aria-hidden />
                ارسال در گرگان رایگانه
              </p>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-muted-foreground">جمع کل</span>
                <span className="type-display text-2xl text-jangal-900">{formatPrice(total)}</span>
              </div>
              <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
                <a
                  href={`tel:${contact.mobile}`}
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-saffron-500 font-bold text-jangal-900 transition-transform duration-150 active:scale-[0.98]"
                >
                  <Phone className="size-5" aria-hidden />
                  تماس و ثبت سفارش
                </a>
                <button
                  type="button"
                  onClick={copyOrder}
                  className="flex h-12 items-center gap-2 rounded-full border border-jangal-900/15 px-4 text-sm font-semibold text-jangal-900"
                >
                  <Copy className="size-4" aria-hidden />
                  کپی متن
                </button>
              </div>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
