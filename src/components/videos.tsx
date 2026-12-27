"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import { videoItems, type VideoKey } from "@/lib/videos";
import Reveal from "./reveal";
import VideoModal from "./video-modal";

function VideoThumbnailIllustration({ videoKey }: { videoKey: VideoKey }) {
  switch (videoKey) {
    case "kneeOsteoarthritis":
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#c9dced] via-[#9bbad6] to-[#1a3a5c]">
          <Image
            src="/images/home/doctor.png"
            alt=""
            width={2298}
            height={2738}
            sizes="220px"
            className="absolute bottom-0 -left-4 h-[94%] w-auto object-contain object-bottom"
          />
          <svg
            viewBox="0 0 120 150"
            fill="none"
            className="absolute right-1 bottom-0 h-full w-28"
            aria-hidden="true"
          >
            <path d="M56 12c-4 28-6 46-2 56 6 8 28 8 34-2 2-12 0-32-2-54" fill="#93c5fd" fillOpacity="0.45" />
            <path d="M52 84c6-5 30-5 36 2-2 14-4 38-4 64H56c-2-26-2-48-4-66Z" fill="#93c5fd" fillOpacity="0.45" />
            <circle cx="71" cy="76" r="18" fill="#ef4444" fillOpacity="0.35" />
            <circle cx="71" cy="76" r="9" fill="#fb923c" fillOpacity="0.7" />
          </svg>
        </div>
      );

    case "kneeArthroscopy":
      return (
        <svg viewBox="0 0 260 176" fill="none" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="arth-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e4066" />
              <stop offset="100%" stopColor="#0f253b" />
            </linearGradient>
          </defs>
          <rect width="260" height="176" fill="url(#arth-bg)" />
          {/* Surgical drape & knee contour */}
          <path d="M0 95c50-25 120-25 190 5l70 28v48H0V95Z" fill="#2563eb" fillOpacity="0.45" />
          <ellipse cx="145" cy="116" rx="68" ry="38" fill="#e2b494" />
          <ellipse cx="145" cy="116" rx="68" ry="38" fill="#1d4ed8" fillOpacity="0.18" />
          {/* Arthroscope & surgical instrument */}
          <path d="M24 44 128 98" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
          <path d="M10 36 44 54" stroke="#64748b" strokeWidth="11" strokeLinecap="round" />
          <path d="M62 128 134 114" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
          <path d="M22 136 74 125" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" />
          <circle cx="132" cy="100" r="7" fill="#38bdf8" fillOpacity="0.45" />
        </svg>
      );

    case "aclInjuryShort":
      return (
        <svg viewBox="0 0 160 176" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="160" height="176" fill="#e5edf5" />
          <circle cx="128" cy="36" r="34" fill="#cbdbeb" fillOpacity="0.55" />
          {/* Anatomical knee model */}
          <path d="M66 30h24l-2 42c-6 5-16 5-20 0l-2-42Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
          <path d="M64 88c6-4 22-4 28 0l-2 52H66l-2-52Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
          <path d="M74 72 86 92" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="78" cy="83" rx="14" ry="4.5" fill="#38bdf8" fillOpacity="0.5" />
          <rect x="52" y="140" width="52" height="10" rx="5" fill="#cbd5e1" />
          {/* Pointer */}
          <path d="M150 94 90 84" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case "rehabTipsShort":
      return (
        <svg viewBox="0 0 160 176" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="160" height="176" fill="#dbe6f2" />
          <rect x="14" y="138" width="132" height="22" rx="6" fill="#2c6196" />
          {/* Stepping legs */}
          <path d="M68 18h20l-4 58-22-4 6-54Z" fill="#0f253b" />
          <path d="M88 18h20l8 62-22 2-6-64Z" fill="#183d62" />
          <path d="M66 74 58 124h14l10-48" fill="#d8a888" />
          <path d="M96 78 108 118h14l-6-42" fill="#d8a888" />
          {/* Sneakers */}
          <path d="M44 128c0-5 8-8 22-8h10v14H44v-6Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M102 120c0-5 8-8 22-8h10v14h-32v-6Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
        </svg>
      );

    case "totalHipReplacement":
      return (
        <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#c9dced] via-[#9bbad6] to-[#1a3a5c]">
          <Image
            src="/images/home/doctor.png"
            alt=""
            width={2298}
            height={2738}
            sizes="220px"
            className="absolute bottom-0 -left-4 h-[94%] w-auto object-contain object-bottom"
          />
          <svg
            viewBox="0 0 120 150"
            fill="none"
            className="absolute right-0 bottom-0 h-full w-28"
            aria-hidden="true"
          >
            <path
              d="M52 24c14 6 24 20 26 36 2 14-8 26-22 28-14 2-24-10-22-26 2-14 6-28 18-38Z"
              fill="#93c5fd"
              fillOpacity="0.4"
            />
            <circle cx="72" cy="70" r="10" fill="#ffffff" fillOpacity="0.92" />
            <path d="M78 74 96 92 92 142 82 142 78 96 68 78Z" fill="#ffffff" fillOpacity="0.9" />
            <circle cx="72" cy="70" r="20" fill="#60a5fa" fillOpacity="0.25" />
          </svg>
        </div>
      );
  }
}

export default function Videos({ dict }: { dict: Dictionary }) {
  const { videos } = dict;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  const accentAt = videos.accent ? videos.title.indexOf(videos.accent) : -1;
  const hasAccent = accentAt > -1;
  const beforeAccent = hasAccent ? videos.title.slice(0, accentAt) : videos.title;
  const afterAccent = hasAccent
    ? videos.title.slice(accentAt + videos.accent.length)
    : "";

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  return (
    <section
      id="videos"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-primary-50/45 via-primary-50/75 to-white py-16 sm:py-20"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-white/75 blur-2xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-primary-100/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-primary-300" />
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-primary-400">
                <span className="flex h-4 w-6 items-center justify-center rounded bg-[#FF0000] text-white">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-2.5 w-2.5" aria-hidden="true">
                    <path d="M8 5.14v13.72l11-6.86L8 5.14Z" />
                  </svg>
                </span>
                {videos.eyebrow}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-primary-300" />
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-primary-600 sm:text-4xl lg:text-[42px]">
              {beforeAccent}
              {hasAccent && (
                <span className="text-primary-300">{videos.accent}</span>
              )}
              {afterAccent}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-7 text-zinc-600 sm:text-lg">
              {videos.sub}
            </p>
          </div>
        </Reveal>

        <div className="relative mt-10 flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label={videos.prevLabel}
            className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-primary-100 bg-white text-primary shadow-sm transition-all hover:border-primary hover:bg-primary hover:text-white md:flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div
            ref={trackRef}
            className="flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {videoItems.map((item, index) => {
              const copy = videos.items[item.key];
              const isShort = item.kind === "short";
              return (
                <Reveal
                  key={item.key}
                  delay={index * 60}
                  className={
                    isShort
                      ? "w-[172px] shrink-0 snap-start lg:w-auto lg:flex-[0.82]"
                      : "w-[260px] shrink-0 snap-start lg:w-auto lg:flex-[1.35]"
                  }
                >
                  <button
                    type="button"
                    onClick={() => setActiveVideoIndex(index)}
                    aria-label={copy.title}
                    className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-primary-100/90 bg-white text-left shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="relative h-44 w-full overflow-hidden bg-primary-100">
                      {item.thumbnail ? (
                        <Image
                          src={item.thumbnail}
                          alt={copy.title}
                          fill
                          sizes="(min-width: 1024px) 22vw, 260px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="h-full w-full transition-transform duration-300 group-hover:scale-105">
                          <VideoThumbnailIllustration videoKey={item.key} />
                        </div>
                      )}

                      {isShort ? (
                        <>
                          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-zinc-900/80 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-sm bg-[#FF0000]">
                              <svg viewBox="0 0 24 24" fill="currentColor" className="h-2.5 w-2.5" aria-hidden="true">
                                <path d="M8 5.14v13.72l11-6.86L8 5.14Z" />
                              </svg>
                            </span>
                            {videos.shortsBadge}
                          </span>
                          <span
                            aria-hidden="true"
                            className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF0000]/90 text-white opacity-90 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:opacity-100"
                          >
                            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5 translate-x-0.5">
                              <path d="M8 5.14v13.72l11-6.86L8 5.14Z" />
                            </svg>
                          </span>
                        </>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="absolute top-1/2 left-1/2 flex h-9 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-[#FF0000] text-white shadow-lg transition-transform duration-300 group-hover:scale-110"
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5 translate-x-0.5">
                            <path d="M8 5.14v13.72l11-6.86L8 5.14Z" />
                          </svg>
                        </span>
                      )}

                      <span className="absolute right-2 bottom-2 rounded-md bg-zinc-900/80 px-1.5 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                        {item.duration}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-3.5">
                      <h3 className="line-clamp-2 text-sm font-bold leading-5 text-primary-600 transition-colors group-hover:text-primary-400">
                        {copy.title}
                      </h3>

                      <div className="mt-2.5 space-y-1 text-xs text-zinc-500">
                        {!isShort && (
                          <p className="truncate font-medium text-zinc-600">
                            {videos.author}
                          </p>
                        )}
                        <p className="inline-flex items-center gap-1.5">
                          {!isShort && (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true">
                              <polygon points="6 4 20 12 6 20 6 4" />
                            </svg>
                          )}
                          <span>{copy.meta}</span>
                        </p>
                      </div>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label={videos.nextLabel}
            className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-primary-100 bg-white text-primary shadow-sm transition-all hover:border-primary hover:bg-primary hover:text-white md:flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <Reveal delay={180}>
          <div className="mt-9 flex justify-center">
            <a
              href={site.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-700 sm:text-base"
            >
              {videos.cta}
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

      {activeVideoIndex !== null && (
        <VideoModal
          items={videoItems}
          activeIndex={activeVideoIndex}
          videosDict={videos}
          onClose={() => setActiveVideoIndex(null)}
          onSelectIndex={setActiveVideoIndex}
        />
      )}
    </section>
  );
}
