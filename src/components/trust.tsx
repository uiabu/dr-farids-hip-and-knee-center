import type { Dictionary } from "@/app/[locale]/dictionaries";

export default function Trust({ dict }: { dict: Dictionary }) {
  const { why, testimonials } = dict;
  return (
    <section className="border-y border-zinc-200 bg-zinc-50 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
          {why.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          {why.title}
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {why.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-zinc-200 bg-white p-6"
            >
              <h3 className="font-semibold text-zinc-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            {testimonials.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {testimonials.title}
          </h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {testimonials.quotes.map((quote) => (
              <figure
                key={quote}
                className="rounded-2xl border border-primary-100 bg-white p-6"
              >
                <blockquote className="leading-7 text-zinc-700">
                  &ldquo;{quote}&rdquo;
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
