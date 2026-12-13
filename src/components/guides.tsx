import type { Dictionary } from "@/app/[locale]/dictionaries";

export default function Guides({ dict }: { dict: Dictionary }) {
  const { myths, journey } = dict;
  return (
    <>
      <section className="border-y border-zinc-200 bg-zinc-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            {myths.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {myths.title}
          </h2>
          <p className="mt-2 max-w-2xl text-zinc-600">{myths.sub}</p>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {myths.items.map((item) => (
              <div
                key={item.myth}
                className="rounded-2xl border border-zinc-200 bg-white p-6"
              >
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
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
          {journey.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          {journey.title}
        </h2>
        <p className="mt-2 max-w-2xl text-zinc-600">{journey.sub}</p>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {journey.steps.map((step, index) => (
            <li key={step.title} className="relative">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
                {index + 1}
              </span>
              <h3 className="mt-3 font-semibold text-zinc-900">
                {step.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-zinc-600">
                {step.desc}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
