import type { Dictionary } from "@/app/[locale]/dictionaries";
import Reveal from "./reveal";

export default function Faq({ dict }: { dict: Dictionary }) {
  const { faq } = dict;
  return (
    <section className="bg-gradient-to-b from-white via-primary-50/70 to-white py-16">
      <div className="mx-auto max-w-4xl scroll-mt-20 px-4" id="faq">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
            {faq.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {faq.title}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-8 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
            {faq.items.map((item) => (
              <details key={item.q} className="group px-6 py-5">
                <summary className="cursor-pointer list-none font-semibold text-zinc-900 transition-colors hover:text-primary marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="text-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 leading-7 text-zinc-600">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
