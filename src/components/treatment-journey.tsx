"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { journeySteps, type JourneyStepKey } from "@/lib/journey-steps";
import Reveal from "./reveal";

function JourneyStepIllustration({ stepKey }: { stepKey: JourneyStepKey }) {
  switch (stepKey) {
    case "book":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="120" fill="#edf2f7" />
          <circle cx="92" cy="24" r="24" fill="#cbdbeb" fillOpacity="0.45" />
          {/* Phone body */}
          <rect x="37" y="16" width="46" height="86" rx="9" fill="#0f253b" />
          <rect x="40" y="21" width="40" height="76" rx="6" fill="#ffffff" />
          <rect x="52" y="18" width="16" height="2" rx="1" fill="#4185c8" fillOpacity="0.6" />
          {/* Calendar grid on screen */}
          <rect x="46" y="31" width="28" height="6" rx="2" fill="#cbdbeb" />
          <rect x="46" y="42" width="6" height="5" rx="1.5" fill="#cbd5e1" />
          <rect x="54" y="42" width="6" height="5" rx="1.5" fill="#cbd5e1" />
          <rect x="62" y="42" width="6" height="5" rx="1.5" fill="#cbd5e1" />
          <rect x="46" y="50" width="6" height="5" rx="1.5" fill="#cbd5e1" />
          <rect x="54" y="50" width="6" height="5" rx="1.5" fill="#4185c8" />
          <rect x="62" y="50" width="6" height="5" rx="1.5" fill="#cbd5e1" />
          <rect x="46" y="58" width="6" height="5" rx="1.5" fill="#cbd5e1" />
          <rect x="54" y="58" width="6" height="5" rx="1.5" fill="#cbd5e1" />
          <rect x="62" y="58" width="6" height="5" rx="1.5" fill="#cbd5e1" />
          {/* Confirm pill */}
          <circle cx="60" cy="77" r="9" fill="#2c6196" />
          <path d="m56.5 77 2.5 2.5 5-5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "consultation":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="120" fill="#e6eff8" />
          <circle cx="30" cy="28" r="22" fill="#ffffff" fillOpacity="0.65" />
          {/* Doctor */}
          <circle cx="44" cy="48" r="13" fill="#e2b494" />
          <path d="M32 45c1-8 7-12 13-12 7 0 12 4 12 12-4-3-10-4-13-4-4 0-8 1-12 4Z" fill="#0f253b" />
          <path d="M22 108c0-18 9-29 22-29s22 11 22 29" fill="#ffffff" />
          <path d="M35 79l9 14 9-14" stroke="#2c6196" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M35 79c-2 8 1 15 9 18 8-3 11-10 9-18" stroke="#0f253b" strokeWidth="2" fill="none" />
          {/* Patient */}
          <circle cx="82" cy="54" r="11" fill="#d8a888" />
          <path d="M72 50c1-6 6-10 11-10s10 4 10 10" fill="#94a3b8" />
          <path d="M64 108c0-15 8-24 18-24s18 9 18 24" fill="#cbdbeb" />
          {/* Clipboard / table */}
          <rect x="46" y="96" width="38" height="16" rx="4" fill="#ffffff" stroke="#8cb3d9" strokeWidth="1.5" />
        </svg>
      );
    case "diagnosis":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="120" fill="#edf2f7" />
          {/* X-ray monitor */}
          <rect x="18" y="24" width="84" height="62" rx="7" fill="#0f253b" />
          <rect x="23" y="29" width="74" height="52" rx="4" fill="#0d1e30" />
          {/* Left & right knee X-ray silhouettes */}
          <g fill="#93c5fd" fillOpacity="0.65">
            <path d="M40 34h8l-1 17c-2 2-5 2-7 0l-1-17Z" />
            <path d="M39 56c2-1 6-1 9 0l-1 18h-7l-1-18Z" />
            <path d="M71 34h8l-1 17c-2 2-5 2-7 0l-1-17Z" />
            <path d="M70 56c2-1 6-1 9 0l-1 18h-7l-1-18Z" />
          </g>
          {/* Highlighted joint gap */}
          <circle cx="44" cy="54" r="6" stroke="#4185c8" strokeWidth="2" />
          {/* Pointer */}
          <path d="M88 78 60 56" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="59" cy="55" r="2.2" fill="#4185c8" />
          {/* Stand */}
          <path d="M52 86h16l3 14H49l3-14Z" fill="#2c6196" />
        </svg>
      );
    case "plan":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="120" fill="#edf2f7" />
          {/* Knee anatomical model */}
          <path d="M36 26c0 12-4 18-3 24 2 4 14 4 16 0 1-6-3-12-3-24Z" fill="#ffffff" stroke="#8cb3d9" strokeWidth="1.5" />
          <path d="M34 57c3-2 11-2 14 0l-2 32H36l-2-32Z" fill="#ffffff" stroke="#8cb3d9" strokeWidth="1.5" />
          <ellipse cx="41" cy="53" rx="8" ry="3.5" fill="#4185c8" fillOpacity="0.45" stroke="#2c6196" strokeWidth="1.5" />
          <rect x="28" y="88" width="26" height="6" rx="3" fill="#cbdbeb" />
          {/* Treatment plan notes & pen */}
          <rect x="64" y="42" width="40" height="52" rx="5" fill="#ffffff" stroke="#cbdbeb" strokeWidth="1.5" />
          <path d="M71 54h26M71 63h22M71 72h18" stroke="#8cb3d9" strokeWidth="2.5" strokeLinecap="round" />
          <path d="m78 82 20-20 4 4-20 20-5 1 1-5Z" fill="#0f253b" />
        </svg>
      );
    case "recovery":
      return (
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="120" fill="#e6eff8" />
          {/* Rehab hallway perspective & parallel bars */}
          <path d="M16 98 32 66M104 98 88 66" stroke="#8cb3d9" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 74v26M90 74v26" stroke="#4185c8" strokeWidth="2.5" strokeLinecap="round" />
          {/* Recovering patient */}
          <circle cx="50" cy="40" r="9.5" fill="#d8a888" />
          <path d="M41 37c2-5 6-7 10-7 5 0 8 3 8 8" fill="#cbd5e1" />
          <rect x="40" y="51" width="20" height="24" rx="6" fill="#183d62" />
          <path d="M43 75 40 100M57 75l4 25" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
          {/* Physiotherapist */}
          <circle cx="75" cy="44" r="8.5" fill="#d8a888" />
          <path d="M67 42c1-5 5-7 9-7 4 0 7 2 7 7" fill="#0f253b" />
          <rect x="66" y="54" width="18" height="22" rx="5" fill="#4185c8" />
          <path d="M70 76 68 100M80 76l2 24" stroke="#2c6196" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function TreatmentJourney({ dict }: { dict: Dictionary }) {
  const { journey } = dict;
  const timelineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(timelineRef, { once: true, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const shouldReveal = Boolean(prefersReducedMotion || isInView);

  const accentAt = journey.accent ? journey.title.indexOf(journey.accent) : -1;
  const hasAccent = accentAt > -1;
  const beforeAccent = hasAccent
    ? journey.title.slice(0, accentAt)
    : journey.title;
  const afterAccent = hasAccent
    ? journey.title.slice(accentAt + journey.accent.length)
    : "";

  return (
    <section
      id="journey"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-white via-primary-50/45 to-white py-16 sm:py-20"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary-100/35 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-primary-100/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-primary-300" />
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-primary-400">
                {journey.eyebrow}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-primary-300" />
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-primary-600 sm:text-4xl lg:text-[42px]">
              {beforeAccent}
              {hasAccent && (
                <span className="text-primary-300">{journey.accent}</span>
              )}
              {afterAccent}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-7 text-zinc-600 sm:text-lg">
              {journey.sub}
            </p>
          </div>
        </Reveal>

        <div ref={timelineRef} className="relative mt-12">
          {/* Horizontal connecting line behind the circular step visuals */}
          <motion.div
            aria-hidden="true"
            className="absolute top-[76px] right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-primary-100 via-primary-200 to-primary-100 lg:block"
            style={{ transformOrigin: "left center" }}
            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: shouldReveal ? 1 : 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 1.5, ease: "easeInOut" }
            }
          />

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {journeySteps.map((config, index) => {
              const step = journey.items[config.key];
              const isLast = index === journeySteps.length - 1;
              return (
                <li
                  key={config.key}
                  className="group relative flex flex-col items-center text-center"
                >
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute top-[76px] -right-2.5 z-10 hidden h-3 w-3 translate-x-1/2 -translate-y-1/2 lg:block"
                    >
                      <motion.span
                        className="block h-full w-full rounded-full border-2 border-primary-200 bg-white"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.7 }
                        }
                        animate={
                          shouldReveal
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.7 }
                        }
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.25,
                                ease: "easeOut",
                                delay: 0.45 + index * 0.27,
                              }
                        }
                      />
                    </span>
                  )}

                  <motion.div
                    className="relative z-[1] h-36 w-36 overflow-hidden rounded-full border-4 border-white bg-primary-50 shadow-lg shadow-primary-900/10 ring-1 ring-primary-100 sm:h-[152px] sm:w-[152px]"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.85 }
                    }
                    animate={
                      shouldReveal
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.85 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.6,
                            ease: "easeOut",
                            delay: 0.15 + index * 0.2,
                          }
                    }
                  >
                    {config.image ? (
                      <Image
                        src={config.image}
                        alt={step.title}
                        fill
                        sizes="160px"
                        className="object-cover"
                      />
                    ) : (
                      <JourneyStepIllustration stepKey={config.key} />
                    )}
                  </motion.div>

                  <span className="relative z-10 -mt-3.5 inline-flex items-center justify-center rounded-full border-2 border-white bg-primary-50 px-3.5 py-0.5 text-xs font-extrabold tracking-wider text-primary-400 shadow-sm transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    {step.number}
                  </span>

                  <h3 className="mt-3 text-base font-bold text-primary-600 transition-colors group-hover:text-primary-400 sm:text-[17px]">
                    {step.title}
                  </h3>
                  <p className="mt-1 max-w-[14rem] text-pretty text-sm leading-5 text-zinc-600">
                    {step.desc}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal delay={200}>
          <div className="mt-12 flex justify-center">
            <a
              href="#appointment"
              className="btn-glow inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-700 sm:text-base"
            >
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
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              {journey.cta}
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
