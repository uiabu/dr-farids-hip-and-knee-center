import type { Dictionary } from "@/app/[locale]/dictionaries";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

export default function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;
  const degrees = about.degreesLine.split("·").map((d) => d.trim());

  return (
    <section
      className="bg-gradient-to-b from-white via-primary-100/60 to-white py-16"
      id="about"
    >
      <div className="mx-auto max-w-7xl scroll-mt-20 px-4">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />
        <p className="mt-3 font-medium text-primary-800">
          <Reveal delay={60}>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-100/80 px-4 py-1.5 text-sm font-semibold">
              {about.role}
            </span>
          </Reveal>
        </p>

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <Reveal variant="left" delay={80}>
            <div className="relative rounded-3xl border border-primary-100 bg-white/70 p-7 shadow-sm backdrop-blur">
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-gradient-to-r from-primary via-primary-400 to-primary-100"
              />
              <p className="text-pretty leading-8 text-zinc-700">{about.bio}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {degrees.map((degree) => (
                  <span
                    key={degree}
                    className="rounded-full border border-primary-200 bg-primary-50/80 px-3.5 py-1.5 text-sm font-semibold text-primary-800 transition-colors hover:border-primary hover:bg-primary-50"
                  >
                    {degree}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="relative">
            <span
              aria-hidden
              className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-primary-200 via-primary-300 to-primary-100"
            />
            <div className="space-y-7">
              {about.positions.map((item, index) => (
                <Reveal key={item.strong} variant="right" delay={120 + index * 90}>
                  <div className="group relative pl-9">
                    <span
                      aria-hidden
                      className="absolute top-1 left-0 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-primary-300 bg-white transition-all duration-300 group-hover:scale-125 group-hover:border-primary"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </span>
                    <p className="font-semibold text-zinc-900 transition-colors group-hover:text-primary">
                      {item.strong}
                    </p>
                    <p className="mt-0.5 text-sm text-zinc-600">{item.rest}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
