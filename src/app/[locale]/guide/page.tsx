import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PrintButton from "@/components/print-button";
import { getDictionary, hasLocale, locales } from "../dictionaries";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const active = hasLocale(locale) ? locale : "bn";
  const dict = getDictionary(active);
  return {
    title: dict.guide.meta.title,
    description: dict.guide.meta.description,
    alternates: {
      canonical: `/${active}/guide`,
      languages: { bn: "/bn/guide", en: "/en/guide" },
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const { guide } = dict;
  return (
    <main className="flex-1 bg-gradient-to-b from-white via-primary-50 to-white">
      <div className="mx-auto max-w-3xl px-4 py-10 print:max-w-none print:py-0">
        <div className="flex items-center justify-between gap-4 print:hidden">
          <Link
            href={`/${locale}`}
            className="text-sm font-semibold text-primary hover:underline"
          >
            {guide.backLabel}
          </Link>
          <PrintButton label={guide.printLabel} />
        </div>

        <header className="mt-10">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
            {guide.title}
          </h1>
          <p className="mt-3 leading-7 text-zinc-600">{guide.sub}</p>
          <p className="mt-4 text-sm font-semibold text-primary-800">
            {dict.hero.name} · {dict.hero.role}
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {guide.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold text-primary-900">
                {section.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {section.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 leading-7 text-zinc-700"
                  >
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-12 border-t border-primary-100 pt-6 text-sm leading-6 text-zinc-500">
          {dict.footer.disclaimer}
        </p>

        <div className="mt-8 flex justify-center print:hidden">
          <PrintButton label={guide.printLabel} />
        </div>
      </div>
    </main>
  );
}
