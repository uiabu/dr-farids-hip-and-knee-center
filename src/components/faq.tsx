"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { faqVisuals } from "@/lib/faq";
import Reveal from "./reveal";

export default function Faq({ dict }: { dict: Dictionary }) {
  const { faq } = dict;
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activeItem = faq.items[activeIndex] ?? faq.items[0];
  const activeVisual = faqVisuals[activeIndex] ?? faqVisuals[0];

  const handleSelect = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-white py-16 font-[family-name:var(--font-inter),var(--font-hind-siliguri),sans-serif] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        {/* Top Row: Eyebrow & Heading spanning above both columns */}
        <Reveal>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3.5 py-1 text-xs font-bold tracking-[0.12em] uppercase text-primary-400">
              {faq.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl leading-[1.2] font-extrabold tracking-tight text-balance text-primary-600 sm:text-4xl">
              {faq.title}
            </h2>
          </div>
        </Reveal>

        {/* Bottom Two Equal-Top Columns: FAQ List (left) + Medical Image (right) */}
        <div className="mt-8 grid items-start gap-8 md:grid-cols-2 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
          {/* Left column: Single-open FAQ Accordion */}
          <div className="w-full min-w-0 space-y-3 md:min-h-[485px]">
            {faq.items.map((item, index) => {
              const isOpen = index === activeIndex;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-trigger-${index}`;

              return (
                <div
                  key={item.q}
                  className={`relative w-full overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isOpen
                      ? "border-primary-300 bg-primary-50 shadow-xs"
                      : "border-primary-100/80 bg-primary-50/55 hover:border-primary-200 hover:bg-primary-50/85"
                  }`}
                >
                  {/* Active medical-blue edge indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-2.5 left-0 w-1 rounded-r-full transition-opacity duration-200 ${
                      isOpen ? "bg-primary opacity-100" : "opacity-0"
                    }`}
                  />

                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleSelect(index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span
                      className={`text-pretty text-[15px] transition-colors sm:text-base ${
                        isOpen
                          ? "font-semibold text-primary-700"
                          : "font-medium text-primary-600"
                      }`}
                    >
                      {item.q}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                        isOpen
                          ? "bg-primary text-white"
                          : "bg-white text-primary-400 shadow-2xs"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-90" : ""
                        }`}
                      >
                        <path d="m9 6 6 6-6 6" />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={
                          prefersReducedMotion
                            ? { height: "auto", opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { height: 0, opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.25,
                          ease: "easeOut",
                        }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-pretty text-sm leading-6 text-zinc-600 sm:text-[15px]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right column: Fixed-size Large Contextual Medical Image */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-primary-100 bg-primary-50 shadow-md shadow-primary-900/10 md:aspect-auto md:h-[485px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={`${activeIndex}-${activeVisual.image}`}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.35,
                  ease: "easeOut",
                }}
                className={`absolute inset-0 ${activeVisual.backdropClass ?? ""}`}
              >
                <Image
                  src={activeVisual.image}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 42vw, (min-width: 768px) 46vw, 94vw"
                  className={`object-cover ${activeVisual.objectPosition}`}
                />
              </motion.div>
            </AnimatePresence>

            {/* Subtle bottom gradient + contextual label & helpful tip */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary-950/85 via-primary-950/45 to-transparent"
            />

            <div className="pointer-events-none absolute top-4 left-4 z-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeItem.category}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.2,
                    ease: "easeOut",
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] uppercase text-primary-600 shadow-sm backdrop-blur-xs"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-primary-400"
                  />
                  {activeItem.category}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 rounded-xl border border-white/15 bg-primary-950/60 px-4 py-3 text-white backdrop-blur-md">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeItem.tip}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.2,
                    ease: "easeOut",
                  }}
                >
                  <p className="text-[11px] font-bold tracking-wider uppercase text-primary-200">
                    {faq.tipLabel}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-pretty text-xs leading-5 text-white/95 sm:text-[13px]">
                    {activeItem.tip}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
