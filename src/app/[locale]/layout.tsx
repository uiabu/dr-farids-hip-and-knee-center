import type { Metadata } from "next";
import { Inter, Noto_Sans_Bengali, Sora } from "next/font/google";
import BackToTop from "@/components/back-to-top";
import CallBar from "@/components/call-bar";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import "../globals.css";
import {
  defaultLocale,
  getDictionary,
  hasLocale,
  locales,
} from "./dictionaries";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const active = hasLocale(locale) ? locale : defaultLocale;
  const dict = getDictionary(active);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${active}`,
      languages: { bn: "/bn", en: "/en" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const active = hasLocale(locale) ? locale : defaultLocale;
  const dict = getDictionary(active);
  return (
    <html
      lang={active}
      className={`${inter.variable} ${sora.variable} ${notoBengali.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader dict={dict} locale={active} />
        {children}
        <SiteFooter dict={dict} locale={active} />
        <CallBar dict={dict} />
        <BackToTop label={dict.nav.toTop} />
      </body>
    </html>
  );
}
