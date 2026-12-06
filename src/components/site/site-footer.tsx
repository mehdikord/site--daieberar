import Link from "next/link";
import { Phone } from "lucide-react";
import { InstagramIcon, TelegramIcon } from "./brand-icons";
import { Logo } from "./logo";
import { branches, contact, imageCredits } from "@/lib/data";
import { navItems } from "@/lib/nav";

export function SiteFooter() {
  return (
    <footer className="girih bg-jangal-950 pb-28 text-rice-100/75 md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 md:grid-cols-[1.3fr_1fr_1.2fr] md:px-8">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-sm leading-7">
            کبابی خانوادگی گرگان از سال ۱۳۶۸. گوشت تازه، زغال واقعی و دستپختی که سی‌وهفت ساله عوض نشده.
          </p>
          <div className="mt-6 flex gap-2">
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="اینستاگرام دایی برار"
              className="grid size-11 place-items-center rounded-full border border-rice-50/15 transition-colors hover:border-saffron-500 hover:text-saffron-400"
            >
              <InstagramIcon className="size-5" />
            </a>
            <a
              href={contact.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تلگرام دایی برار"
              className="grid size-11 place-items-center rounded-full border border-rice-50/15 transition-colors hover:border-saffron-500 hover:text-saffron-400"
            >
              <TelegramIcon className="size-5" />
            </a>
            <a
              href={`tel:${contact.phone}`}
              aria-label="تماس تلفنی"
              className="grid size-11 place-items-center rounded-full border border-rice-50/15 transition-colors hover:border-saffron-500 hover:text-saffron-400"
            >
              <Phone className="size-5" aria-hidden />
            </a>
          </div>
        </div>

        <nav aria-label="پیوندهای پایین صفحه">
          <h2 className="type-display text-lg text-rice-50">صفحه‌ها</h2>
          <ul className="mt-4 grid grid-cols-2 gap-y-3 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-saffron-400">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="type-display text-lg text-rice-50">شعبه‌ها</h2>
          <ul className="mt-4 space-y-4 text-sm leading-7">
            {branches.map((b) => (
              <li key={b.id}>
                <span className="font-semibold text-rice-50">{b.name}</span>
                <br />
                {b.address}
                <br />
                <a href={`tel:${b.phone}`} className="text-saffron-400" dir="ltr">
                  {b.phoneDisplay}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-3 border-t border-rice-50/10 px-5 pt-6 text-xs text-rice-100/45 md:flex-row md:justify-between md:px-8">
        <p>تمام حقوق برای مجموعه رستوران‌های دایی برار محفوظ است.</p>
        <p>{imageCredits.join(" | ")}</p>
      </div>
    </footer>
  );
}
