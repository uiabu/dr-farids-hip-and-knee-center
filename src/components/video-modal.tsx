"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import {
  getYouTubeEmbedUrl,
  type VideoItemConfig,
} from "@/lib/videos";

export interface VideoModalProps {
  items: VideoItemConfig[];
  activeIndex: number;
  videosDict: Dictionary["videos"];
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export default function VideoModal({
  items,
  activeIndex,
  videosDict,
  onClose,
  onSelectIndex,
}: VideoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const item = items[activeIndex];
  const copy = videosDict.items[item.key];
  const isShort = item.kind === "short";
  const count = items.length;

  // Lock background scroll and manage initial/return focus once per modal open.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, []);

  // Keyboard navigation while modal is open.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft" && count > 1) {
        event.preventDefault();
        onSelectIndex((activeIndex - 1 + count) % count);
      } else if (event.key === "ArrowRight" && count > 1) {
        event.preventDefault();
        onSelectIndex((activeIndex + 1) % count);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, count, onClose, onSelectIndex]);

  if (typeof document === "undefined") return null;

  const embedUrl = getYouTubeEmbedUrl(item);
  const externalUrl = item.url ?? site.youtubeUrl;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary-950/85 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        className={`relative flex max-h-[94vh] w-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-primary shadow-2xl shadow-black/50 ${
          isShort ? "max-w-[390px]" : "max-w-4xl"
        }`}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {isShort && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FF0000] px-2 py-0.5 text-[10px] font-bold tracking-wide text-white">
                  {videosDict.shortsBadge}
                </span>
              )}
              <h3
                id="video-modal-title"
                className="truncate text-sm font-bold text-white sm:text-base"
              >
                {copy.title}
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-primary-100/75">
              {videosDict.author} • {copy.meta} • {item.duration}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={videosDict.closeLabel}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4.5 w-4.5"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Video Player Viewport */}
        <div
          className={`relative w-full bg-black ${
            isShort ? "mx-auto aspect-[9/16] max-h-[68vh]" : "aspect-video"
          }`}
        >
          {item.videoSrc ? (
            <video
              key={item.videoSrc}
              src={item.videoSrc}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          ) : (
            <iframe
              key={`${item.key}-${embedUrl}`}
              src={embedUrl}
              title={copy.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-primary-700/70 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + count) % count)}
              aria-label={videosDict.prevLabel}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white hover:text-primary"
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
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <span className="min-w-[3rem] text-center text-xs font-semibold text-primary-100 tabular-nums">
              {activeIndex + 1} / {count}
            </span>

            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % count)}
              aria-label={videosDict.nextLabel}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white hover:text-primary"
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
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-primary"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-3.5 w-3.5 text-[#FF0000]"
              aria-hidden="true"
            >
              <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z" />
            </svg>
            <span>{videosDict.watchOnYoutube}</span>
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
