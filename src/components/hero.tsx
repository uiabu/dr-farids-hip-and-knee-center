import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import OpenBadge from "./open-badge";
import Reveal from "./reveal";
import RotatingWord from "./rotating-word";

export default function Hero({ dict }: { dict: Dictionary }) {
  const { hero, credentials } = dict;
  return (
    <section className="relative overflow-hidden">
      <div className="glow-hero absolute inset-0" />
      <div className="grid-lines absolute inset-0" />
      <div className="animate-float absolute -top-20 right-[8%] h-72 w-72 rounded-full bg-primary-200/40 blur-3xl" />
      <div className="animate-float-delayed absolute bottom-0 left-[5%] h-64 w-64 rounded-full bg-primary-100/70 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-24">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-primary-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-primary-800 backdrop-blur">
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
          <h1 className="mt-7 max-w-3xl text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl md:text-5xl md:leading-[1.15]">
            {hero.headlineStart}{" "}
            <RotatingWord
              words={hero.rotating}
              className="bg-gradient-to-r from-primary-600 via-primary-500 to-primary-400 bg-clip-text font-extrabold text-transparent"
            />{" "}
            {hero.headlineEnd}
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-600">
            {hero.sub}
          </p>
        </Reveal>

        <Reveal delay={220}>
          <div className="mt-6 flex flex-wrap gap-2">
            {hero.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-primary-200 bg-white/80 px-3.5 py-1.5 text-sm font-medium text-primary-800 backdrop-blur transition-colors hover:border-primary-400 hover:bg-primary-50"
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
              className="flex h-13 items-center justify-center rounded-full bg-primary px-7 font-semibold text-primary-foreground shadow-lg shadow-primary-300/50 transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-300/50"
            >
              {hero.ctaCall} · {site.phones[0].display}
            </a>
            <a
              href="#chamber"
              className="flex h-13 items-center justify-center rounded-full border border-primary-200 bg-white/80 px-7 font-medium text-zinc-800 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              {hero.ctaLocation}
            </a>
          </div>
        </Reveal>

        <Reveal delay={340}>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {credentials.map((item) => (
              <div
                key={item.strong}
                className="flex gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-white/60"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span>
                  <span className="block font-semibold text-zinc-900">
                    {item.strong}
                  </span>
                  <span className="mt-0.5 block text-sm text-zinc-600">
                    {item.rest}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={400}>
          <p className="mt-7 text-sm text-zinc-500">
            {hero.chamberLine} — {hero.hoursLine}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
