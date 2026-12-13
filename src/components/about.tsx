import type { Dictionary } from "@/app/[locale]/dictionaries";
import Reveal from "./reveal";

export default function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;
  return (
    <section
      className="bg-gradient-to-b from-white via-primary-100/60 to-white py-16"
      id="about"
    >
      <div className="mx-auto max-w-7xl scroll-mt-20 px-4">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
            {about.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {about.title}
          </h2>
          <p className="mt-2 font-medium text-primary-800">{about.role}</p>
        </Reveal>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <Reveal delay={80}>
            <p className="max-w-xl leading-8 text-zinc-700">{about.bio}</p>
            <p className="mt-5 inline-block rounded-full bg-primary-100/80 px-4 py-1.5 text-sm font-semibold text-primary-800">
              {about.degreesLine}
            </p>
          </Reveal>
          <div className="space-y-5">
            {about.positions.map((item, index) => (
              <Reveal key={item.strong} delay={140 + index * 80}>
                <div className="border-l-2 border-primary-200 pl-5 transition-colors hover:border-primary">
                  <p className="font-semibold text-zinc-900">{item.strong}</p>
                  <p className="mt-0.5 text-sm text-zinc-600">{item.rest}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
