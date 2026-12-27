import type { Metadata } from "next";
import { Hind_Siliguri, Inter, Sora } from "next/font/google";
import BackToTop from "@/components/back-to-top";
import CallBar from "@/components/call-bar";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { site } from "@/lib/site";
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
  const ogImage = `${site.url}/opengraph-image.jpg`;
  return {
    metadataBase: new URL(site.url),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${active}`,
      languages: { bn: "/bn", en: "/en" },
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.png", type: "image/png", sizes: "192x192" },
      ],
      shortcut: "/favicon.ico",
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    openGraph: {
      type: "website",
      url: `${site.url}/${active}`,
      siteName: dict.brand,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: active === "bn" ? "bn_BD" : "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          type: "image/jpeg",
          alt: dict.meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [ogImage],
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
