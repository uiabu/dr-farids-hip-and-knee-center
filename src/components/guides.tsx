import type { Dictionary } from "@/app/[locale]/dictionaries";
import DrawLine from "./draw-line";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

export default function Guides({ dict }: { dict: Dictionary }) {
  const { myths, journey } = dict;
  return (
    <>
      <section className="bg-gradient-to-b from-white via-primary-50 to-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow={myths.eyebrow}
            title={myths.title}
            sub={myths.sub}
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {myths.items.map((item, index) => (
              <Reveal key={item.myth} delay={index * 90}>
                <div className="group h-full rounded-2xl border border-primary-100 bg-white p-6 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-200/50">
                  <p className="flex items-start gap-3 text-sm font-medium text-zinc-800">
                    <span
                      aria-hidden
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-50 text-sm font-bold text-red-500 transition-transform duration-300 group-hover:scale-110"
                    >
                      &#10007;
                    </span>
                    <span className="text-pretty">{item.myth}</span>
                  </p>
                  <span
                    aria-hidden
                    className="my-4 block h-px bg-gradient-to-r from-primary-100 via-primary-200 to-primary-100"
                  />
                  <p className="flex items-start gap-3 text-sm leading-6 text-zinc-600">
                    <span
                      aria-hidden
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-50 text-sm font-bold text-green-600 transition-transform duration-300 group-hover:scale-110"
                    >
                      &#10003;
                    </span>
                    <span className="text-pretty">{item.fact}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white via-primary-100/40 to-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow={journey.eyebrow}
            title={journey.title}
            sub={journey.sub}
          />
          <div className="relative mt-12">
            <DrawLine className="absolute top-[22px] right-6 left-6 hidden h-0.5 bg-gradient-to-r from-primary-100 via-primary-400 to-primary-100 lg:block" />
            <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
              {journey.steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 110}>
                  <li className="group relative">
                    <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-700 font-bold text-primary-foreground shadow-lg shadow-primary-300/50 ring-4 ring-white/80 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      {index + 1}
                    </span>
                    <h3 className="mt-4 font-semibold text-zinc-900 transition-colors group-hover:text-primary">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-zinc-600">
                      {step.desc}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
