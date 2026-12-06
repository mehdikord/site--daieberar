import type { Metadata } from "next";
import { Bike, Clock, Phone } from "lucide-react";
import { MenuBrowser } from "@/components/menu/menu-browser";
import { contact } from "@/lib/data";

export const metadata: Metadata = {
  title: "منوی رستوران",
  description: "منوی کامل دایی برار با قیمت و توضیح: قرمه گوشت مخصوص، چلو کباب کوبیده، چلو جوجه کباب، چلو اکبر جوجه و ته‌چین گوشت.",
};

export default function MenuPage() {
  return (
    <div className="bg-rice-100">
      <header className="girih bg-jangal-900 px-5 pt-[calc(6.5rem+env(safe-area-inset-top))] pb-40 text-rice-50 md:px-8 md:pt-40 md:pb-56">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h1 className="type-display text-[clamp(3rem,9vw,6.5rem)] leading-none text-rice-50">منوی دایی برار</h1>
            <p className="mt-5 text-base leading-8 text-rice-100/70 md:text-lg md:leading-9">
              پنج غذا که سال‌ها روشون کار کردیم. روی هر غذا بزنید تا مواد و جزئیاتش رو ببینید، به سفارش اضافه‌ش کنید و با یه تماس ثبتش کنید.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 text-sm text-rice-100/85 md:flex-col md:items-end md:gap-3">
            <li className="flex items-center gap-2 rounded-full bg-rice-50/[0.07] px-4 py-2">
              <Bike className="size-4 text-saffron-400" aria-hidden />
              ارسال رایگان در کل گرگان
            </li>
            <li className="flex items-center gap-2 rounded-full bg-rice-50/[0.07] px-4 py-2">
              <Clock className="size-4 text-saffron-400" aria-hidden />
              ناهار ۱۲ تا ۱۶، شام ۱۹ تا ۲۳:۳۰
            </li>
            <li>
              <a href={`tel:${contact.mobile}`} className="flex items-center gap-2 rounded-full bg-rice-50/[0.07] px-4 py-2 transition-colors hover:bg-rice-50/15">
                <Phone className="size-4 text-saffron-400" aria-hidden />
                <span dir="ltr">{contact.mobileDisplay}</span>
              </a>
            </li>
          </ul>
        </div>
      </header>
      <MenuBrowser />
    </div>
  );
}
