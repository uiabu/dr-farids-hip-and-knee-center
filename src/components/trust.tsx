import type { Dictionary } from "@/app/[locale]/dictionaries";
import Reveal from "./reveal";

export default function Trust({ dict }: { dict: Dictionary }) {
  const { why, testimonials } = dict;
  return (
    <section className="bg-gradient-to-br from-primary-100/50 via-white to-primary-50 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
            {why.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {why.title}
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {why.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <div className="h-full rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lg hover:shadow-primary-200/50">
                <h3 className="font-semibold text-zinc-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-16">
          <Reveal>
            <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
              {testimonials.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              {testimonials.title}
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {testimonials.quotes.map((quote, index) => (
              <Reveal key={quote} delay={index * 80}>
                <figure className="h-full rounded-2xl border border-primary-100 bg-white/90 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-200/50">
                  <blockquote className="leading-7 text-zinc-700">
                    &ldquo;{quote}&rdquo;
                  </blockquote>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
