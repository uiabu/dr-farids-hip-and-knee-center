"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/app/[locale]/dictionaries";
import { conditionContent } from "@/lib/conditions";
import type { ConditionSlug } from "@/lib/conditions-types";
import { site } from "@/lib/site";

type AreaKey =
  | "shoulder"
  | "waistBack"
  | "hip"
  | "hand"
  | "knee"
  | "ankleFoot";

type Severity = "normal" | "soon" | "today" | "urgent";

const AREA_HOTSPOTS: Record<AreaKey, { x: number; y: number }> = {
  shoulder: { x: 63.5, y: 24 },
  waistBack: { x: 36, y: 49 },
  hip: { x: 57, y: 52 },
  hand: { x: 42, y: 45 },
  knee: { x: 60, y: 72.5 },
  ankleFoot: { x: 41, y: 92 },
};

const AREA_CONDITIONS: Record<AreaKey, ConditionSlug[]> = {
  shoulder: ["frozen-shoulder", "sports-rehabilitation", "injection-therapy"],
  waistBack: ["back-pain-sciatica", "injection-therapy", "sports-rehabilitation"],
  hip: ["knee-hip-osteoarthritis", "hip-replacement", "worn-joint-replacement"],
  hand: ["rheumatoid-arthritis", "fracture-care"],
  knee: [
    "knee-hip-osteoarthritis",
    "knee-replacement",
    "knee-cartilage-problems",
    "ligament-meniscus-injury",
  ],
  ankleFoot: ["heel-ankle-pain", "fracture-care"],
};

const AREA_KEYS: AreaKey[] = [
  "shoulder",
  "waistBack",
  "hip",
  "hand",
  "knee",
  "ankleFoot",
];

const SEVERITY_DOT: Record<Severity, string> = {
  normal: "bg-emerald-500",
  soon: "bg-amber-500",
  today: "bg-orange-500",
  urgent: "bg-red-500",
};

const SEVERITY_BADGE: Record<Severity, string> = {
  normal: "bg-emerald-50 text-emerald-800 border-emerald-200",
  soon: "bg-amber-50 text-amber-800 border-amber-200",
  today: "bg-orange-50 text-orange-800 border-orange-200",
  urgent: "bg-red-50 text-red-800 border-red-200",
};

const TOTAL_STEPS = 5;

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

function StepCard({
  step,
  title,
  areaLabel,
  children,
}: {
  step: number;
  title: string;
  areaLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-primary-100 bg-white p-5 shadow-sm shadow-primary-900/5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-bold text-zinc-900">{title}</h3>
        <span className="flex items-center gap-2 text-xs font-semibold text-zinc-500">
          {areaLabel ? (
            <span className="rounded-full bg-primary-50 px-2.5 py-1 font-semibold text-primary">
              {areaLabel}
            </span>
          ) : null}
          <span className="rounded-full border border-primary-100 px-2.5 py-1">
            {step}/{TOTAL_STEPS}
          </span>
        </span>
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default function PainGuide({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const t = dict.painGuide;
  const [area, setArea] = useState<AreaKey | null>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [injury, setInjury] = useState<boolean | null>(null);
  const [tingling, setTingling] = useState<boolean | null>(null);
  const [flags, setFlags] = useState<number[]>([]);
  const [resultShown, setResultShown] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const areaList = AREA_KEYS.map((key) => ({
    key,
    label: t.areas[key],
  }));

  const severity: Severity | null = useMemo(() => {
    if (area === null || duration === null) return null;
    if (flags.length > 0) return "urgent";
    if (injury === true && duration === 0) return "today";
    if (tingling === true || duration === 2) return "soon";
    return "normal";
  }, [area, duration, injury, tingling, flags]);

  const severityLabel = useMemo(() => {
    if (!severity) return null;
    return t.legend.find((item) => item.key === severity) ?? null;
  }, [severity, t]);

  const toggleFlag = (index: number) => {
    setFlags((prev) =>
      prev.includes(index) ? prev.filter((f) => f !== index) : [...prev, index],
    );
  };

  const reset = () => {
    setArea(null);
    setDuration(null);
    setInjury(null);
    setTingling(null);
    setFlags([]);
    setResultShown(false);
  };

  const showResult = () => {
    setResultShown(true);
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  const readMoreSlug =
    area !== null ? AREA_CONDITIONS[area][0] : null;
  const readMoreTitle =
    readMoreSlug !== null ? conditionContent[locale][readMoreSlug].title : null;

  const chipBase =
    "btn-glow inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors";
  const chipOff =
    "border-zinc-200 bg-white text-zinc-700 hover:border-primary-300 hover:text-primary";
  const chipOn = "border-primary bg-primary text-white";

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
      {/* Body map */}
      <div className="self-start lg:sticky lg:top-24">
        <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:max-w-full">
          <Image
            src="/images/pain-guide/body-front.webp"
            alt={t.imageAlt}
            width={760}
            height={1424}
            sizes="(max-width: 1024px) 90vw, 380px"
            className="h-auto w-full rounded-3xl border border-primary-100 bg-white shadow-sm shadow-primary-900/5"
          />
          {areaList.map(({ key, label }) => {
            const spot = AREA_HOTSPOTS[key];
            const active = area === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                aria-label={label}
                onClick={() => {
                  setArea(active ? null : key);
                  setResultShown(false);
                }}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
              >
                <span className="relative flex h-7 w-7 items-center justify-center">
                  {active ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/50" />
                  ) : null}
                  <span
                    className={`relative inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-white shadow-md transition-all duration-200 ${
                      active
                        ? "h-7 w-7 bg-primary ring-2 ring-primary/30"
                        : "bg-primary/80 group-hover:scale-110 group-hover:bg-primary"
                    }`}
                  >
                    {active ? (
                      <CheckIcon className="h-3.5 w-3.5 text-white" />
                    ) : null}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-center text-sm text-zinc-500">{t.tapHint}</p>
      </div>

      {/* Wizard */}
      <div className="space-y-5">
        {/* Legend */}
        <div className="rounded-3xl border border-primary-100 bg-white p-5 shadow-sm shadow-primary-900/5">
          <h3 className="text-sm font-bold uppercase tracking-wide text-primary-700">
            {t.legendTitle}
          </h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {t.legend.map((item) => (
              <li key={item.key} className="flex items-start gap-2.5">
                <span
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${SEVERITY_DOT[item.key as Severity]}`}
                />
                <span>
                  <span className="block text-sm font-semibold text-zinc-900">
                    {item.level}
                  </span>
                  <span className="block text-xs text-zinc-500">{item.desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Step 1: area */}
        <StepCard step={1} title={t.areaQ} areaLabel={area ? t.areas[area] : undefined}>
          <div className="flex flex-wrap gap-2">
            {areaList.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                aria-pressed={area === key}
                onClick={() => {
                  setArea(area === key ? null : key);
                  setResultShown(false);
                }}
                className={`${chipBase} ${area === key ? chipOn : chipOff}`}
              >
                {area === key ? <CheckIcon className="h-4 w-4" /> : null}
                {label}
              </button>
            ))}
          </div>
        </StepCard>

        {/* Step 2: duration */}
        {area !== null ? (
          <StepCard step={2} title={t.durationQ} areaLabel={t.areas[area]}>
            <div className="flex flex-wrap gap-2">
              {t.durations.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={duration === index}
                  onClick={() => setDuration(duration === index ? null : index)}
                  className={`${chipBase} ${duration === index ? chipOn : chipOff}`}
                >
                  {duration === index ? <CheckIcon className="h-4 w-4" /> : null}
                  {label}
                </button>
              ))}
            </div>
          </StepCard>
        ) : null}

        {/* Step 3: injury */}
        {area !== null && duration !== null ? (
          <StepCard step={3} title={t.injuryQ} areaLabel={t.areas[area]}>
            <div className="flex flex-wrap gap-2">
              {[true, false].map((value) => (
                <button
                  key={String(value)}
                  type="button"
                  aria-pressed={injury === value}
                  onClick={() => setInjury(injury === value ? null : value)}
                  className={`${chipBase} ${injury === value ? chipOn : chipOff}`}
                >
                  {injury === value ? <CheckIcon className="h-4 w-4" /> : null}
                  {value ? t.yes : t.no}
                </button>
              ))}
            </div>
          </StepCard>
        ) : null}

        {/* Step 4: tingling */}
        {area !== null && duration !== null && injury !== null ? (
          <StepCard step={4} title={t.tinglingQ} areaLabel={t.areas[area]}>
            <div className="flex flex-wrap gap-2">
              {[true, false].map((value) => (
                <button
                  key={String(value)}
                  type="button"
                  aria-pressed={tingling === value}
                  onClick={() => setTingling(tingling === value ? null : value)}
                  className={`${chipBase} ${tingling === value ? chipOn : chipOff}`}
                >
                  {tingling === value ? <CheckIcon className="h-4 w-4" /> : null}
                  {value ? t.yes : t.no}
                </button>
              ))}
            </div>
          </StepCard>
        ) : null}

        {/* Step 5: red flags */}
        {area !== null && duration !== null && injury !== null && tingling !== null ? (
          <StepCard step={5} title={t.flagsQ} areaLabel={t.areas[area]}>
            <ul className="space-y-2.5">
              {t.flags.map((flag, index) => {
                const checked = flags.includes(index);
                return (
                  <li key={flag}>
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition-colors ${
                        checked
                          ? "border-primary bg-primary-50 text-zinc-900"
                          : "border-zinc-200 bg-white text-zinc-700 hover:border-primary-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleFlag(index)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                      />
                      <span>{flag}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={showResult}
              className="btn-glow mt-4 flex h-12 w-full items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-700"
            >
              {t.showResult}
            </button>
          </StepCard>
        ) : null}

        {/* Result */}
        {resultShown && severity && severityLabel ? (
          <div
            ref={resultRef}
            id="pain-guide-result"
            className="rounded-3xl border border-primary-100 bg-white p-6 shadow-sm shadow-primary-900/5"
          >
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-lg font-bold text-zinc-900">{t.resultTitle}</h3>
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-bold ${SEVERITY_BADGE[severity]}`}
              >
                <span className={`h-2 w-2 rounded-full ${SEVERITY_DOT[severity]}`} />
                {severityLabel.level}
              </span>
            </div>

            <ul className="mt-4 space-y-2">
              {t.advice[severity].map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-sm leading-6 text-zinc-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {line}
                </li>
              ))}
            </ul>

            <h4 className="mt-5 text-sm font-bold text-zinc-900">{t.askTitle}</h4>
            <ul className="mt-2 space-y-1.5">
              {t.ask.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-sm leading-6 text-zinc-600">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-300" />
                  {line}
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              <a
                href={site.phones[0].href}
                className="btn-glow flex h-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-700"
              >
                {t.callCta} · {site.phones[0].display}
              </a>
              <Link
                href={`/${locale}/contact`}
                className="btn-glow flex h-12 items-center justify-center rounded-full border border-primary-200 bg-white text-sm font-semibold text-primary transition-colors hover:bg-primary-50"
              >
                {t.serialCta}
              </Link>
            </div>

            {readMoreSlug && readMoreTitle ? (
              <Link
                href={`/${locale}/conditions/${readMoreSlug}`}
                className="mt-2.5 flex h-12 items-center justify-center rounded-full bg-primary-50 text-sm font-semibold text-primary transition-colors hover:bg-primary-100"
              >
                {t.readMoreCta} — {readMoreTitle}
              </Link>
            ) : null}

            <p className="mt-5 rounded-2xl bg-zinc-50 p-3 text-xs leading-5 text-zinc-500">
              {t.disclaimer}
            </p>

            <button
              type="button"
              onClick={reset}
              className="mt-4 text-sm font-semibold text-primary hover:underline"
            >
              {t.restart}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
