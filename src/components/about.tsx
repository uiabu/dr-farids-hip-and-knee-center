import type { Dictionary } from "@/app/[locale]/dictionaries";
import Reveal from "./reveal";

export default function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;
  return (
    <section
      className="bg-gradient-to-br from-primary-100/60 via-white to-primary-50 py-16"
      id="about"
    >
      <div className="mx-auto max-w-6xl scroll-mt-20 px-4">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
            {about.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {about.title}
          </h2>
          <p className="mt-2 font-medium text-primary-800">{about.role}</p>
        </Reveal>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <Reveal delay={80}>
            <div className="rounded-2xl border border-primary-100 bg-white/80 p-6 shadow-sm backdrop-blur">
              <p className="leading-8 text-zinc-700">{about.bio}</p>
              <p className="mt-4 inline-block rounded-full bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-800">
                {about.degreesLine}
              </p>
            </div>
          </Reveal>
          <div className="space-y-4">
            {about.positions.map((item, index) => (
              <Reveal key={item.strong} delay={140 + index * 80}>
                <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg hover:shadow-primary-200/50">
                  <p className="font-semibold text-zinc-900">{item.strong}</p>
                  <p className="mt-1 text-sm text-zinc-600">{item.rest}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
