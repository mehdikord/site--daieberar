import Image from "next/image";
import { Leaf } from "lucide-react";
import CircularText from "@/components/reactbits/CircularText";

/**
 * Daei in the autumn forest, set in the site's taagh arch: a girih-patterned
 * jangal arch sits offset behind it like a shadow, a gold outline traces it,
 * and a saffron stamp spins over the corner.
 */
export function NatureFrame() {
  return (
    <figure className="relative mx-auto mt-12 mb-6 w-[calc(100%-1.5rem)] max-w-[20rem] md:mx-0 md:mt-14 md:max-w-[21rem]">
      {/* Offset arch "shadow" in forest green, falling toward the page's end side */}
      <div
        aria-hidden
        className="clip-arch girih absolute inset-0 translate-x-[-1.15rem] translate-y-[1.15rem] bg-jangal-900"
      />

      <div className="group relative">
        <div className="clip-arch relative aspect-[4/5] overflow-hidden bg-jangal-800">
          <Image
            src="/main/daie2.jpg"
            alt="دایی برار در جنگل پاییزی، با نوشته‌ی «حال خوب، از دل طبیعت»"
            fill
            sizes="(min-width: 768px) 22rem, 90vw"
            quality={80}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          {/* Warm light leaking in from the top, to sit the photo in the page */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-saffron-500/10 via-transparent to-jangal-950/20" />
        </div>

        {/* Gold outline outside the arch */}
        <svg
          aria-hidden
          viewBox="0 0 100 125"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-2.5 size-[calc(100%+1.25rem)]"
        >
          <path
            d="M0.5,125 V45 C0.5,21.6 27,8.5 50,0.6 C73,8.5 99.5,21.6 99.5,45 V125"
            fill="none"
            stroke="#d68c08"
            strokeOpacity="0.7"
            strokeWidth="0.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Spinning stamp over the lower corner */}
        <div className="absolute -bottom-7 -start-4 grid size-[7.5rem] place-items-center rounded-full bg-saffron-500 text-jangal-900 shadow-[0_18px_40px_-12px_rgb(8_32_26/0.45)] ring-4 ring-rice-100 md:-start-9">
          <CircularText
            text="FROM THE HEART OF NATURE * "
            size={112}
            fontSize={10.5}
            fontWeight={700}
            color="#0e2a22"
            spinDuration={22}
            onHover="slowDown"
          >
            <Leaf className="size-6" aria-hidden />
          </CircularText>
        </div>
      </div>
    </figure>
  );
}
