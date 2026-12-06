import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "مجموعه رستوران‌های دایی برار",
    short_name: "دایی برار",
    description: "کبابی و قرمه گوشت گرگانی؛ منو، شعبه‌ها و سفارش.",
    start_url: "/",
    display: "standalone",
    dir: "rtl",
    lang: "fa",
    background_color: "#08201a",
    theme_color: "#08201a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
