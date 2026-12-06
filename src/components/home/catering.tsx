import Image from "next/image";
import { Flame, Phone } from "lucide-react";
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

        {/* Daei's portrait as a pinned, tilted print on the saffron card. Shown whole, never cropped. */}
        <div className="relative flex items-center justify-center px-10 pb-16 md:px-10 md:py-14 lg:px-14">
          <div aria-hidden className="absolute -bottom-24 -left-24 size-80 rounded-full border-[28px] border-jangal-900/[0.07] md:-bottom-32" />

          <figure className="group relative w-full max-w-[19rem] md:max-w-[22rem]">
            <div
              aria-hidden
              className="absolute inset-0 rotate-[5deg] rounded-[1.75rem] bg-jangal-900 transition-transform duration-500 ease-out group-hover:rotate-[7deg]"
            />
            <div className="relative -rotate-[3deg] rounded-[1.75rem] bg-rice-50 p-2.5 shadow-[0_32px_60px_-24px_rgb(8_32_26/0.6)] transition-transform duration-500 ease-out group-hover:-rotate-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
                <Image
                  src="/main/daie2.jpg"
                  alt="دایی برار در جنگل پاییزی"
                  fill
                  sizes="(min-width: 768px) 22rem, 80vw"
                  quality={80}
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="absolute -bottom-5 start-1/2 flex translate-x-1/2 rotate-[-4deg] items-center gap-2 rounded-full bg-jangal-900 px-5 py-2.5 text-sm font-bold whitespace-nowrap text-saffron-400 shadow-lg">
              <Flame className="size-4" aria-hidden />
              دیگِ مجلس، با دستپختِ دایی
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
