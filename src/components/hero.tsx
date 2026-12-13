import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import OpenBadge from "./open-badge";

export default function Hero({ dict }: { dict: Dictionary }) {
  const { hero, credentials } = dict;
  return (
    <section className="border-b border-zinc-200 bg-gradient-to-b from-primary-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
            {hero.designation}
          </span>
          <OpenBadge
            open={dict.status.open}
            until={dict.status.until}
            opensToday={dict.status.opensToday}
            closed={dict.status.closed}
          />
        </div>
        <h1 className="mt-6 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl md:text-5xl">
          {hero.headline}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600">
          {hero.sub}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {hero.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-primary-200 bg-white px-3 py-1 text-sm font-medium text-primary-800"
            >
              {chip}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={site.phones[0].href}
            className="flex h-12 items-center justify-center rounded-full bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary-700"
          >
            {hero.ctaCall} · {site.phones[0].display}
          </a>
          <a
            href="#chamber"
            className="flex h-12 items-center justify-center rounded-full border border-zinc-300 bg-white px-6 font-medium text-zinc-800 transition-colors hover:border-primary hover:text-primary"
          >
            {hero.ctaLocation}
          </a>
        </div>
        <div className="mt-8 grid gap-4 rounded-2xl border border-primary-100 bg-white p-5 sm:grid-cols-3">
          {credentials.map((item) => (
            <div key={item.strong}>
              <p className="font-semibold text-zinc-900">{item.strong}</p>
              <p className="mt-1 text-sm text-zinc-600">{item.rest}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-zinc-500">
          {hero.chamberLine} — {hero.hoursLine}
        </p>
      </div>
    </section>
  );
}
