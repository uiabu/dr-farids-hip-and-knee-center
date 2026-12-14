import type { Dictionary } from "@/app/[locale]/dictionaries";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

export default function Trust({ dict }: { dict: Dictionary }) {
  const { why, testimonials } = dict;
  const marqueeQuotes = [...testimonials.quotes, ...testimonials.quotes];

  return (
    <section className="bg-gradient-to-b from-white via-primary-50 to-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading eyebrow={why.eyebrow} title={why.title} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {why.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <div className="group h-full rounded-2xl border border-primary-100 bg-white p-6 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-200/50">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-sm font-bold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-semibold text-zinc-900 transition-colors group-hover:text-primary-800">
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
          <SectionHeading
            eyebrow={testimonials.eyebrow}
            title={testimonials.title}
          />
        </div>
      </div>

      <Reveal delay={120}>
        <div
          className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
          <div className="animate-marquee flex w-max pr-6 hover:[animation-play-state:paused]">
            {[...marqueeQuotes, ...marqueeQuotes].map((quote, index) => (
              <figure
                key={index}
                aria-hidden={index >= marqueeQuotes.length}
                className="mr-6 w-[300px] shrink-0 rounded-2xl border border-primary-100 bg-white p-6 shadow-sm transition-colors duration-300 hover:border-primary-300 sm:w-[400px]"
              >
                <span
                  aria-hidden
                  className="block text-4xl leading-none font-bold text-primary-200"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-1 text-pretty leading-7 text-zinc-700">
                  {quote}
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
