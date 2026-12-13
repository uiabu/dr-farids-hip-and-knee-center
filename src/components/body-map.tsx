import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import Reveal from "./reveal";

export default function BodyMap({ dict }: { dict: Dictionary }) {
  const { hurt } = dict;
  return (
    <section className="bg-gradient-to-b from-white via-primary-50/70 to-white">
      <div className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16" id="pain">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
            {hurt.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {hurt.title}
          </h2>
          <p className="mt-2 max-w-2xl text-zinc-600">{hurt.sub}</p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hurt.parts.map((part, index) => (
            <Reveal key={part.label} delay={index * 60}>
              <a
                href={site.phones[0].href}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:bg-primary-50 hover:shadow-lg hover:shadow-primary-200/50"
              >
                <span>
                  <span className="block font-semibold text-zinc-900 group-hover:text-primary-800">
                    {part.label}
                  </span>
                  <span className="mt-1 block text-sm text-zinc-500">
                    {part.hint}
                  </span>
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 shrink-0 text-primary-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="mt-7 text-sm text-zinc-600">
            {hurt.unsure}{" "}
            <a
              href={site.phones[0].href}
              className="font-semibold text-primary hover:underline"
            >
              {site.phones[0].display}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
