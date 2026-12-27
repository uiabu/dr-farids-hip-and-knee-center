import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import ContactForm from "@/components/contact-form";
import DoctorProfileCard from "@/components/doctor-profile-card";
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
  return {
    title: dict.contact.meta.title,
    description: dict.contact.meta.description,
    alternates: {
      canonical: `/${active}/contact`,
      languages: {
        bn: `${site.url}/bn/contact`,
        en: `${site.url}/en/contact`,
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
    <main className="flex-1 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-14">
          {/* Left Sticky Profile Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="mx-auto max-w-[290px] space-y-6 lg:mx-0">
              <DoctorProfileCard dict={dict} bookHref="#contact-form" />

              {/* Compact chamber hours card */}
              <section className="rounded-2xl border border-primary-100 bg-primary-50/50 p-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-primary-400">
                  {dict.contact.hoursTitle}
                </h2>
                <p className="mt-2 text-sm font-semibold leading-6 text-primary-600">
                  {dict.hero.hoursLine}
                </p>
                <p className="mt-1 text-xs leading-5 text-zinc-500">
                  {dict.appointment.closedDays}
                </p>
              </section>
            </div>
          </aside>

          {/* Right Main Content */}
          <div className="min-w-0 space-y-8">
            <header>
              <h1 className="text-2xl font-extrabold tracking-tight text-primary-600 sm:text-3xl">
                {dict.contact.title}
              </h1>
              <p className="mt-3 text-[15px] leading-7 text-zinc-600">
                {dict.contact.sub}
              </p>
            </header>

            <section
              id="contact-form"
              className="scroll-mt-24 rounded-3xl border border-primary-100 bg-white p-6 shadow-sm shadow-primary-900/5"
            >
              <ContactForm dict={dict} />
            </section>

            <section className="rounded-3xl border border-primary-100 bg-white p-6 shadow-sm shadow-primary-900/5">
              <h2 className="text-xl font-bold text-primary-900">
                {dict.contact.chamberTitle}
              </h2>
              <p className="mt-3 font-semibold text-primary">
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
          </div>
        </div>

        <p className="mt-12 rounded-2xl border border-primary-100 bg-primary-50/40 p-4 text-sm leading-relaxed text-zinc-600">
          {dict.footer.disclaimer}
        </p>
      </div>
    </main>
  );
}
