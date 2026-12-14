import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

export default function Videos({ dict }: { dict: Dictionary }) {
  const { videos } = dict;
  return (
    <section className="py-16" id="videos">
      <div className="mx-auto max-w-7xl scroll-mt-20 px-4">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-950 via-primary-800 to-primary-600 px-6 py-14 text-center shadow-2xl shadow-primary-900/30 sm:px-12 sm:py-16">
            <div
              className="animate-float absolute -top-24 -left-16 h-64 w-64 rounded-full bg-primary-400/25 blur-3xl"
              aria-hidden
            />
            <div
              className="animate-float-delayed absolute -right-12 -bottom-24 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl"
              aria-hidden
            />
            <div
              className="absolute inset-0 opacity-[0.16] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:26px_26px]"
              aria-hidden
            />

            <div className="relative">
              <SectionHeading
                eyebrow={videos.eyebrow}
                title={videos.title}
                sub={videos.sub}
                align="center"
                tone="dark"
              />

              <div className="mt-9 flex flex-col items-center gap-5">
                <a
                  href={site.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={videos.cta}
                  className="group relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-primary shadow-xl transition-transform duration-300 hover:scale-105 active:scale-95"
                >
                  <span
                    className="animate-pulse-ring absolute inset-0 rounded-full bg-white/50"
                    aria-hidden
                  />
                  <span
                    className="animate-pulse-ring-delayed absolute inset-0 rounded-full bg-white/50"
                    aria-hidden
                  />
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="relative h-7 w-7 translate-x-0.5 transition-transform duration-300 group-hover:scale-110"
                    aria-hidden
                  >
                    <path d="M8 5.14v13.72c0 .8.87 1.3 1.56.88l10.54-6.86a1.05 1.05 0 0 0 0-1.76L9.56 4.26A1.04 1.04 0 0 0 8 5.14Z" />
                  </svg>
                </a>
                <a
                  href={site.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition-colors hover:text-white"
                >
                  {videos.cta}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 transition-transform duration-300 hover:translate-x-0.5"
                    aria-hidden
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
