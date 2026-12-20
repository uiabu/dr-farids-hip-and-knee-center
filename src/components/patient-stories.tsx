import Image from "next/image";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { patientStories, type PatientStoryKey } from "@/lib/patient-stories";
import { site } from "@/lib/site";
import Reveal from "./reveal";

function PatientAvatarIllustration({ storyKey }: { storyKey: PatientStoryKey }) {
  const palette =
    storyKey === "saiful"
      ? { bg: "#e2e8f0", hair: "#cbd5e1", shirt: "#475569", skin: "#d9a988" }
      : storyKey === "shafiur"
        ? { bg: "#dbeafe", hair: "#1e293b", shirt: "#1e3a8a", skin: "#d8a482" }
        : { bg: "#e0f2fe", hair: "#0f172a", shirt: "#183d62", skin: "#dcb090" };

  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full" aria-hidden="true">
      <rect width="48" height="48" fill={palette.bg} />
      <path d="M8 48c0-9 7-15 16-15s16 6 16 15" fill={palette.shirt} />
      <circle cx="24" cy="20" r="8.5" fill={palette.skin} />
      <path
        d="M15.5 18.5c1-5 4.5-8 8.5-8s7.5 3 8.5 8c-2.5-2-5.5-2.5-8.5-2.5s-6 .5-8.5 2.5Z"
        fill={palette.hair}
      />
      {storyKey !== "saiful" && (
        <path
          d="M17.5 23.5c1.5 3 4 4.5 6.5 4.5s5-1.5 6.5-4.5"
          stroke={palette.hair}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export default function PatientStories({ dict }: { dict: Dictionary }) {
  const { testimonials } = dict;
  const accentAt = testimonials.accent
    ? testimonials.title.indexOf(testimonials.accent)
    : -1;
  const hasAccent = accentAt > -1;
  const beforeAccent = hasAccent
    ? testimonials.title.slice(0, accentAt)
    : testimonials.title;
  const afterAccent = hasAccent
    ? testimonials.title.slice(accentAt + testimonials.accent.length)
    : "";

  return (
    <section
      id="stories"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-primary-50/50 via-primary-50/80 to-white py-16 sm:py-20"
    >
      {/* Subtle curved corner backdrop & knee radiograph watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/70 blur-2xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-primary-100/45 blur-3xl"
      />
      <svg
        viewBox="0 0 220 260"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-4 hidden h-64 w-56 text-primary-200/45 lg:block"
      >
        <path
          d="M135 0c-6 46-14 78-10 98 6 12 42 12 48-2 4-16-4-48-2-96"
          fill="currentColor"
        />
        <path
          d="M122 124c10-6 44-6 52 2-4 18-10 56-12 134h-32c-2-78-4-116-8-136Z"
          fill="currentColor"
        />
        <ellipse cx="148" cy="112" rx="22" ry="7" fill="currentColor" fillOpacity="0.65" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-primary-300" />
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-primary-400">
                {testimonials.eyebrow}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-primary-300" />
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-primary-600 sm:text-4xl lg:text-[42px]">
              {beforeAccent}
              {hasAccent && (
                <span className="text-primary-300">{testimonials.accent}</span>
              )}
              {afterAccent}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-7 text-zinc-600 sm:text-lg">
              {testimonials.sub}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {patientStories.map((story, index) => {
            const item = testimonials.items[story.key];
            return (
              <Reveal key={story.key} delay={index * 80} className="h-full">
                <figure className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-primary-100/80 bg-white p-6 shadow-lg shadow-primary-900/5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl">
                  {/* Soft bottom-right wave corner accent */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -bottom-12 h-32 w-44 rounded-full bg-primary-50/90"
                  />

                  <div className="relative">
                    <svg
                      viewBox="0 0 32 24"
                      fill="currentColor"
                      className="h-6 w-8 text-primary-300/80"
                      aria-hidden="true"
                    >
                      <path d="M12.6 2.2C6.8 4.4 3.2 9.2 3.2 15.2c0 4.2 2.7 7 6.4 7 3.3 0 5.7-2.4 5.7-5.6 0-3.1-2.2-5.4-5.2-5.4-.7 0-1.5.1-2.1.4.8-3.2 2.9-5.7 6.4-7.2L12.6 2.2Zm16.2 0c-5.8 2.2-9.4 7-9.4 13 0 4.2 2.7 7 6.4 7 3.3 0 5.7-2.4 5.7-5.6 0-3.1-2.2-5.4-5.2-5.4-.7 0-1.5.1-2.1.4.8-3.2 2.9-5.7 6.4-7.2l-1.8-2.2Z" />
                    </svg>

                    <blockquote className="mt-4 text-pretty text-[15px] leading-7 text-zinc-700">
                      {item.quote}
                    </blockquote>
                  </div>

                  <figcaption className="relative mt-7 flex items-center gap-3">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-primary-100">
                      {story.avatar ? (
                        <Image
                          src={story.avatar}
                          alt={item.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      ) : (
                        <PatientAvatarIllustration storyKey={story.key} />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-primary-600">
                        {item.name}
                      </div>
                      <div className="text-xs text-zinc-500">{item.role}</div>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={180}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-primary-400 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary-900/10 transition-all hover:-translate-y-0.5 hover:bg-primary"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09a7.12 7.12 0 0 1 0-4.18V7.07H2.18A10.99 10.99 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
                  />
                </svg>
              </span>
              {testimonials.reviewCta}
            </a>

            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-400 transition-colors hover:text-primary"
            >
              {testimonials.moreReviews}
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
        </Reveal>
      </div>
    </section>
  );
}
