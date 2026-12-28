"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import { heroSlides } from "@/lib/hero-slides";
import Reveal from "./reveal";

const SLIDE_INTERVAL_MS = 5000;

export default function Hero({ dict }: { dict: Dictionary }) {
  const { hero, credentials } = dict;
  const count = heroSlides.length;
  const firstImageSlideIndex = heroSlides.findIndex((s) => s.image);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (count < 2) return;
    const timer = setInterval(
      () => setActive((current) => (current + 1) % count),
      SLIDE_INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, [count]);

  const goTo = (index: number) => setActive((index + count) % count);

  // Slide text for the active image (hero-slides points at a hero.slides key).
  const slide = hero.slides[heroSlides[active].text];
  const accentAt = slide.accent ? slide.headline.indexOf(slide.accent) : -1;
  const hasAccent = accentAt > -1;
  const beforeAccent = hasAccent
    ? slide.headline.slice(0, accentAt)
    : slide.headline;
  const afterAccent = hasAccent
    ? slide.headline.slice(accentAt + slide.accent.length)
    : "";
  const { accent, sub } = slide;

  return (
    <section className="relative overflow-hidden bg-primary-50">
      {/* Fixed background — stays put while the slides change. */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/home/hero/hero-main-bg.png?v=2"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-4 sm:pt-6">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
          {/* Slide content — the designation pill and CTA buttons stay put;
              the title and description re-animate on every slide. */}
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block rounded-full bg-primary-100/90 px-4 py-2 text-xs font-semibold text-primary-900 sm:text-sm">
              {hero.designation}
            </span>

            <div key={active} aria-live="polite">
              <div className="mt-5 overflow-hidden">
                <h1 className="animate-hero-rise text-4xl leading-[1.12] font-extrabold tracking-tight text-balance text-primary-600 sm:text-5xl">
                  {beforeAccent}
                  {hasAccent && (
                    <span className="text-primary-400">{accent}</span>
                  )}
                  {afterAccent}
                </h1>
              </div>

              <div className="mt-5 overflow-hidden">
                <p className="animate-hero-rise max-w-xl text-base leading-7 text-zinc-600 [animation-delay:120ms] sm:text-lg sm:leading-8">
                  {sub}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#appointment"
                className="btn-glow flex h-12 items-center justify-center gap-2.5 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-700"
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
                {hero.ctaBook}
              </a>
              <a
                href={site.phones[0].href}
                className="flex h-12 items-center justify-center gap-2.5 rounded-full border border-primary-200 bg-white/90 px-6 font-semibold text-primary backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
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
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {site.phones[0].display}
              </a>
            </div>

          </div>

          {/* Slide visuals — the doctor stays put; slide images crossfade.
              `isolate` keeps the doctor's z-index inside this zone so the
              info card below always paints on top of him. On mobile the zone
              moves above the text and only the doctor shows. */}
          <div
            className="relative isolate order-first h-72 w-full sm:h-88 lg:order-none lg:h-[480px] xl:h-[500px]"
            aria-roledescription="carousel"
            aria-label={dict.brand}
          >
            {/* The doctor — permanent. Top-centred on mobile, right-anchored
                from lg up. */}
            <div
              className="absolute bottom-0 left-1/2 z-[6] h-full w-auto -translate-x-1/2 lg:left-auto lg:right-0 lg:h-[90%] lg:translate-x-0"
              aria-hidden="true"
            >
              <Image
                src="/images/home/doctor.png"
                alt=""
                width={2298}
                height={2738}
                priority
                sizes="(min-width: 1024px) 26vw, 75vw"
                className="h-full w-auto max-w-none object-contain object-bottom"
              />
            </div>

            {heroSlides.map((heroSlide, index) =>
              heroSlide.image ? (
                <div
                  key={heroSlide.image}
                  className={`absolute inset-0 hidden lg:block transition-[opacity,transform] duration-700 ease-out ${
                    index === active
                      ? "z-[2] translate-y-0 opacity-100"
                      : "z-[1] pointer-events-none translate-y-8 opacity-0"
                  }`}
                >
                  <Image
                    src={heroSlide.image}
                    alt={heroSlide.alt ?? hero.name}
                    width={heroSlide.width}
                    height={heroSlide.height}
                    priority={index === firstImageSlideIndex}
                    sizes="(min-width: 1024px) 34vw, 92vw"
                    className={`absolute bottom-0 left-0 h-[78%] w-auto max-w-none object-contain object-bottom lg:left-[-24%] lg:h-[90%] ${
                      index === active ? "animate-hero-img-in" : ""
                    }`}
                  />
                </div>
              ) : null,
            )}
          </div>
        </div>

        {/* Floating info bar. */}
        <Reveal delay={150}>
          <div
            className={`relative z-10 mx-auto mt-8 grid gap-px overflow-hidden rounded-2xl bg-primary-100 shadow-xl shadow-primary-900/10 ring-1 ring-primary-100 sm:grid-cols-3 lg:-mt-10 ${
              count > 1 ? "mb-5" : "mb-8"
            }`}
          >
            <div className="flex items-center gap-3.5 bg-white px-6 py-5">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 shrink-0 text-primary"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7" />
              </svg>
              <span>
                <span className="block font-bold text-primary-900">
                  {credentials[0].strong}
                </span>
                <span className="mt-0.5 block text-sm text-zinc-600">
                  {credentials[0].rest}
                </span>
              </span>
            </div>
            <div className="flex items-center gap-3.5 bg-white px-6 py-5">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 shrink-0 text-primary"
                aria-hidden="true"
              >
                <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                <path d="M6 12v5c3.3 2.4 8.7 2.4 12 0v-5" />
              </svg>
              <span>
                <span className="block font-bold text-primary-900">
                  {credentials[1].strong}
                </span>
                <span className="mt-0.5 block text-sm text-zinc-600">
                  {credentials[1].rest}
                </span>
              </span>
            </div>
            <div className="flex items-center gap-3.5 bg-white px-6 py-5">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 shrink-0 text-primary"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span>
                <span className="block font-bold text-primary-900">
                  {hero.hoursLabel}
                </span>
                <span className="mt-0.5 block text-sm text-zinc-600">
                  {hero.hoursLine}
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        {count > 1 && (
          <div className="relative z-10 flex items-center justify-center gap-2 pb-6">
            {heroSlides.map((heroSlide, index) => (
              <button
                key={heroSlide.text}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`${index + 1}`}
                aria-current={index === active}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  index === active
                    ? "w-7 bg-primary"
                    : "w-2 bg-primary-300 hover:bg-primary-400"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
