"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { treatedCases, type TreatedCaseVariant } from "@/lib/treated-cases";
import Reveal from "./reveal";

function RadiographArtwork({ variant }: { variant: TreatedCaseVariant }) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 400 230"
      className="h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${gradId}-bg`} cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#1e3148" />
          <stop offset="65%" stopColor="#0e1a29" />
          <stop offset="100%" stopColor="#060c14" />
        </radialGradient>
        <linearGradient id={`${gradId}-bone`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#b8cde0" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#dbeafe" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#94b0ca" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={`${gradId}-metal`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>

      <rect width="400" height="230" fill={`url(#${gradId}-bg)`} />

      {/* Subtle radiographic vignette grids */}
      <circle cx="100" cy="115" r="95" fill="#4185c8" fillOpacity="0.06" />
      <circle cx="300" cy="115" r="95" fill="#4185c8" fillOpacity="0.08" />

      {(variant === "knee-replacement" || variant === "revision-knee") && (
        <>
          {/* BEFORE: Arthritic knee joint (left) */}
          <g transform="translate(100 115)">
            <path
              d="M-28,-115 L-22,-32 C-28,-14 -36,-2 -34,10 C-26,16 -10,13 0,11 C10,13 26,16 34,10 C36,-2 28,-14 22,-32 L28,-115 Z"
              fill={`url(#${gradId}-bone)`}
            />
            <path
              d="M-32,20 C-20,16 20,16 32,20 C35,34 24,42 22,58 L26,115 L-26,115 L-22,58 C-24,42 -35,34 -32,20 Z"
              fill={`url(#${gradId}-bone)`}
            />
            {/* Narrowed joint space / osteophyte shadow */}
            <path
              d="M-28,15 Q0,18 28,15"
              stroke="#0a1521"
              strokeWidth="3.5"
              fill="none"
            />
          </g>

          {/* AFTER: Knee implant (right) */}
          <g transform="translate(300 115)">
            <path
              d="M-28,-115 L-22,-34 L22,-34 L28,-115 Z"
              fill={`url(#${gradId}-bone)`}
            />
            <path
              d="M-26,38 L-22,58 L-26,115 L26,115 L22,58 L26,38 Z"
              fill={`url(#${gradId}-bone)`}
            />
            {variant === "revision-knee" && (
              <>
                <rect
                  x="-7"
                  y="-96"
                  width="14"
                  height="64"
                  rx="5"
                  fill={`url(#${gradId}-metal)`}
                />
                <rect
                  x="-6"
                  y="44"
                  width="12"
                  height="56"
                  rx="5"
                  fill={`url(#${gradId}-metal)`}
                />
              </>
            )}
            {/* Femoral component */}
            <path
              d="M-33,-34 C-36,-10 -33,8 -20,12 C-8,14 -3,6 0,6 C3,6 8,14 20,12 C33,8 36,-10 33,-34 C22,-28 -22,-28 -33,-34 Z"
              fill={`url(#${gradId}-metal)`}
            />
            {/* Polyethylene spacer */}
            <rect
              x="-29"
              y="14"
              width="58"
              height="6"
              rx="2"
              fill="#64748b"
              fillOpacity="0.45"
            />
            {/* Tibial tray & keel */}
            <path
              d="M-33,22 L33,22 L30,31 L9,31 L6,56 L-6,56 L-9,31 L-30,31 Z"
              fill={`url(#${gradId}-metal)`}
            />
          </g>
        </>
      )}

      {(variant === "hip-replacement" || variant === "complex-joint") && (
        <>
          {/* BEFORE: Arthritic / fractured hip (left) */}
          <g transform="translate(100 115)">
            {/* Pelvis / acetabulum */}
            <path
              d="M-68,-92 C-42,-82 -14,-54 -8,-24 C-2,-4 -14,16 -34,20 C-56,24 -76,4 -76,-24 C-76,-48 -78,-72 -68,-92 Z"
              fill={`url(#${gradId}-bone)`}
              fillOpacity="0.72"
            />
            {/* Femoral head & shaft */}
            <circle cx="-18" cy="-8" r="21" fill={`url(#${gradId}-bone)`} />
            <path
              d="M-10,6 C10,16 26,34 30,56 L38,115 L6,115 L-2,48 C-6,32 -16,22 -28,12 Z"
              fill={`url(#${gradId}-bone)`}
            />
            {variant === "complex-joint" && (
              <path
                d="M-6,12 L16,26"
                stroke="#0a1521"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            )}
          </g>

          {/* AFTER: Total hip prosthesis (right) */}
          <g transform="translate(300 115)">
            <path
              d="M-68,-92 C-42,-82 -14,-54 -8,-24 C-2,-4 -14,16 -34,20 C-56,24 -76,4 -76,-24 C-76,-48 -78,-72 -68,-92 Z"
              fill={`url(#${gradId}-bone)`}
              fillOpacity="0.72"
            />
            <path
              d="M12,18 L34,42 L40,115 L4,115 L-4,44 Z"
              fill={`url(#${gradId}-bone)`}
              fillOpacity="0.78"
            />
            {/* Acetabular cup */}
            <path
              d="M-40,-28 A26,26 0 0,1 2,-28 L-10,-8 Z"
              fill={`url(#${gradId}-metal)`}
              fillOpacity="0.92"
            />
            {/* Prosthetic ball head */}
            <circle cx="-16" cy="-14" r="16" fill={`url(#${gradId}-metal)`} />
            {/* Prosthetic neck & femoral stem */}
            <path
              d="M-8,-6 L10,12 L24,24 L26,104 L12,104 L2,30 L-16,6 Z"
              fill={`url(#${gradId}-metal)`}
            />
          </g>
        </>
      )}

      {variant === "acl-reconstruction" && (
        <>
          {/* BEFORE: Knee AP view (left) */}
          <g transform="translate(100 115)">
            <path
              d="M-28,-115 L-24,-30 C-30,-10 -34,6 -22,12 C-8,15 -4,6 0,6 C4,6 8,15 22,12 C34,6 30,-10 24,-30 L28,-115 Z"
              fill={`url(#${gradId}-bone)`}
            />
            <path
              d="M-32,20 C-18,16 18,16 32,20 L26,115 L-26,115 Z"
              fill={`url(#${gradId}-bone)`}
            />
          </g>

          {/* AFTER: Knee AP with fixation screws / graft hardware (right) */}
          <g transform="translate(300 115)">
            <path
              d="M-28,-115 L-24,-30 C-30,-10 -34,6 -22,12 C-8,15 -4,6 0,6 C4,6 8,15 22,12 C34,6 30,-10 24,-30 L28,-115 Z"
              fill={`url(#${gradId}-bone)`}
            />
            <path
              d="M-32,20 C-18,16 18,16 32,20 L26,115 L-26,115 Z"
              fill={`url(#${gradId}-bone)`}
            />
            {/* Fixation screws & plate */}
            <rect
              x="13"
              y="32"
              width="7"
              height="40"
              rx="3"
              fill={`url(#${gradId}-metal)`}
            />
            <rect
              x="-16"
              y="38"
              width="34"
              height="5"
              rx="2"
              transform="rotate(-8 0 40)"
              fill={`url(#${gradId}-metal)`}
            />
            <rect
              x="-14"
              y="60"
              width="32"
              height="5"
              rx="2"
              transform="rotate(6 0 62)"
              fill={`url(#${gradId}-metal)`}
            />
          </g>
        </>
      )}

      {variant === "knee-arthroscopy" && (
        <>
          {/* BEFORE: Lateral bent knee (left) */}
          <g transform="translate(100 115)">
            <path
              d="M-56,-95 L-18,-20 C-8,-2 12,12 22,2 C28,-6 18,-24 8,-36 L-26,-105 Z"
              fill={`url(#${gradId}-bone)`}
            />
            <path
              d="M-12,24 C4,16 26,22 24,36 L-8,112 L-38,104 L-12,42 Z"
              fill={`url(#${gradId}-bone)`}
            />
            <ellipse
              cx="28"
              cy="-6"
              rx="8"
              ry="13"
              transform="rotate(-15 28 -6)"
              fill={`url(#${gradId}-bone)`}
            />
          </g>

          {/* AFTER: Clean lateral knee joint space (right) */}
          <g transform="translate(300 115)">
            <path
              d="M-50,-98 L-16,-22 C-6,-4 14,8 22,-2 C28,-10 16,-26 8,-38 L-20,-105 Z"
              fill={`url(#${gradId}-bone)`}
            />
            <path
              d="M-10,22 C6,14 26,20 24,34 L-4,112 L-34,104 L-10,40 Z"
              fill={`url(#${gradId}-bone)`}
            />
            <ellipse
              cx="29"
              cy="-8"
              rx="8"
              ry="13"
              transform="rotate(-15 29 -8)"
              fill={`url(#${gradId}-bone)`}
            />
          </g>
        </>
      )}
    </svg>
  );
}

function CaseComparisonCard({
  title,
  slug,
  variant,
  locale,
  beforeLabel,
  afterLabel,
  sliderAria,
  beforeImage,
  afterImage,
}: {
  title: string;
  slug: string;
  variant: TreatedCaseVariant;
  locale: string;
  beforeLabel: string;
  afterLabel: string;
  sliderAria: string;
  beforeImage?: string;
  afterImage?: string;
}) {
  const [split, setSplit] = useState(50);

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-primary-100/90 bg-white shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-900/5">
      {/* Before / After radiographic comparison viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b1522]">
        {beforeImage && afterImage ? (
          <>
            <Image
              src={afterImage}
              alt={`${title} — ${afterLabel}`}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 94vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              <Image
                src={beforeImage}
                alt={`${title} — ${beforeLabel}`}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 94vw"
                className="object-cover"
              />
            </div>
          </>
        ) : (
          <RadiographArtwork variant={variant} />
        )}

        {/* Before & After labels */}
        <span className="pointer-events-none absolute top-3 left-3 z-[2] rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary-700 shadow-sm">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 z-[2] rounded-full bg-primary-400 px-3 py-1 text-xs font-semibold text-white shadow-sm">
          {afterLabel}
        </span>

        {/* Divider line & circular comparison handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-[3] -translate-x-1/2"
          style={{ left: `${split}%` }}
        >
          <div className="h-full w-0.5 bg-white/80" />
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-primary-950/75 text-white shadow-md backdrop-blur-sm">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M9 7 4 12l5 5V7Zm6 0v10l5-5-5-5Z" />
            </svg>
          </div>
        </div>

        {/* Accessible range slider for dragging the comparison split */}
        <input
          type="range"
          min={15}
          max={85}
          value={split}
          aria-label={`${title} — ${sliderAria}`}
          onChange={(event) => setSplit(Number(event.target.value))}
          className="absolute inset-0 z-[4] h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      {/* Card footer */}
      <Link
        href={`/${locale}/conditions/${slug}`}
        className="flex flex-1 items-center justify-between gap-3 px-4 py-3.5 sm:px-5"
      >
        <span className="font-bold text-primary-600 transition-colors group-hover:text-primary-400 sm:text-[17px]">
          {title}
        </span>
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-white"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
      </Link>
    </div>
  );
}

export default function TreatedPatients({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  const { treatedPatients } = dict;
  const accentAt = treatedPatients.accent
    ? treatedPatients.title.indexOf(treatedPatients.accent)
    : -1;
  const hasAccent = accentAt > -1;
  const beforeAccent = hasAccent
    ? treatedPatients.title.slice(0, accentAt)
    : treatedPatients.title;
  const afterAccent = hasAccent
    ? treatedPatients.title.slice(accentAt + treatedPatients.accent.length)
    : "";

  return (
    <section
      id="results"
      className="scroll-mt-20 bg-gradient-to-b from-white via-primary-50/35 to-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-0.5 w-6 rounded-full bg-primary-300"
              />
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-primary-400">
                {treatedPatients.eyebrow}
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-primary-600 sm:text-4xl">
              {beforeAccent}
              {hasAccent && (
                <span className="text-primary-300">{treatedPatients.accent}</span>
              )}
              {afterAccent}
            </h2>

            <p className="mt-3 max-w-2xl text-pretty text-base leading-7 text-zinc-600 sm:text-lg">
              {treatedPatients.sub}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatedCases.map((item, index) => (
            <Reveal key={item.key} delay={index * 60} className="h-full">
              <CaseComparisonCard
                title={treatedPatients.cases[item.key].title}
                slug={item.slug}
                variant={item.variant}
                locale={locale}
                beforeLabel={treatedPatients.beforeLabel}
                afterLabel={treatedPatients.afterLabel}
                sliderAria={treatedPatients.sliderAria}
                beforeImage={item.beforeImage}
                afterImage={item.afterImage}
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-10 flex justify-center">
            <a
              href="#videos"
              className="inline-flex items-center gap-2.5 rounded-full bg-primary-400 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-primary-900/10 transition-all hover:-translate-y-0.5 hover:bg-primary sm:text-base"
            >
              {treatedPatients.cta}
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
