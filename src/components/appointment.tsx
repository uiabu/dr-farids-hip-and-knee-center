import Link from "next/link";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import OpenBadge from "./open-badge";
import Reveal from "./reveal";

export default function Appointment({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  const { appointment } = dict;

  return (
    <section
      id="appointment"
      className="scroll-mt-20 bg-gradient-to-b from-white via-primary-50/45 to-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-primary-300" />
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-primary-400">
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
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                {appointment.homeEyebrow}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-primary-300" />
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-primary-600 sm:text-4xl lg:text-[42px]">
              {appointment.homeTitle}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-7 text-zinc-600 sm:text-lg">
              {appointment.homeSub}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[0.95fr_1.35fr_0.95fr]">
          {/* Card 1: Book an Appointment */}
          <Reveal delay={40} className="h-full">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-primary-500 p-7 text-white shadow-xl shadow-primary-900/15">
              {/* Subtle watermark calendar graphic */}
              <svg
                viewBox="0 0 120 120"
                fill="none"
                stroke="currentColor"
                strokeWidth={5}
                className="pointer-events-none absolute -top-3 -right-5 h-44 w-44 rotate-12 text-white/10"
                aria-hidden="true"
              >
                <rect x="14" y="24" width="92" height="82" rx="14" />
                <path d="M36 12v22M84 12v22M14 48h92" />
                <rect x="32" y="64" width="14" height="12" rx="2" fill="currentColor" />
                <rect x="54" y="64" width="14" height="12" rx="2" fill="currentColor" />
                <rect x="76" y="64" width="14" height="12" rx="2" fill="currentColor" />
              </svg>

              <div className="relative">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                    <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
                  </svg>
                </span>

                <h3 className="mt-4 text-2xl font-extrabold leading-tight">
                  {appointment.bookCard.title}
                </h3>

                <p className="mt-2.5 text-pretty text-sm leading-6 text-primary-100/90">
                  {appointment.bookCard.sub}
                </p>
              </div>

              <div className="relative mt-7">
                <Link
                  href={`/${locale}/contact`}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-5 py-3 text-sm font-bold text-primary-600 shadow-md transition-all hover:-translate-y-0.5 hover:bg-primary-50"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4.5 w-4.5 text-primary-400"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  {appointment.bookCard.cta}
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
            </div>
          </Reveal>

          {/* Card 2: Chamber Schedule */}
          <Reveal delay={100} className="h-full">
            <div
              id="chamber"
              className="flex h-full scroll-mt-20 flex-col justify-between rounded-3xl border border-primary-100/90 bg-white p-6 shadow-sm sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-400">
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
                <h3 className="text-xl font-extrabold text-primary-600">
                  {appointment.scheduleTitle}
                </h3>
              </div>

              <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
                {appointment.chambers.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-1 flex-col justify-between gap-4"
                  >
                    {/* Top: Chamber Location + Live Google Location Icon */}
                    <div className="rounded-2xl border border-primary-100/80 bg-primary-50/45 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-primary-500 shadow-2xs">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={1.9}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="h-4.5 w-4.5"
                              aria-hidden="true"
                            >
                              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                          </span>
                          <div>
                            <p className="font-bold text-primary-600">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-sm leading-5 text-zinc-600">
                              {item.area}
                            </p>
                          </div>
                        </div>

                        <a
                          href={site.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.name} — ${dict.topBar.mapLabel}`}
                          title={dict.topBar.mapLabel}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary-200 bg-white px-3 py-1.5 text-xs font-semibold text-primary-600 shadow-2xs transition-colors hover:border-primary hover:bg-primary hover:text-white"
                        >
                          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                          </span>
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
                            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                          <span className="hidden sm:inline">
                            {dict.topBar.mapLabel}
                          </span>
                        </a>
                      </div>
                    </div>

                    {/* Bottom: Dynamic Opening & Closing Time */}
                    <div className="rounded-2xl border border-primary-100/90 bg-white p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold tracking-wide uppercase text-primary-400">
                          {appointment.hoursTitle}
                        </span>
                        <OpenBadge
                          variant="card"
                          statusCopy={dict.status}
                          hoursLine={dict.hero.hoursLine}
                        />
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-primary-100/80 pt-3">
                        <span className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-600">
                          {item.days}
                        </span>
                        <p className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 tabular-nums">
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
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                          </svg>
                          {item.time}
                        </p>
                      </div>

                      <p className="mt-2 text-xs text-zinc-500">
                        {appointment.closedDays}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Card 3: Our Location */}
          <Reveal delay={160} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-primary-100/90 bg-white p-6 shadow-sm">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-primary-400">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.9}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4.5 w-4.5"
                      aria-hidden="true"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <h3 className="text-xl font-extrabold text-primary-600">
                    {appointment.locationTitle}
                  </h3>
                </div>

                {/* Map preview card */}
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.chamber} — ${appointment.viewMap}`}
                  className="group relative mt-4 block h-36 overflow-hidden rounded-2xl border border-primary-100 bg-primary-50/70"
                >
                  <svg
                    viewBox="0 0 320 150"
                    className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <rect width="320" height="150" fill="#edf2f7" />
                    {/* Subtle brand-tinted map zones */}
                    <path d="M18 115c25-18 52-14 68 8l12 27H18v-35Z" fill="#e1ebf5" />
                    <path d="M210 10c32 10 66 28 96 14v32c-34 12-72-4-104-16Z" fill="#cbdbeb" />
                    {/* Street grid */}
                    <path d="M-10 38 330 92M-10 102 330 56M72 -10 112 160M184 -10 152 160M266 -10 232 160" stroke="#ffffff" strokeWidth="7" />
                    <path d="M18 18 302 128" stroke="#ffffff" strokeWidth="4.5" />
                    <path d="M132 0 118 150" stroke="#cbdbeb" strokeWidth="3" />
                  </svg>

                  {/* Map pin + floating label */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-3">
                    <div className="flex items-end gap-2">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-lg ring-4 ring-white/85">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5">
                          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                        </svg>
                      </span>
                      <div className="rounded-xl bg-white/95 px-3 py-1.5 shadow-md ring-1 ring-primary-100 backdrop-blur-sm">
                        <p className="text-xs font-bold text-primary-600">
                          {site.chamber}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          {appointment.locationArea}
                        </p>
                      </div>
                    </div>
                  </div>
                </a>
              </div>

              <div className="mt-4">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-700"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-primary-200 transition-colors group-hover:text-white"
                    aria-hidden="true"
                  >
                    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                    <line x1="9" x2="9" y1="3" y2="18" />
                    <line x1="15" x2="15" y1="6" y2="21" />
                  </svg>
                  {appointment.viewMap}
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
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
