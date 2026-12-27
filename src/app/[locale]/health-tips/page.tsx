import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getDictionary,
  hasLocale,
  locales,
} from "@/app/[locale]/dictionaries";
import { adviceImageUrl, adviceSlugs, getAdvice } from "@/lib/advice";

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
    title: dict.advice.meta.title,
    description: dict.advice.meta.description,
    alternates: {
      canonical: `/${active}/health-tips`,
      languages: {
        bn: `${base}/bn/health-tips`,
        en: `${base}/en/health-tips`,
      },
    },
  };
}

export default async function AdvicePage({
  params,
}: {
  params: Params;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const active = locale;
  const dict = getDictionary(active);

  return (
    <main className="flex-1 bg-gradient-to-b from-white via-primary-50 to-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <header className="max-w-2xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
            {dict.advice.title}
          </h1>
          <p className="mt-3 text-lg text-zinc-600">{dict.advice.sub}</p>
        </header>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {adviceSlugs(active).map((slug) => {
            const article = getAdvice(active, slug);
            if (!article) return null;
            return (
              <Link
                key={slug}
                href={`/${active}/health-tips/${slug}`}
                className="group overflow-hidden rounded-3xl border border-primary-100 bg-white shadow-sm shadow-primary-900/5 transition-all hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-900/10"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={adviceImageUrl(active, slug)}
                    alt={article.title}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-bold leading-snug text-primary transition-colors group-hover:text-primary-400">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {article.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    {dict.advice.readMore}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    >
                      <path
                        d="M4 10h12m0 0-4-4m4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <p className="mt-12 rounded-2xl border border-primary-100 bg-white/70 p-4 text-sm leading-relaxed text-zinc-600">
          {dict.footer.disclaimer}
        </p>
      </div>
    </main>
  );
}
