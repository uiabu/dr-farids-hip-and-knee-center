import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/app/[locale]/dictionaries";
import { adviceImageUrl, getAdvice } from "@/lib/advice";
import { featuredAdviceItems } from "@/lib/featured-advice";
import Reveal from "./reveal";

export default function HealthTips({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const { home } = dict.advice;
  const accentAt = home.accent ? home.title.indexOf(home.accent) : -1;
  const hasAccent = accentAt > -1;
  const beforeAccent = hasAccent ? home.title.slice(0, accentAt) : home.title;
  const afterAccent = hasAccent
    ? home.title.slice(accentAt + home.accent.length)
    : "";

  return (
    <section
      id="health-tips"
      className="scroll-mt-20 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] uppercase text-primary-400">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                {home.eyebrow}
              </span>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-primary-600 sm:text-4xl lg:text-[42px]">
                {beforeAccent}
                {hasAccent && (
                  <span className="text-primary-300">{home.accent}</span>
                )}
                {afterAccent}
              </h2>

              <p className="mt-3 max-w-2xl text-pretty text-base leading-7 text-zinc-600 sm:text-lg">
                {home.sub}
              </p>
            </div>

            <Link
              href={`/${locale}/health-tips`}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-primary-300 bg-white px-5 py-2.5 text-sm font-semibold text-primary-600 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white sm:self-auto"
            >
              {home.allCta}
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
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredAdviceItems.map((item, index) => {
            const article = getAdvice(locale, item.slug);
            if (!article) return null;
            return (
              <Reveal key={item.slug} delay={index * 70} className="h-full">
                <Link
                  href={`/${locale}/health-tips/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-primary-100/90 bg-white shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-900/5"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-50">
                    <Image
                      src={adviceImageUrl(locale, item.slug)}
                      alt={article.title}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 33vw, 94vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-primary-500 shadow-sm">
                      {home.categories[item.categoryKey]}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <h3 className="text-lg font-bold leading-snug text-primary-600 transition-colors group-hover:text-primary-400">
                      {article.title}
                    </h3>

                    <div className="mt-3 flex items-end justify-between gap-4">
                      <p className="line-clamp-2 text-pretty text-sm leading-6 text-zinc-600">
                        {article.excerpt}
                      </p>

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
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
