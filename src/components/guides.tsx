import type { Dictionary } from "@/app/[locale]/dictionaries";
import Reveal from "./reveal";

export default function Guides({ dict }: { dict: Dictionary }) {
  const { myths, journey } = dict;
  return (
    <>
      <section className="bg-gradient-to-b from-white via-primary-50 to-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
              {myths.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              {myths.title}
            </h2>
            <p className="mt-2 max-w-2xl text-zinc-600">{myths.sub}</p>
          </Reveal>
          <div className="mt-10 grid gap-x-10 gap-y-8 lg:grid-cols-3">
            {myths.items.map((item, index) => (
              <Reveal key={item.myth} delay={index * 80}>
                <div className="border-t-2 border-primary-100 pt-6 transition-colors hover:border-primary-300">
                  <p className="flex gap-2.5 text-sm font-medium text-zinc-800">
                    <span className="font-bold text-red-500">&#10007;</span>
                    {item.myth}
                  </p>
                  <p className="mt-4 flex gap-2.5 text-sm leading-6 text-zinc-600">
                    <span className="font-bold text-green-600">&#10003;</span>
                    {item.fact}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-gradient-to-b from-white via-primary-100/40 to-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
              {journey.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              {journey.title}
            </h2>
            <p className="mt-2 max-w-2xl text-zinc-600">{journey.sub}</p>
          </Reveal>
          <div className="relative mt-10">
            <div className="absolute top-[18px] right-2 left-2 hidden h-px bg-gradient-to-r from-primary-100 via-primary-300 to-primary-100 lg:block" />
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {journey.steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 80}>
                  <li className="relative">
                    <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground ring-4 ring-white/80">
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
        </div>
      </section>
    </>
  );
}
