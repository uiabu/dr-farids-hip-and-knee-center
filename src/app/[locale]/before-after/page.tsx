import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getDictionary,
  hasLocale,
  locales,
} from "@/app/[locale]/dictionaries";
import BeforeAfterSlider from "@/components/before-after-slider";
import Reveal from "@/components/reveal";
import { treatedCases } from "@/lib/treated-cases";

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
  return {
    title: dict.treatedPatients.page.meta.title,
    description: dict.treatedPatients.page.meta.description,
    alternates: {
      canonical: `/${active}/before-after`,
      languages: {
        bn: "/bn/before-after",
        en: "/en/before-after",
      },
    },
  };
}

export default async function BeforeAfterPage({
  params,
}: {
  params: Params;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const active = locale;
  const dict = getDictionary(active);
  const { treatedPatients } = dict;

  return (
    <main className="flex-1 bg-white">
      {/* Hero / Breadcrumb Banner */}
      <section className="relative overflow-hidden bg-primary-700 py-20 text-white sm:py-28">
        {/* Ambient clinical background glow & scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(65,133,200,0.38),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(44,97,150,0.35),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#07121E]/45"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {treatedPatients.page.title}
          </h1>

          {/* Centered white breadcrumb pill */}
          <nav
            aria-label={treatedPatients.page.breadcrumbAria}
            className="mt-6 flex justify-center"
          >
            <ol className="inline-flex items-center gap-2.5 rounded-[20px] bg-white px-6 py-2.5 text-sm font-medium text-primary-600 shadow-sm sm:text-base">
              <li>
                <Link
                  href={`/${active}`}
                  className="transition-colors hover:text-primary-400"
                >
                  {treatedPatients.page.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true" className="text-primary-300">
                »
              </li>
              <li aria-current="page" className="font-semibold text-primary-600">
                {treatedPatients.page.breadcrumbCurrent}
              </li>
            </ol>
          </nav>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-primary-100 sm:text-base">
            {treatedPatients.page.sub}
          </p>
        </div>
      </section>

      {/* 3-Column Interactive Before & After Gallery Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatedCases.map((item, index) => {
            const caseTitle = treatedPatients.cases[item.key].title;
            return (
              <Reveal key={item.key} delay={index * 60}>
                <div className="flex flex-col">
                  <BeforeAfterSlider
                    title={caseTitle}
                    variant={item.variant}
                    beforeLabel={treatedPatients.beforeLabel}
                    afterLabel={treatedPatients.afterLabel}
                    illustrativeLabel={treatedPatients.illustrativeLabel}
                    isIllustrative={item.isIllustrative}
                    sliderAria={treatedPatients.sliderAria}
                    images={item.images}
                    imageSizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 96vw"
                  />
                  <Link
                    href={`/${active}/conditions/${item.slug}`}
                    className="group mt-3 flex items-center justify-between gap-3 px-2 py-1"
                  >
                    <span className="text-base font-bold text-primary-600 transition-colors group-hover:text-primary-400">
                      {caseTitle}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-white"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom appointment CTA & medical disclaimer */}
        <div className="mt-14 flex flex-col items-center gap-6 border-t border-primary-100 pt-10">
          <Link
            href={`/${active}/contact`}
            className="btn-glow inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-700 sm:text-base"
          >
            <span>{treatedPatients.page.bookCta}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>

          <p className="w-full rounded-2xl border border-primary-100 bg-primary-50/50 p-4 text-center text-sm leading-relaxed text-zinc-600">
            {dict.footer.disclaimer}
          </p>
        </div>
      </section>
    </main>
  );
}
