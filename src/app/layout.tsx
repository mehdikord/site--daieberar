import type { Metadata, Viewport } from "next";
import { Lalezar, Vazirmatn } from "next/font/google";
import { SiteHeader } from "@/components/site/site-header";
import { BottomNav } from "@/components/site/bottom-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const lalezar = Lalezar({
  variable: "--font-lalezar",
  weight: "400",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "دایی برار | کبابی و قرمه گوشت گرگانی",
    template: "%s | دایی برار",
  },
  description:
    "مجموعه رستوران‌های دایی برار، گرگان. قرمه گوشت مخصوص دایی، چلو کباب کوبیده، جوجه کباب، اکبر جوجه و ته‌چین. دو شعبه در گرگان با ارسال سریع و رایگان.",
  applicationName: "دایی برار",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "دایی برار",
    images: ["/images/ghormeh-goosht.jpg"],
  },
  appleWebApp: { capable: true, title: "دایی برار", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#08201a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} ${lalezar.variable}`}>
      <body className="min-h-dvh">
        {/* Shared pointed-arch clip path, used through the .clip-arch utility */}
        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <defs>
            <clipPath id="arch" clipPathUnits="objectBoundingBox">
              <path d="M0,1 V0.36 C0,0.17 0.2,0.07 0.5,0 C0.8,0.07 1,0.17 1,0.36 V1 Z" />
            </clipPath>
          </defs>
        </svg>
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-saffron-500 px-4 py-2 text-jangal-900 focus:not-sr-only focus:fixed focus:top-3 focus:right-3"
        >
          رفتن به محتوای اصلی
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <BottomNav />
        <Toaster position="top-center" dir="rtl" richColors />
      </body>
    </html>
  );
}
