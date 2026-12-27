import Link from "next/link";
import Image from "next/image";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import LanguageSwitch from "./language-switch";

const specialtyIcons = [
  // Bone & Joint Treatment
  <svg
    key="bone-joint"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M9.5 3v4.5c0 1.2-1 2-1 3s1 1.5 3.5 1.5 3.5-.5 3.5-1.5-1-1.8-1-3V3" />
    <path d="M9.5 21v-4.5c0-1.2-1-2-1-3s1-1.5 3.5-1.5 3.5.5 3.5 1.5-1 1.8-1 3V21" />
  </svg>,
  // Trauma & Fracture Care
  <svg
    key="trauma-fracture"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
  </svg>,
  // Arthroscopy (Keyhole Surgery)
  <svg
    key="arthroscopy"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <rect x="3" y="6" width="14" height="12" rx="2" />
    <circle cx="10" cy="12" r="2.5" />
    <path d="m17 10 4-2v8l-4-2" />
  </svg>,
  // Joint Replacement (Arthroplasty)
  <svg
    key="joint-replacement"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M7 4c2.5 0 3.5 1.5 5 1.5S14.5 4 17 4c1.7 0 3 1.4 3 3.2 0 2.2-1.4 3.6-2.5 4.2l1 8.6" />
    <path d="M7 4C5.3 4 4 5.4 4 7.2c0 2.2 1.4 3.6 2.5 4.2L5.5 20" />
    <circle cx="8.5" cy="11.5" r="1.6" />
    <circle cx="15.5" cy="11.5" r="1.6" />
  </svg>,
  // Sports Injury & ACL
  <svg
    key="sports-acl"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <circle cx="15" cy="5" r="2" />
    <path d="m10 17 2-5 3 2 1 5" />
    <path d="m8 11 4-2 3 2 3-1" />
    <path d="m6 16 4-1" />
  </svg>,
  // Arthritis & Joint Pain
  <svg
    key="arthritis-pain"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M10 3v5c0 1-.8 1.8-1 2.6-.2 1 .6 1.9 3 1.9s3.2-.9 3-1.9c-.2-.8-1-1.6-1-2.6V3" />
    <path d="M10 21v-4.5c0-1-.8-1.7-1-2.5-.2-1 .6-1.5 3-1.5s3.2.5 3 1.5c-.2.8-1 1.5-1 2.5V21" />
    <path d="M5 12h1.5M17.5 12H19" />
  </svg>,
];

export default function SiteFooter({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  const { footer } = dict;

  const quickLinks = [
    { label: footer.quickLinks.about, href: `/${locale}#about` },
    { label: footer.quickLinks.services, href: `/${locale}#services` },
    { label: footer.quickLinks.education, href: `/${locale}/health-tips` },
    { label: footer.quickLinks.videos, href: `/${locale}#videos` },
    { label: footer.quickLinks.beforeAfter, href: `/${locale}/before-after` },
    { label: footer.quickLinks.faq, href: `/${locale}#faq` },
    { label: footer.quickLinks.appointment, href: `/${locale}/contact` },
  ];

  const socialItems = [
    {
      label: "Facebook",
      href: site.socials.facebook,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      ),
    },
    {
      label: "YouTube",
      href: site.socials.youtube,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z" />
        </svg>
      ),
    },
    {
      label: "Google Maps",
      href: site.mapsUrl,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48Z" />
        </svg>
      ),
    },
    {
      label: "WhatsApp",
      href: site.socials.whatsapp,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
          <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.16L2.5 22l4.98-1.05A9.95 9.95 0 1 0 12.04 2Zm5.8 14.04c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.83-.12-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.8-4.2-4.95-4.4-.14-.2-1.18-1.57-1.18-3 0-1.42.74-2.12 1-2.41.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.18.29.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.12.66-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.07.12.07.7-.17 1.38Z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: site.socials.linkedin,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.11-1.66-4.56-3.88-4.56-1.79 0-2.59.98-3.04 1.67V8.5H10.14c.04.99 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1 1.85 2.47v5.9h3.38l-.3-6.48Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#0b1d30] via-primary to-[#091a2c] pb-24 text-white md:pb-0">
      {/* Decorative sweeping corner wave ribbons */}
      <svg
        viewBox="0 0 520 340"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-56 w-72 opacity-55 sm:h-72 sm:w-[420px]"
      >
        <path
          d="M0 0h260C160 44 66 118 0 232V0Z"
          fill="#2c6196"
          fillOpacity="0.38"
        />
        <path
          d="M0 0h165C95 36 38 92 0 164V0Z"
          fill="#4185c8"
          fillOpacity="0.48"
        />
      </svg>

      <svg
        viewBox="0 0 420 260"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-44 w-64 opacity-55 sm:h-60 sm:w-96"
      >
        <path
          d="M420 260H120c120-26 226-96 300-200v200Z"
          fill="#2c6196"
          fillOpacity="0.32"
        />
        <path
          d="M420 260H230c84-24 148-68 190-134v134Z"
          fill="#4185c8"
          fillOpacity="0.45"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 pb-8 sm:pt-16">
        {/* Main 4-column responsive grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.78fr_1.08fr_1.32fr] lg:gap-8">
          {/* Column 1: Brand logo, bio, phone CTA pill, social icons */}
          <div className="flex flex-col lg:border-r lg:border-white/10 lg:pr-8">
            <Link
              href={`/${locale}`}
              aria-label={dict.hero.name}
              className="inline-flex w-fit items-center rounded-xl bg-white px-3.5 py-2 shadow-md shadow-black/20 transition-transform hover:-translate-y-0.5"
            >
              <Image
                src="/images/logo.png"
                alt={dict.hero.name}
                width={2604}
                height={1000}
                className="h-10 w-auto sm:h-11"
              />
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-primary-100/80">
              {footer.bio}
            </p>

            {/* Phone pill CTA */}
            <div className="mt-5">
              <a
                href={site.phones[0].href}
                className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-gradient-to-r from-[#2c6196] to-[#1a4978] p-1 pr-6 shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:from-[#3672ad] hover:to-[#22588c]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm transition-transform group-hover:scale-105">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4.5 w-4.5"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="text-base font-bold tracking-wide text-white tabular-nums">
                  {site.phones[0].display}
                </span>
              </a>
            </div>

            {/* Social icon squares */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {socialItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white/90 transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-primary"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold tracking-tight text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4.5 w-4.5 text-primary-200"
                aria-hidden="true"
              >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
              {footer.quickLinksTitle}
            </h2>

            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-primary-100/85 transition-colors hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 text-primary-300 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Specialties */}
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold tracking-tight text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4.5 w-4.5 text-primary-200"
                aria-hidden="true"
              >
                <path d="m12 2 10 5-10 5L2 7l10-5Z" />
                <path d="m2 12 10 5 10-5" />
                <path d="m2 17 10 5 10-5" />
              </svg>
              {footer.specialtiesTitle}
            </h2>

            <ul className="mt-4 space-y-2.5">
              {footer.specialties.map((item, index) => (
                <li key={item.slug}>
                  <Link
                    href={`/${locale}/conditions/${item.slug}`}
                    className="group flex items-center gap-3 text-sm text-primary-100/85 transition-colors hover:text-white"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/[0.06] text-primary-200 transition-colors group-hover:border-primary-300 group-hover:bg-primary-400/30 group-hover:text-white">
                      {specialtyIcons[index % specialtyIcons.length]}
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Chamber glass card */}
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold tracking-tight text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4.5 w-4.5 text-primary-200"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {footer.chamberTitle}
            </h2>

            <div className="mt-4 rounded-2xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-sm">
              {/* Hospital / Chamber header */}
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-primary-200">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M3 21h18" />
                    <path d="M5 21V7l7-4 7 4v14" />
                    <path d="M9 10h6M12 7v6M9 21v-4a3 3 0 0 1 6 0v4" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-bold leading-snug text-white">
                    {footer.chamberHospital}
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-primary-100/75">
                    {footer.chamberAddress}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="mt-4 flex items-start gap-3 border-t border-white/10 pt-4">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary-200"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <div className="space-y-1 text-xs leading-5 text-primary-100/85">
                  {footer.chamberHours.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>

              {/* Two side-by-side pill buttons */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-primary shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary-50"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  >
                    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                    <line x1="9" x2="9" y1="3" y2="18" />
                    <line x1="15" x2="15" y1="6" y2="21" />
                  </svg>
                  <span className="truncate">{footer.viewMap}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3 w-3 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>

                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/35 bg-transparent px-3.5 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-primary"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <span className="truncate">{footer.reviewGoogle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-white/15 pt-6">
          <div className="flex flex-col gap-3 text-xs text-primary-100/75 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <p>
                © {site.copyrightYear} {dict.brand}. {footer.rights}
              </p>
              <span aria-hidden="true" className="text-white/25">
                |
              </span>
              <Link
                href={`/${locale}/guide`}
                className="transition-colors hover:text-white hover:underline"
              >
                {dict.nav.guide}
              </Link>
              <span aria-hidden="true" className="text-white/25">
                |
              </span>
              <LanguageSwitch
                toLocale={footer.switchTo}
                label={footer.switchLabel}
                variant="link"
                className="font-semibold text-white/90 transition-colors hover:text-white hover:underline"
              />
            </div>

            <p className="text-primary-100/80">
              {footer.creditLabel}{" "}
              <a
                href="https://www.believerssoftware.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white transition-colors hover:text-primary-200 hover:underline"
              >
                Believers Software
              </a>
            </p>
          </div>

          <p className="mt-4 text-[11px] leading-5 text-white/55">
            {footer.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
