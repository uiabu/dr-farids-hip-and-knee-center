import type { Metadata } from "next";
import { Hind_Siliguri, Inter, Sora } from "next/font/google";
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

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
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
      className={`${sora.variable} ${inter.variable} ${hindSiliguri.variable} h-full scroll-smooth antialiased`}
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
