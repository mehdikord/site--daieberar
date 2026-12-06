import Image from "next/image";
import { Phone } from "lucide-react";
import { contact } from "@/lib/data";
import { InstagramIcon, TelegramIcon } from "@/components/site/brand-icons";

const channels = [
  { href: `tel:${contact.mobile}`, label: "تماس و سفارش", value: contact.mobileDisplay, Icon: Phone, ltr: true },
  { href: contact.instagramUrl, label: "اینستاگرام", value: `@${contact.instagram}`, Icon: InstagramIcon, ltr: true, external: true },
  { href: contact.telegramUrl, label: "تلگرام", value: `@${contact.telegram}`, Icon: TelegramIcon, ltr: true, external: true },
];

export function Catering() {
  return (
    <section aria-labelledby="catering-title" className="bg-rice-100 px-3 pb-20 md:px-6 md:pb-32">
      <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-saffron-500 text-jangal-900 md:grid-cols-[1.25fr_1fr] md:rounded-[2.75rem]">
        <div className="relative z-10 p-7 py-12 md:p-14 lg:p-20">
          <h2 id="catering-title" className="type-display text-[clamp(2.7rem,7.5vw,6rem)] leading-[1.02]">
            مجلس دارید؟
            <br />
            دیگش با دایی!
          </h2>
          <p className="mt-6 max-w-lg text-base leading-8 font-medium md:text-lg md:leading-9">
            از دورهمی خونگی تا عروسی، نذری و ختم؛ سفارش‌های بالای ۲۰ پرس رو با همون طعم همیشگی، داغ و سرِ وقت تحویل می‌دیم. شما فقط مهمون‌هاتون رو دعوت کنید.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {channels.map(({ href, label, value, Icon, ltr, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full items-center gap-3 rounded-2xl bg-jangal-900 p-4 text-rice-50 transition-transform duration-150 active:scale-[0.98] sm:flex-col sm:items-start"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-saffron-500 text-jangal-900">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs text-rice-100/65">{label}</span>
                    <span className="mt-0.5 font-bold" dir={ltr ? "ltr" : undefined}>
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-h-[300px] md:min-h-full">
          <Image
            src="/images/chef-fire.jpg"
            alt="آشپز دایی برار پشت منقل با شعله‌ی آتش"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-saffron-500 via-transparent to-transparent md:bg-gradient-to-l md:from-saffron-500 md:via-saffron-500/0" />
        </div>
      </div>
    </section>
  );
}
