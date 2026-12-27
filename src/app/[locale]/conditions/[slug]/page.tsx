import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCondition, conditionSlugs } from "@/lib/conditions";
import { getConditionVisual } from "@/lib/condition-visuals";
import { site } from "@/lib/site";
import { getDictionary, hasLocale, locales } from "../../dictionaries";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    conditionSlugs(locale).map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const active = hasLocale(locale) ? locale : "bn";
  const detail = getCondition(active, slug);
  if (!detail) return {};
  const visual = getConditionVisual(slug);
  return {
    title: `${detail.title} | ${site.name}`,
    description: detail.intro,
    alternates: {
      canonical: `/${active}/conditions/${slug}`,
      languages: {
        bn: `/bn/conditions/${slug}`,
        en: `/en/conditions/${slug}`,
      },
    },
    openGraph: {
      images: [{ url: visual.src }],
    },
  };
}

export default async function ConditionPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  const detail = getCondition(locale, slug);
  if (!detail) notFound();

  const dict = getDictionary(locale);
  const visual = getConditionVisual(slug);
  const group = dict.services.groups.find((candidate) =>
    candidate.items.some((item) => item.slug === slug),
  );
  const related = group
    ? group.items.filter((item) => item.slug !== slug)
    : [];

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
          {group ? (
            <>
              <span aria-hidden>/</span>
              <span>{group.title}</span>
            </>
          ) : null}
          <span aria-hidden>/</span>
          <span className="font-medium text-zinc-700">{detail.title}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article>
            <div
              className={`relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-primary-100 shadow-sm shadow-primary-900/5 ${visual.backdropClass}`}
            >
              <Image
                src={visual.src}
                alt={detail.title}
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className={
                  visual.fit === "contain"
                    ? "object-contain p-4 sm:p-6"
                    : `object-cover ${visual.objectPosition ?? "object-center"}`
                }
              />
              {group ? (
                <span className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold tracking-wide text-primary shadow-sm backdrop-blur-xs">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-primary-300"
                  />
                  {group.title}
                </span>
              ) : null}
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
                  {dict.conditions.related}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/${locale}/conditions/${item.slug}`}
                        className="block text-[13px] leading-6 text-zinc-600 transition-colors hover:text-primary"
                      >
                        {item.label}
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
