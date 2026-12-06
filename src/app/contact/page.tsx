import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, Phone, Smartphone } from "lucide-react";
import { branches, contact } from "@/lib/data";
import { CallbackForm } from "@/components/contact/callback-form";
import { InstagramIcon, TelegramIcon } from "@/components/site/brand-icons";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "شماره تماس، اینستاگرام و تلگرام دایی برار، آدرس شعبه‌ها و فرم درخواست تماس برای سفارش و مجالس.",
};

const channels = [
  { href: `tel:${contact.phone}`, label: "تلفن رستوران", value: contact.phoneDisplay, Icon: Phone, note: "رزرو میز و سوال‌ها" },
  { href: `tel:${contact.mobile}`, label: "سفارش و مجالس", value: contact.mobileDisplay, Icon: Smartphone, note: "سفارش بیرون‌بر و ۲۰ پرس به بالا" },
  { href: contact.instagramUrl, label: "اینستاگرام", value: `@${contact.instagram}`, Icon: InstagramIcon, note: "منوی روز و عکس غذاها", external: true },
  { href: contact.telegramUrl, label: "تلگرام", value: `@${contact.telegram}`, Icon: TelegramIcon, note: "سفارش با پیام", external: true },
];

export default function ContactPage() {
  return (
    <div className="bg-rice-100">
      <header className="girih bg-jangal-900 px-5 pt-[calc(6.5rem+env(safe-area-inset-top))] pb-36 text-rice-50 md:px-8 md:pt-40 md:pb-48">
        <div className="mx-auto max-w-7xl">
          <h1 className="type-display text-[clamp(3rem,9vw,6.5rem)] leading-none">تماس با دایی برار</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-rice-100/70 md:text-lg md:leading-9">
            زنگ بزنید، پیام بدید یا شماره‌تون رو بذارید تا ما تماس بگیریم. برای مهمونی و مراسم هم از همین‌جا شروع کنید.
          </p>
        </div>
      </header>

      <div className="mx-auto -mt-24 grid max-w-7xl items-start gap-6 px-3 pb-20 md:-mt-32 md:grid-cols-[1.1fr_1fr] md:gap-8 md:px-8 md:pb-28">
        <section aria-labelledby="channels-title" className="space-y-6">
          <h2 id="channels-title" className="sr-only">
            راه‌های ارتباطی
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {channels.map(({ href, label, value, Icon, note, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full items-center gap-4 rounded-[1.5rem] bg-card p-4 sm:flex-col sm:items-start sm:gap-5 sm:rounded-[1.75rem] sm:p-6 shadow-[0_1px_0_rgb(16_35_29/0.06),0_24px_60px_-40px_rgb(16_35_29/0.5)] ring-1 ring-jangal-900/[0.06] transition-transform duration-200 active:scale-[0.98]"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-jangal-900 text-saffron-400 transition-colors group-hover:bg-saffron-500 group-hover:text-jangal-900">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted-foreground">{label}</span>
                    <span dir="ltr" className="type-display mt-1 block truncate text-end text-xl text-jangal-900 sm:text-2xl">
                      {value}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">{note}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="rounded-[1.75rem] bg-jangal-900 p-6 text-rice-50 md:p-8">
            <h2 className="type-display text-2xl">آدرس شعبه‌ها</h2>
            <ul className="mt-5 space-y-5">
              {branches.map((b) => (
                <li key={b.id} className="flex items-start gap-3">
                  <MapPin className="mt-1 size-5 shrink-0 text-saffron-400" aria-hidden />
                  <div>
                    <Link href={`/branches#${b.id}`} className="font-semibold text-rice-50 underline-offset-4 hover:underline">
                      {b.name}
                    </Link>
                    <p className="mt-1 text-sm leading-7 text-rice-100/70">{b.address}</p>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-3 border-t border-rice-50/10 pt-5">
                <Clock className="mt-1 size-5 shrink-0 text-saffron-400" aria-hidden />
                <p className="text-sm leading-7 text-rice-100/70">
                  هر روز، ناهار ۱۲ تا ۱۶ و شام ۱۹ تا ۲۳:۳۰
                  <br />
                  پنجشنبه و جمعه شام تا ۲۴
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section aria-labelledby="callback-title" className="relative rounded-[2rem] bg-card p-6 shadow-[0_40px_90px_-50px_rgb(8_32_26/0.6)] ring-1 ring-jangal-900/[0.06] md:sticky md:top-28 md:p-10">
          <h2 id="callback-title" className="type-display text-[clamp(2rem,4vw,2.8rem)] leading-tight text-jangal-900">
            درخواست تماس
          </h2>
          <p className="mt-2 mb-8 leading-8 text-muted-foreground">شماره و پیامتون رو بنویسید؛ ما باهاتون تماس می‌گیریم.</p>
          <CallbackForm />
        </section>
      </div>
    </div>
  );
}
