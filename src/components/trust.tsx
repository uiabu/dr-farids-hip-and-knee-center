import type { Dictionary } from "@/app/[locale]/dictionaries";
import Reveal from "./reveal";

export default function Trust({ dict }: { dict: Dictionary }) {
  const { why, testimonials } = dict;
  return (
    <section className="bg-gradient-to-b from-white via-primary-50 to-white py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
            {why.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {why.title}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {why.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <div className="group">
                <span className="block h-1 w-9 rounded-full bg-primary-200 transition-colors group-hover:bg-primary" />
                <h3 className="mt-3 font-semibold text-zinc-900 transition-colors group-hover:text-primary-800">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-zinc-600">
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
          <div className="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-3">
            {testimonials.quotes.map((quote, index) => (
              <Reveal key={quote} delay={index * 80}>
                <figure className="border-l-2 border-primary-200 pl-5 transition-colors hover:border-primary">
                  <span
                    aria-hidden
                    className="block text-4xl leading-none font-bold text-primary-200"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="mt-1 leading-7 text-zinc-700">
                    {quote}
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
