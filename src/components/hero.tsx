import Image from "next/image";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import OpenBadge from "./open-badge";
import Reveal from "./reveal";
import RotatingWord from "./rotating-word";

export default function Hero({ dict }: { dict: Dictionary }) {
  const { hero, credentials } = dict;
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-950 via-primary-800 to-primary-600">
      <div className="grid-lines-dark absolute inset-0" />
      <div className="animate-float absolute -top-24 right-[6%] h-80 w-80 rounded-full bg-primary-400/25 blur-3xl" />
      <div className="animate-float-delayed absolute bottom-[-4rem] left-[2%] h-72 w-72 rounded-full bg-primary-300/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:py-24 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-primary-100 backdrop-blur">
                {hero.designation}
              </span>
              <OpenBadge
                open={dict.status.open}
                until={dict.status.until}
                opensToday={dict.status.opensToday}
                closed={dict.status.closed}
              />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 max-w-3xl text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl md:text-5xl md:leading-[1.15]">
              {hero.headlineStart}{" "}
              <RotatingWord
                words={hero.rotating}
                className="bg-gradient-to-r from-primary-300 via-primary-100 to-primary-300 bg-clip-text font-extrabold text-transparent"
              />{" "}
              {hero.headlineEnd}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-primary-100/85">
              {hero.sub}
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-6 flex flex-wrap gap-2">
              {hero.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-primary-100 backdrop-blur transition-colors hover:border-white/40 hover:bg-white/10"
                >
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.phones[0].href}
                className="flex h-13 items-center justify-center rounded-full bg-white px-7 font-semibold text-primary-800 shadow-lg shadow-primary-950/40 transition-all hover:-translate-y-0.5 hover:bg-primary-50 hover:shadow-xl"
              >
                {hero.ctaCall} · {site.phones[0].display}
              </a>
              <a
                href="#chamber"
                className="flex h-13 items-center justify-center rounded-full border border-white/30 px-7 font-medium text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/10"
              >
                {hero.ctaLocation}
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {credentials.map((item) => (
                <div
                  key={item.strong}
                  className="flex gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-white/10"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary-300" />
                  <span>
                    <span className="block font-semibold text-white">
                      {item.strong}
                    </span>
                    <span className="mt-0.5 block text-sm text-primary-100/75">
                      {item.rest}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={400}>
            <p className="mt-7 text-sm text-primary-200/70">
              {hero.chamberLine} — {hero.hoursLine}
            </p>
          </Reveal>
        </div>

        <Reveal
          delay={200}
          className="relative mx-auto w-full max-w-[330px] lg:max-w-[380px]"
        >
          <div
            className="absolute -inset-8 rounded-[3rem] bg-primary-400/25 blur-3xl"
            aria-hidden
          />
          <div className="relative">
            <div
              className="absolute inset-0 translate-x-4 translate-y-5 rounded-t-[12rem] rounded-b-[2rem] bg-gradient-to-tr from-primary-400/50 to-primary-300/20"
              aria-hidden
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2rem] shadow-2xl shadow-primary-950/60 ring-1 ring-white/30">
              <Image
                src="/doctor.jpg"
                alt={hero.name}
                fill
                priority
                sizes="(min-width: 1024px) 380px, 90vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/45 via-transparent to-transparent" />
            </div>

            <div
              className="animate-spin-slow absolute -top-7 -right-7 h-24 w-24 rounded-full border-2 border-dashed border-primary-300/70"
              aria-hidden
            >
              <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-primary-200 shadow-md shadow-primary-200/50" />
            </div>

            <div className="animate-float absolute top-12 -left-3 flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 shadow-lg shadow-primary-950/40 backdrop-blur-md sm:-left-8">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 shrink-0 text-primary-200"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5Z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              <span>
                <span className="block text-xs font-semibold text-white">
                  {credentials[0].strong}
                </span>
                <span className="block text-[11px] text-primary-100/80">
                  {credentials[0].rest}
                </span>
              </span>
            </div>

            <div className="animate-float-delayed absolute bottom-16 -left-3 flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 shadow-lg shadow-primary-950/40 backdrop-blur-md sm:-left-10">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 shrink-0 text-primary-200"
              >
                <circle cx="12" cy="8" r="6" />
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
              </svg>
              <span>
                <span className="block text-xs font-semibold text-white">
                  {credentials[1].strong}
                </span>
                <span className="block text-[11px] text-primary-100/80">
                  {credentials[1].rest}
                </span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
