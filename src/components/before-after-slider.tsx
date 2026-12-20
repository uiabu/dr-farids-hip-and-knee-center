"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import type { TreatedCaseVariant } from "@/lib/treated-cases";
import RadiographLayer from "./radiograph-layer";

const TOUCH_DRAG_THRESHOLD_PX = 6;
const LABEL_EDGE_HIDE_PCT = 14;

function clampPercentage(value: number): number {
  return Math.min(100, Math.max(0, value));
}

export interface BeforeAfterSliderProps {
  title: string;
  variant: TreatedCaseVariant;
  beforeLabel: string;
  afterLabel: string;
  sliderAria: string;
  illustrativeLabel?: string;
  isIllustrative?: boolean;
  images?: {
    before: string;
    after: string;
  };
  imageSizes?: string;
  initialPosition?: number;
}

export default function BeforeAfterSlider({
  title,
  variant,
  beforeLabel,
  afterLabel,
  sliderAria,
  illustrativeLabel,
  isIllustrative = false,
  images,
  imageSizes = "(min-width: 1024px) 46vw, 96vw",
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const touchOriginRef = useRef<{ x: number; y: number } | null>(null);

  const [position, setPosition] = useState(() =>
    clampPercentage(initialPosition),
  );
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;
    const nextPercent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clampPercentage(nextPercent));
  }, []);

  const resetDrag = useCallback(() => {
    activePointerIdRef.current = null;
    touchOriginRef.current = null;
    setIsDragging(false);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (activePointerIdRef.current !== null) return;

    activePointerIdRef.current = event.pointerId;

    if (event.pointerType === "touch") {
      touchOriginRef.current = { x: event.clientX, y: event.clientY };
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== event.pointerId) return;

    if (!isDragging && touchOriginRef.current) {
      const dx = Math.abs(event.clientX - touchOriginRef.current.x);
      const dy = Math.abs(event.clientY - touchOriginRef.current.y);

      if (dy > TOUCH_DRAG_THRESHOLD_PX && dy >= dx) {
        // User is scrolling vertically; release touch tracking.
        resetDrag();
        return;
      }

      if (dx > TOUCH_DRAG_THRESHOLD_PX && dx > dy) {
        event.currentTarget.setPointerCapture(event.pointerId);
        setIsDragging(true);
        updateFromClientX(event.clientX);
      }
      return;
    }

    if (isDragging) {
      updateFromClientX(event.clientX);
    }
  };

  const handlePointerUpOrCancel = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (activePointerIdRef.current !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    resetDrag();
  };

  const handleLostPointerCapture = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (activePointerIdRef.current === event.pointerId) {
      resetDrag();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2;
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        event.preventDefault();
        setPosition((prev) => clampPercentage(prev - step));
        break;
      case "ArrowRight":
      case "ArrowUp":
        event.preventDefault();
        setPosition((prev) => clampPercentage(prev + step));
        break;
      case "PageDown":
        event.preventDefault();
        setPosition((prev) => clampPercentage(prev - 10));
        break;
      case "PageUp":
        event.preventDefault();
        setPosition((prev) => clampPercentage(prev + 10));
        break;
      case "Home":
        event.preventDefault();
        setPosition(0);
        break;
      case "End":
        event.preventDefault();
        setPosition(100);
        break;
      default:
        break;
    }
  };

  const roundedPosition = Math.round(position);
  const showOverlay = (isHovered || isFocused) && !isDragging;
  const showBeforeLabel = showOverlay && position >= LABEL_EDGE_HIDE_PCT;
  const showAfterLabel = showOverlay && position <= 100 - LABEL_EDGE_HIDE_PCT;
  const showIllustrativeBadge =
    Boolean(illustrativeLabel) && (isIllustrative || !images);

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={`${title} — ${sliderAria}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
      onLostPointerCapture={handleLostPointerCapture}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={() => setIsHovered(false)}
      className="relative aspect-[3/2] w-full select-none overflow-hidden rounded-[25px] bg-[#07101c] shadow-md shadow-primary-950/15 touch-pan-y cursor-ew-resize"
    >
      {/* AFTER layer (base, full frame) */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {images ? (
          <Image
            src={images.after}
            alt={`${title} — ${afterLabel}`}
            fill
            sizes={imageSizes}
            draggable={false}
            className="object-cover"
          />
        ) : (
          <RadiographLayer variant={variant} stage="after" />
        )}
      </div>

      {/* BEFORE layer (clipped smoothly from 0% to 100%) */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {images ? (
          <Image
            src={images.before}
            alt={`${title} — ${beforeLabel}`}
            fill
            sizes={imageSizes}
            draggable={false}
            className="object-cover"
          />
        ) : (
          <RadiographLayer variant={variant} stage="before" />
        )}
      </div>

      {/* Hover/focus scrim + fixed vertically-centered Before / After badges (fade out while dragging) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[25] transition-[background-color] duration-500 ${
          showOverlay ? "bg-black/45" : "bg-black/0"
        }`}
      >
        <span
          className={`absolute top-1/2 left-2.5 -translate-y-1/2 rounded-[2px] bg-white/20 px-5 leading-[38px] text-[13px] font-medium tracking-[0.1em] text-white backdrop-blur-[2px] transition-opacity duration-500 ${
            showBeforeLabel ? "opacity-100" : "opacity-0"
          } ${
            !isDragging && position >= LABEL_EDGE_HIDE_PCT
              ? "[@media(hover:none)]:opacity-90"
              : "[@media(hover:none)]:opacity-0"
          }`}
        >
          {beforeLabel}
        </span>
        <span
          className={`absolute top-1/2 right-2.5 -translate-y-1/2 rounded-[2px] bg-white/20 px-5 leading-[38px] text-[13px] font-medium tracking-[0.1em] text-white backdrop-blur-[2px] transition-opacity duration-500 ${
            showAfterLabel ? "opacity-100" : "opacity-0"
          } ${
            !isDragging && position <= 100 - LABEL_EDGE_HIDE_PCT
              ? "[@media(hover:none)]:opacity-90"
              : "[@media(hover:none)]:opacity-0"
          }`}
        >
          {afterLabel}
        </span>
      </div>

      {/* Subtle disclosure badge when illustrative demo radiographs are shown */}
      {showIllustrativeBadge && (
        <span className="pointer-events-none absolute right-3 bottom-2.5 z-[26] rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-slate-200/85 backdrop-blur-xs">
          {illustrativeLabel}
        </span>
      )}

      {/* Split vertical white divider line + accessible slider handle */}
      <div
        className="pointer-events-none absolute inset-y-0 z-30"
        style={{ left: `${position}%` }}
      >
        {/* Top vertical line (breaks cleanly above handle circle) */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 w-[3px] -translate-x-1/2 bg-white shadow-[0_3px_0_#ffffff,0_0_12px_rgba(51,51,51,0.5)]"
          style={{ bottom: "calc(50% + 22px)" }}
        />

        {/* Bottom vertical line (breaks cleanly below handle circle) */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-[3px] -translate-x-1/2 bg-white shadow-[0_-3px_0_#ffffff,0_0_12px_rgba(51,51,51,0.5)]"
          style={{ top: "calc(50% + 22px)" }}
        />

        {/* Transparent circular handle (44px total diameter, 3px solid white border) */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={`${title} — ${sliderAria}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={roundedPosition}
          aria-valuetext={`${roundedPosition}% ${beforeLabel}, ${100 - roundedPosition}% ${afterLabel}`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          className={`pointer-events-auto absolute top-1/2 left-0 flex h-[44px] w-[44px] -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-[3px] border-white bg-transparent shadow-[0_0_12px_rgba(51,51,51,0.5)] outline-none transition-transform duration-150 focus-visible:ring-4 focus-visible:ring-primary-300/80 ${
            isDragging ? "scale-105" : ""
          }`}
        >
          {/* Left arrow triangle */}
          <span
            aria-hidden="true"
            className="mr-1.5 h-0 w-0 border-y-[6px] border-r-[6px] border-y-transparent border-r-white"
          />
          {/* Right arrow triangle */}
          <span
            aria-hidden="true"
            className="ml-1.5 h-0 w-0 border-y-[6px] border-l-[6px] border-y-transparent border-l-white"
          />
        </div>
      </div>
    </div>
  );
}
