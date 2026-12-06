import Image from "next/image";
import Link from "next/link";
import { Navigation, Phone } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";
import { contact } from "@/lib/data";
import { Embers } from "./embers";

export function Invite() {
  return (
    <section aria-labelledby="invite-title" className="relative isolate overflow-hidden bg-jangal-950 text-rice-50">
      <Image src="/images/hero-coals.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-55" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-jangal-950 via-jangal-950/75 to-jangal-950/40" />
      <Embers density={0.6} className="pointer-events-none absolute inset-0 -z-10 size-full" />

      <div className="mx-auto flex min-h-[88svh] max-w-4xl flex-col items-center justify-center px-6 py-28 text-center">
        <h2 id="invite-title" className="sr-only">
          جای شما سرِ سفره‌ی دایی خالیه
        </h2>
        <div aria-hidden>
          <BlurText
            text="جای شما سرِ سفره‌ی دایی خالیه"
            animateBy="words"
            direction="bottom"
            delay={120}
            className="type-display justify-center text-[clamp(2.8rem,8vw,6.4rem)] leading-[1.1] text-saffron-500"
          />
        </div>
        <p className="mt-8 max-w-2xl text-lg leading-9 text-rice-100/85 md:text-xl md:leading-10">
          بوی زغال از سرِ خیابون پیداست. بیاید، بشینید، یه دوغ محلی سفارش بدید و بقیه‌ش رو بسپرید به دایی. اگه هم حوصله‌ی بیرون اومدن ندارید، غذا رو داغ‌داغ تا درِ خونه میاریم.
        </p>
        <div className="mt-12 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/branches"
            className="flex items-center justify-center gap-2 rounded-full bg-saffron-500 px-8 py-4 text-lg font-bold text-jangal-900 transition-transform duration-150 active:scale-[0.97]"
          >
            <Navigation className="size-5" aria-hidden />
            مسیریابی تا شعبه
          </Link>
          <a
            href={`tel:${contact.phone}`}
            className="flex items-center justify-center gap-2 rounded-full border border-rice-50/30 px-8 py-4 text-lg text-rice-50 backdrop-blur-sm transition-colors hover:border-saffron-400"
          >
            <Phone className="size-5" aria-hidden />
            رزرو میز
          </a>
        </div>
      </div>
    </section>
  );
}
