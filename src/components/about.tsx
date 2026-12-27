"use client";

import { useState } from "react";
import Image from "next/image";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import Reveal from "./reveal";

export default function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;
  const [expanded, setExpanded] = useState(false);

  const accentAt = about.accent ? about.title.indexOf(about.accent) : -1;
  const hasAccent = accentAt > -1;
  const beforeAccent = hasAccent ? about.title.slice(0, accentAt) : about.title;
  const afterAccent = hasAccent
    ? about.title.slice(accentAt + about.accent.length)
    : "";

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-gradient-to-b from-white via-primary-50/60 to-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          {/* Portrait card */}
          <Reveal variant="left">
            <div className="relative mx-auto flex h-[380px] w-full max-w-md items-end justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-primary-50 via-primary-100/65 to-primary-100/90 px-4 pt-6 sm:h-[440px] lg:h-[490px] lg:max-w-none">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-24 h-80 w-80 rounded-full bg-white/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-primary-200/20"
              />
              <Image
                src="/images/home/doctor.png"
                alt={about.title}
                width={2298}
                height={2738}
                sizes="(min-width: 1024px) 34vw, 90vw"
                className="relative z-[1] h-full w-auto object-contain object-bottom"
              />
            </div>
          </Reveal>

          {/* Doctor details */}
          <div>
            <Reveal>
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-primary-400">
                {about.eyebrow}
              </span>

              <h2 className="mt-3 text-3xl leading-[1.18] font-extrabold tracking-tight text-balance text-primary-600 sm:text-4xl lg:text-[42px]">
                {beforeAccent}
                {hasAccent && (
                  <span className="text-primary-300">{about.accent}</span>
                )}
                {afterAccent}
              </h2>

              <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-zinc-600 sm:text-lg">
                {about.summary}
              </p>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2.5 rounded-full bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4.5 w-4.5 shrink-0 text-primary-600"
                    aria-hidden="true"
                  >
                    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                    <path d="M6 12v5c3.3 2.4 8.7 2.4 12 0v-5" />
                  </svg>
                  {about.degreesBadge}
                </span>

                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpanded((current) => !current)}
                  className="btn-glow inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-700"
                >
                  {expanded ? about.showLess : about.readMore}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-4 w-4 transition-transform duration-200 ${
                      expanded ? "rotate-90" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </button>
              </div>
            </Reveal>

            {expanded && (
              <div className="mt-6 rounded-2xl border border-primary-100 bg-primary-50/50 p-5 text-sm leading-7 text-zinc-700">
                <p className="text-pretty">{about.bio}</p>
                <div className="mt-4 grid gap-3 border-t border-primary-100 pt-4 sm:grid-cols-3">
                  {about.positions.map((item) => (
                    <div key={item.strong}>
                      <p className="font-semibold text-primary-700">
                        {item.strong}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-zinc-600">
                        {item.rest}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stats row */}
            <Reveal delay={140}>
              <div className="mt-8 grid max-w-lg grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-primary-100">
                {about.stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={
                      index === 0
                        ? "sm:pr-6"
                        : index === about.stats.length - 1
                          ? "sm:pl-6"
                          : "sm:px-6"
                    }
                  >
                    <div className="text-3xl font-extrabold tracking-tight text-primary-300 sm:text-[34px]">
                      {stat.value}
                    </div>
                    <p className="mt-1 text-sm leading-5 text-zinc-600">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Connect row */}
            <Reveal delay={200}>
              <div className="mt-8 border-t border-primary-100/80 pt-6">
                <p className="text-sm font-bold text-primary-600">
                  {about.connectLabel}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={site.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50/90 text-[#1877F2] transition-transform hover:-translate-y-0.5 hover:bg-primary-100/80"
                  >
                    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                    </svg>
                  </a>

                  <a
                    href={site.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50/90 text-[#FF0000] transition-transform hover:-translate-y-0.5 hover:bg-primary-100/80"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z" />
                    </svg>
                  </a>

                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50/90 text-[#0A66C2] transition-transform hover:-translate-y-0.5 hover:bg-primary-100/80"
                  >
                    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
                      <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.11-1.66-4.56-3.88-4.56-1.79 0-2.59.98-3.04 1.67V8.5H10.14c.04.99 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1 1.85 2.47v5.9h3.38l-.3-6.48Z" />
                    </svg>
                  </a>

                  <a
                    href={site.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50/90 text-[#25D366] transition-transform hover:-translate-y-0.5 hover:bg-primary-100/80"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                      <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.16L2.5 22l4.98-1.05A9.95 9.95 0 1 0 12.04 2Zm5.8 14.04c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.83-.12-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.8-4.2-4.95-4.4-.14-.2-1.18-1.57-1.18-3 0-1.42.74-2.12 1-2.41.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.18.29.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.12.66-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.07.12.07.7-.17 1.38Z" />
                    </svg>
                  </a>

                  <span
                    aria-hidden="true"
                    className="mx-1 hidden h-6 w-px bg-primary-100 sm:inline-block"
                  />

                  <a
                    href={site.phones[0].href}
                    className="group inline-flex items-center gap-2.5 text-base font-bold text-primary-600 transition-colors hover:text-primary-400"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50/90 text-primary-400 transition-colors group-hover:bg-primary group-hover:text-white">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4.5 w-4.5"
                        aria-hidden="true"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    {site.phones[0].display}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
