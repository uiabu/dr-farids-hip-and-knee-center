"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import {
  videoCategories,
  videoItems,
  type VideoCategory,
  type VideoItemConfig,
  type VideoKind,
} from "@/lib/videos";
import Reveal from "./reveal";

type PlayableVideoItem = Extract<VideoItemConfig, { isPlaceholder?: false }>;

export default function Videos({
  dict,
  containerClassName = "mx-auto max-w-7xl px-4",
  sectionClassName = "scroll-mt-20 bg-white py-12 font-[family-name:var(--font-inter),var(--font-hind-siliguri),sans-serif] sm:py-16",
}: {
  dict: Dictionary;
  containerClassName?: string;
  sectionClassName?: string;
}) {
  const { videos } = dict;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<VideoKind>("video");
  const [activeCategory, setActiveCategory] = useState<VideoCategory>("all");
  const [activeVideo, setActiveVideo] = useState<PlayableVideoItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    return videoItems.filter((item) => {
      if (item.kind !== activeTab) return false;
      if (activeCategory === "all") return !item.isPlaceholder;
      return item.categories.includes(activeCategory);
    });
  }, [activeTab, activeCategory]);

  const playableItems = useMemo(
    () =>
      filteredItems.filter(
        (item): item is PlayableVideoItem => !item.isPlaceholder,
      ),
    [filteredItems],
  );

  const activeIndex = activeVideo
    ? playableItems.findIndex((item) => item.id === activeVideo.id)
    : -1;

  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      } else if (event.key === "ArrowLeft" && playableItems.length > 1) {
        const current = playableItems.findIndex((i) => i.id === activeVideo.id);
        if (current > -1) {
          setActiveVideo(
            playableItems[(current - 1 + playableItems.length) % playableItems.length],
          );
        }
      } else if (event.key === "ArrowRight" && playableItems.length > 1) {
        const current = playableItems.findIndex((i) => i.id === activeVideo.id);
        if (current > -1) {
          setActiveVideo(playableItems[(current + 1) % playableItems.length]);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideo, playableItems]);

  const resetScroll = () => {
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  const handleTabChange = (tab: VideoKind) => {
    setActiveTab(tab);
    resetScroll();
  };

  const handleCategoryChange = (category: VideoCategory) => {
    setActiveCategory(category);
    resetScroll();
  };

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = activeTab === "short" ? 260 : 380;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const stepModalVideo = (direction: -1 | 1) => {
    if (playableItems.length < 2 || activeIndex < 0) return;
    const nextIndex =
      (activeIndex + direction + playableItems.length) % playableItems.length;
    setActiveVideo(playableItems[nextIndex]);
  };

  return (
    <section id="videos" className={sectionClassName}>
      <div className={containerClassName}>
        <Reveal>
          <div className="rounded-3xl border border-primary-100 bg-primary-50/75 p-5 sm:p-7 lg:p-8">
            {/* Compact Top Header: Channel Identity (left) + Tabs, Categories & Nav (right) */}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
              {/* 1. YouTube Channel Header */}
              <a
                href={site.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex shrink-0 items-center gap-3.5"
              >
                <span className="flex h-10 w-13 shrink-0 items-center justify-center rounded-xl bg-[#FF0000] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M8 5.14v13.72l11-6.86L8 5.14Z" />
                  </svg>
                </span>
                <div>
                  <h2 className="text-base font-bold tracking-tight text-primary-600 transition-colors group-hover:text-primary-400 sm:text-lg">
                    {videos.channelName}
                  </h2>
                  <p className="mt-0.5 text-xs text-primary-600/75 sm:text-[13px]">
                    {videos.channelSub}
                  </p>
                </div>
              </a>

              {/* 2 & 3. Video Type Tabs + Category Filters + Carousel Controls */}
              <div className="flex min-w-0 flex-col gap-3 lg:items-end">
                <div className="flex items-center justify-between gap-3">
                  {/* Segmented Video / Shorts Tabs */}
                  <div
                    role="tablist"
                    aria-label={videos.channelName}
                    className="inline-flex items-center rounded-full border border-primary-100 bg-white p-1"
                  >
                    {(["video", "short"] as const).map((tab) => {
                      const active = activeTab === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => handleTabChange(tab)}
                          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-[13px] ${
                            active
                              ? "bg-primary text-primary-foreground"
                              : "bg-white text-primary-600 hover:text-primary-400"
                          }`}
                        >
                          {videos.tabs[tab]}
                        </button>
                      );
                    })}
                  </div>

                  {/* Carousel Navigation Arrows */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollTrack(-1)}
                      aria-label={videos.prevLabel}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-primary-100 bg-white text-primary-600 transition-colors hover:border-primary hover:text-primary"
                    >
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
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollTrack(1)}
                      aria-label={videos.nextLabel}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-700"
                    >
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
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Category Filter Pills */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap lg:justify-end [&::-webkit-scrollbar]:hidden">
                  {videoCategories.map((category) => {
                    const active = activeCategory === category.id;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleCategoryChange(category.id)}
                        className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-[13px] ${
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-primary-100 bg-white text-primary-600 hover:border-primary-300 hover:text-primary-400"
                        }`}
                      >
                        {videos.categories[category.labelKey]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4. Horizontal Video Carousel */}
            <div
              ref={trackRef}
              className="mt-6 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {filteredItems.map((item) => {
                const copy = videos.items[item.key];
                const isShort = item.kind === "short";
                const widthClass = isShort
                  ? "w-[180px] sm:w-[196px] lg:w-[210px]"
                  : "w-[280px] sm:w-[320px] lg:w-[340px]";
                const aspectClass = isShort ? "aspect-[9/16]" : "aspect-video";

                if (item.isPlaceholder) {
                  return (
                    <div
                      key={item.key}
                      className={`${widthClass} flex shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-dashed border-primary-200 bg-white/85`}
                    >
                      <div
                        className={`relative flex w-full flex-col items-center justify-center bg-primary-50 p-4 text-center ${aspectClass}`}
                      >
                        <span className="rounded-full bg-primary-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                          {videos.placeholderBadge}
                        </span>
                        <p className="mt-2 text-xs text-primary-600/75">
                          {videos.placeholderNote}
                        </p>
                      </div>
                      <div className="p-3.5">
                        <p className="line-clamp-2 text-sm font-semibold leading-5 text-primary-600/85">
                          {copy.title}
                        </p>
                      </div>
                    </div>
                  );
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveVideo(item)}
                    className={`${widthClass} group flex shrink-0 cursor-pointer snap-start flex-col overflow-hidden rounded-2xl border border-primary-100 bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-md`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-primary-900 ${aspectClass}`}
                    >
                      <Image
                        src={`https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`}
                        alt={copy.title}
                        fill
                        sizes={isShort ? "210px" : "340px"}
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />

                      {!isShort && item.duration && (
                        <span className="absolute top-2.5 left-2.5 rounded-md bg-primary-900/85 px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums backdrop-blur-sm">
                          {item.duration}
                        </span>
                      )}

                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 left-1/2 flex h-10 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-[#FF0000]/95 text-white shadow-md transition-transform duration-200 group-hover:scale-110"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-4.5 w-4.5 translate-x-0.5"
                        >
                          <path d="M8 5.14v13.72l11-6.86L8 5.14Z" />
                        </svg>
                      </span>
                    </div>

                    <div className="p-3.5">
                      <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-primary-600 transition-colors group-hover:text-primary-400">
                        {copy.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary-950/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 8 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.24,
                ease: "easeOut",
              }}
              onClick={(event) => event.stopPropagation()}
              className={`w-full overflow-hidden rounded-3xl border border-primary-100/80 bg-white shadow-[0_28px_80px_-12px_rgba(6,10,15,0.65)] ${
                activeVideo.kind === "short" ? "max-w-[400px]" : "max-w-4xl"
              }`}
            >
              {/* Clean Modal Header — keeps close button clear of YouTube player controls */}
              <div className="flex items-center justify-between gap-4 border-b border-primary-100 bg-primary-50/75 px-5 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF0000] text-white shadow-xs">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M8 5.14v13.72l11-6.86L8 5.14Z" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-primary-600 sm:text-sm">
                      {videos.channelName}
                    </p>
                    <p className="truncate text-[11px] text-primary-600/70">
                      {videos.tabs[activeVideo.kind]}
                      {activeVideo.duration ? ` • ${activeVideo.duration}` : ""}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label={videos.closeLabel}
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-primary-200 bg-white text-primary-600 shadow-xs transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Framed Video Stage */}
              <div className="bg-primary-950 p-2 sm:p-3">
                <div
                  className={`relative mx-auto w-full overflow-hidden rounded-2xl bg-black ring-1 ring-white/10 ${
                    activeVideo.kind === "short"
                      ? "aspect-[9/16] max-h-[68svh]"
                      : "aspect-video"
                  }`}
                >
                  <iframe
                    key={activeVideo.id}
                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                    title={videos.items[activeVideo.key].title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              </div>

              {/* Modal Footer with Title, Prev/Next Switcher & YouTube Link */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-primary-100 bg-white px-5 py-3.5">
                <h3
                  id="video-modal-title"
                  className="min-w-0 flex-1 truncate text-sm font-bold text-primary-600 sm:text-base"
                >
                  {videos.items[activeVideo.key].title}
                </h3>

                <div className="flex shrink-0 items-center gap-2">
                  {playableItems.length > 1 && (
                    <div className="flex items-center gap-1.5 pr-1">
                      <button
                        type="button"
                        onClick={() => stepModalVideo(-1)}
                        aria-label={videos.prevLabel}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-primary-100 bg-primary-50/70 text-primary-600 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                      >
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
                          <path d="m15 18-6-6 6-6" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => stepModalVideo(1)}
                        aria-label={videos.nextLabel}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-primary-100 bg-primary-50/70 text-primary-600 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                      >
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
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </button>
                    </div>
                  )}

                  <a
                    href={activeVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50/80 px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
                  >
                    {videos.watchOnYoutube}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
