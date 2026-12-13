import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import ContactForm from "@/components/contact-form";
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
    title: dict.contact.meta.title,
    description: dict.contact.meta.description,
    alternates: {
      canonical: `/${active}/contact`,
      languages: {
        bn: `${base}/bn/contact`,
        en: `${base}/en/contact`,
      },
    },
  };
}

export default async function ContactPage({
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
        <header className="max-w-2xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
            {dict.contact.title}
          </h1>
          <p className="mt-3 text-lg text-zinc-600">{dict.contact.sub}</p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            <section className="rounded-3xl border border-primary-100 bg-white p-6 shadow-sm shadow-primary-900/5">
              <ContactForm dict={dict} />
            </section>

            <section className="rounded-3xl border border-primary-100 bg-white p-6 shadow-sm shadow-primary-900/5">
              <h2 className="text-xl font-bold text-primary-900">
                {dict.contact.chamberTitle}
              </h2>
              <p className="mt-3 font-semibold text-zinc-900">
                {site.chamber}
              </p>
              <p className="mt-1 text-zinc-600">{site.address}</p>
              <div className="mt-5 overflow-hidden rounded-2xl border border-primary-100">
                <iframe
                  src={site.mapsEmbedUrl}
                  title={site.chamber}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-video w-full"
                />
              </div>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                {dict.contact.mapLabel}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    d="M7 13 13 7m0 0H8m5 0v5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </section>

            <section className="rounded-3xl border border-primary-100 bg-white p-6 shadow-sm shadow-primary-900/5">
              <h2 className="text-xl font-bold text-primary-900">
                {dict.contact.hoursTitle}
              </h2>
              <p className="mt-3 font-semibold text-zinc-900">
                {dict.hero.hoursLine}
              </p>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                {dict.contact.landlineTitle}: {site.landlines.join(" · ")}
              </p>
            </section>
          </div>

          <aside className="space-y-6 self-start lg:sticky lg:top-24">
            <section className="rounded-3xl border border-primary-100 bg-white p-6 shadow-sm shadow-primary-900/5">
              <h2 className="text-xl font-bold text-primary-900">
                {dict.contact.phoneTitle}
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                {dict.contact.phoneNote}
              </p>
              <div className="mt-4 space-y-2.5">
                {site.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex h-12 items-center justify-center rounded-full bg-primary text-base font-bold tracking-wide text-primary-foreground shadow-md shadow-primary/25 transition-colors hover:bg-primary-700"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-primary-100 bg-white p-6 shadow-sm shadow-primary-900/5">
              <h2 className="text-xl font-bold text-primary-900">
                {dict.contact.serialTitle}
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                {dict.contact.serialNote}
              </p>
              <p className="mt-3 text-center text-2xl font-extrabold tracking-[0.2em] text-primary">
                {site.shortcode}
              </p>
              <div className="mt-4 space-y-2.5">
                <a
                  href={site.phones[0].href}
                  className="flex h-11 w-full items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-colors hover:bg-primary-700"
                >
                  {dict.nav.call} · {site.phones[0].display}
                </a>
                <Link
                  href={`/${locale}#appointment`}
                  className="flex h-11 w-full items-center justify-center rounded-full border border-primary-200 bg-white text-sm font-semibold text-primary transition-colors hover:bg-primary-50"
                >
                  {dict.contact.appointmentCta}
                </Link>
              </div>
            </section>
          </aside>
        </div>

        <p className="mt-12 rounded-2xl border border-primary-100 bg-white/70 p-4 text-sm leading-relaxed text-zinc-600">
          {dict.footer.disclaimer}
        </p>
      </div>
    </main>
  );
}
