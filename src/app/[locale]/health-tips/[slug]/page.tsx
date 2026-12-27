import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { adviceImageUrl, getAdvice, adviceSlugs } from "@/lib/advice";
import { site } from "@/lib/site";
import { getDictionary, hasLocale, locales } from "../../dictionaries";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    adviceSlugs(locale).map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const active = hasLocale(locale) ? locale : "bn";
  const detail = getAdvice(active, slug);
  if (!detail) return {};
  return {
    title: `${detail.title} | ${site.name}`,
    description: detail.intro,
    alternates: {
      canonical: `/${active}/health-tips/${slug}`,
      languages: {
        bn: `/bn/health-tips/${slug}`,
        en: `/en/health-tips/${slug}`,
      },
    },
    openGraph: {
      images: [{ url: adviceImageUrl(active, slug), width: 1200, height: 675 }],
    },
  };
}

export default async function AdviceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  const detail = getAdvice(locale, slug);
  if (!detail) notFound();

  const dict = getDictionary(locale);
  const related = adviceSlugs(locale)
    .filter((candidate) => candidate !== slug)
    .map((candidate) => ({ slug: candidate, ...getAdvice(locale, candidate)! }));

  return (
    <main className="flex-1 bg-gradient-to-b from-white via-primary-50 to-white">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-500">
          <Link
            href={`/${locale}`}
            className="font-semibold text-primary hover:underline"
          >
            {dict.conditions.home}
          </Link>
          <span aria-hidden>/</span>
          <Link
            href={`/${locale}/health-tips`}
            className="font-semibold text-primary hover:underline"
          >
            {dict.advice.title}
          </Link>
          <span aria-hidden>/</span>
          <span className="font-medium text-zinc-700">{detail.title}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-primary-100 shadow-sm shadow-primary-900/5">
              <Image
                src={adviceImageUrl(locale, slug)}
                alt={detail.title}
                fill
                priority
                sizes="(min-width:1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <h1 className="mt-8 text-3xl font-bold tracking-tight text-primary">
              {detail.title}
            </h1>
            <p className="mt-4 text-lg leading-8 text-zinc-600">
              {detail.intro}
            </p>

            <div className="mt-8 space-y-8">
              {detail.sections.map((section) => (
                <section
                  key={section.title}
                  className="border-t border-primary-100 pt-6"
                >
                  <h2 className="text-xl font-bold text-primary-900">
                    {section.title}
                  </h2>
                  {section.body ? (
                    <p className="mt-3 leading-7 text-zinc-700">
                      {section.body}
                    </p>
                  ) : null}
                  {section.items ? (
                    <ul className="mt-4 space-y-3">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 leading-7 text-zinc-700"
                        >
                          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            <p className="mt-12 border-t border-primary-100 pt-6 text-sm leading-6 text-zinc-500">
              {dict.footer.disclaimer}
            </p>
          </article>

          <aside className="space-y-6 self-start lg:sticky lg:top-24">
            <div className="rounded-3xl border border-primary-100 bg-white p-6 shadow-sm shadow-primary-900/5">
              <div className="flex items-center gap-4">
                <Image
                  src="/images/home/doctor.png"
                  alt={dict.hero.name}
                  width={112}
                  height={112}
                  className="h-16 w-16 shrink-0 rounded-full border-4 border-primary-100 bg-primary-50 object-cover object-top"
                />
                <div>
                  <p className="font-bold text-primary">{dict.hero.name}</p>
                  <p className="mt-0.5 text-sm leading-5 text-zinc-500">
                    {dict.hero.role}
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-2.5">
                <a
                  href={site.phones[0].href}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-colors hover:bg-primary-700"
                >
                  {dict.nav.call} · {site.phones[0].display}
                </a>
                <Link
                  href={`/${locale}#appointment`}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-primary-200 bg-white text-sm font-semibold text-primary transition-colors hover:bg-primary-50"
                >
                  {dict.conditions.serialLabel}
                </Link>
              </div>
            </div>

            {related.length > 0 ? (
              <div className="rounded-3xl border border-primary-100 bg-white p-6 shadow-sm shadow-primary-900/5">
                <p className="text-sm font-bold text-primary">
                  {dict.advice.related}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/${locale}/health-tips/${item.slug}`}
                        className="block text-[13px] leading-6 text-zinc-600 transition-colors hover:text-primary"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </main>
  );
}
