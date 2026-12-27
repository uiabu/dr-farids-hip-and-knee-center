import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getDictionary,
  hasLocale,
  locales,
} from "@/app/[locale]/dictionaries";
import Videos from "@/components/videos";
import { site } from "@/lib/site";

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
    title: dict.aboutPage.meta.title,
    description: dict.aboutPage.meta.description,
    alternates: {
      canonical: `/${active}/about`,
      languages: {
        bn: `${base}/bn/about`,
        en: `${base}/en/about`,
      },
    },
  };
}

export default async function AboutPage({ params }: { params: Params }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const { aboutPage } = dict;

  return (
    <main className="flex-1 bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="grid gap-10 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-14">
          {/* Left Sticky Profile Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="mx-auto max-w-[290px] lg:mx-0">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-primary-50 via-primary-100/60 to-primary-100/80 pt-3">
                <Image
                  src="/images/home/doctor.png"
                  alt={dict.hero.name}
                  width={2298}
                  height={2738}
                  priority
                  sizes="290px"
                  className="h-full w-full object-contain object-bottom"
                />
              </div>

              <div className="mt-4">
                <h2 className="text-[17px] font-bold leading-snug text-primary-600">
                  {dict.hero.name}
                </h2>
                <p className="mt-1 text-xs font-semibold text-primary-400">
                  {aboutPage.specialty}
                </p>
                <p className="mt-1.5 text-xs leading-5 text-zinc-500">
                  {aboutPage.roleLine}
                  <br />
                  {aboutPage.hospitalLine}
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                <Link
                  href={`/${locale}/contact`}
                  className="flex h-11 w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-700"
                >
                  {aboutPage.bookCta}
                </Link>
                <a
                  href={site.phones[0].href}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-primary-200 bg-white px-5 text-sm font-semibold text-primary-600 transition-colors hover:border-primary hover:bg-primary-50/60"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-primary-400"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {site.phones[0].display}
                </a>
              </div>
            </div>
          </aside>

          {/* Right Main Content */}
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold tracking-tight text-primary-600 sm:text-3xl">
              {aboutPage.heading}
            </h1>

            <div className="mt-4 space-y-4 text-[15px] leading-7 text-zinc-600">
              {aboutPage.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>

            <hr className="my-10 border-primary-100" />

            {/* Education & Clinical Focus */}
            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {/* Education */}
              <section>
                <div className="flex items-center gap-2 text-primary-600">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4.5 w-4.5 text-primary-400"
                    aria-hidden="true"
                  >
                    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                    <path d="M6 12v5c3.3 2.4 8.7 2.4 12 0v-5" />
                  </svg>
                  <h2 className="text-base font-bold text-primary-600">
                    {aboutPage.educationTitle}
                  </h2>
                </div>

                <div className="relative mt-4 space-y-4 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-primary-100">
                  {aboutPage.education.map((item) => (
                    <div key={item.title} className="relative pl-6">
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 left-0 h-[11px] w-[11px] rounded-full border-2 border-primary-300 bg-white"
                      />
                      <p className="text-sm font-bold text-primary-600">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-zinc-500">
                        {item.sub}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Clinical Focus */}
              <section>
                <div className="flex items-center gap-2 text-primary-600">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4.5 w-4.5 text-primary-400"
                    aria-hidden="true"
                  >
                    <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
                    <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
                    <circle cx="20" cy="10" r="2" />
                  </svg>
                  <h2 className="text-base font-bold text-primary-600">
                    {aboutPage.focusTitle}
                  </h2>
                </div>

                <div className="mt-4 space-y-4">
                  {aboutPage.focusItems.map((item) => (
                    <div key={item.title}>
                      <p className="text-sm font-bold text-primary-600">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-zinc-500">
                        {item.sub}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Professional Position */}
            <section className="mt-10 border-t border-primary-100/80 pt-8">
              <div className="flex items-center gap-2 text-primary-600">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4.5 w-4.5 text-primary-400"
                  aria-hidden="true"
                >
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
                <h2 className="text-base font-bold text-primary-600">
                  {aboutPage.positionTitle}
                </h2>
              </div>

              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {aboutPage.positions.map((pos) => (
                  <div key={pos.title}>
                    <p className="text-sm font-bold text-primary-600">
                      {pos.title}
                    </p>
                    {pos.isCurrent && (
                      <span className="mt-0.5 inline-block text-xs font-semibold text-primary-400">
                        {aboutPage.currentBadge}
                      </span>
                    )}
                    <p className="mt-1 text-xs leading-5 text-zinc-500">
                      {pos.org}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <hr className="my-10 border-primary-100" />

            {/* Separate Bottom Section: Areas of Expertise / Treatments */}
            <section>
              <div className="flex items-center gap-2 text-primary-600">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4.5 w-4.5 text-primary-400"
                  aria-hidden="true"
                >
                  <path d="M12 2v20M2 12h20" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
                <h2 className="text-base font-bold text-primary-600">
                  {aboutPage.expertiseTitle}
                </h2>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {aboutPage.expertise.map((area, index) => (
                  <Link
                    key={area.title}
                    href={`/${locale}/conditions/${area.slug}`}
                    className={`group flex items-center justify-between gap-4 rounded-xl border border-primary-100/80 bg-primary-50/75 px-4 py-3.5 transition-colors hover:border-primary-300 hover:bg-primary-100/60 ${
                      index === aboutPage.expertise.length - 1
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-primary-600 transition-colors group-hover:text-primary-400">
                        {area.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-zinc-600">
                        {area.desc}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-primary-400 shadow-2xs transition-all group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-white"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <hr className="my-10 border-primary-100" />

            {/* Achievements & Milestones Section */}
            <section>
              <div className="flex items-center gap-2 text-primary-600">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4.5 w-4.5 text-primary-400"
                  aria-hidden="true"
                >
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                  <path d="M4 22h16" />
                  <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                  <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                </svg>
                <h2 className="text-base font-bold text-primary-600">
                  {aboutPage.achievementsTitle}
                </h2>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {aboutPage.achievements.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-primary-100 bg-white p-4 shadow-2xs transition-colors hover:border-primary-200 sm:p-5"
                  >
                    <span className="inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-xs font-extrabold tracking-tight text-primary">
                      {item.highlight}
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-primary-600">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-zinc-600">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <hr className="border-primary-100" />
      </div>

      <Videos
        dict={dict}
        sectionClassName="scroll-mt-20 bg-white pt-10 pb-14 font-[family-name:var(--font-inter),var(--font-hind-siliguri),sans-serif] sm:pt-12 sm:pb-20"
        containerClassName="mx-auto max-w-6xl px-4"
      />
    </main>
  );
}
