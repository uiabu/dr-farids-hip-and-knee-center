import type { Dictionary } from "@/app/[locale]/dictionaries";
import Reveal from "./reveal";

export default function Guides({ dict }: { dict: Dictionary }) {
  const { myths, journey } = dict;
  return (
    <>
      <section className="bg-gradient-to-r from-primary-50 via-white to-primary-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
              {myths.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              {myths.title}
            </h2>
            <p className="mt-2 max-w-2xl text-zinc-600">{myths.sub}</p>
          </Reveal>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {myths.items.map((item, index) => (
              <Reveal key={item.myth} delay={index * 80}>
                <div className="h-full rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg hover:shadow-primary-200/50">
                  <p className="text-sm font-semibold text-red-700">
                    {myths.mythLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-800">
                    {item.myth}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-green-700">
                    {myths.factLabel}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-zinc-600">
                    {item.fact}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-gradient-to-b from-white via-primary-50/60 to-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
              {journey.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              {journey.title}
            </h2>
            <p className="mt-2 max-w-2xl text-zinc-600">{journey.sub}</p>
          </Reveal>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {journey.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 80}>
                <li className="relative h-full">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground shadow-md shadow-primary-300">
                    {index + 1}
                  </span>
                  <h3 className="mt-3 font-semibold text-zinc-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-zinc-600">
                    {step.desc}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
