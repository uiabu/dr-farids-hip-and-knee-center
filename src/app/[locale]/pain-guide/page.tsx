import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/app/[locale]/dictionaries";
import PainGuide from "@/components/pain-guide";
import Reveal from "@/components/reveal";
import { getDictionary } from "../dictionaries";

type Params = Promise<{ locale: string }>;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const active = hasLocale(locale) ? locale : "bn";
  const dict = getDictionary(active);
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
  return {
    title: dict.painGuide.meta.title,
    description: dict.painGuide.meta.description,
    alternates: {
      canonical: `/${active}/pain-guide`,
      languages: {
        bn: `${base}/bn/pain-guide`,
        en: `${base}/en/pain-guide`,
      },
    },
  };
}

export default async function PainGuidePage({
  params,
}: {
  params: Params;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <main className="flex-1 bg-gradient-to-b from-white via-primary-50 to-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <Reveal>
          <header className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
              {dict.painGuide.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              {dict.painGuide.title}
            </h1>
            <p className="mt-3 text-lg text-zinc-600">{dict.painGuide.sub}</p>
          </header>
        </Reveal>

        <div className="mt-10">
          <PainGuide dict={dict} locale={locale} />
        </div>

        <p className="mt-12 rounded-2xl border border-primary-100 bg-white/70 p-4 text-sm leading-relaxed text-zinc-600">
          {dict.painGuide.disclaimer}
        </p>
      </div>
    </main>
  );
}
