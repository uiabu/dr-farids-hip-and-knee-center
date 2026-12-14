import type { Dictionary } from "@/app/[locale]/dictionaries";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

export default function Faq({ dict }: { dict: Dictionary }) {
  const { faq } = dict;
  return (
    <section className="bg-gradient-to-b from-white via-primary-100/40 to-white py-16">
      <div className="mx-auto max-w-3xl scroll-mt-20 px-4" id="faq">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
        <Reveal delay={100}>
          <div className="mt-10 space-y-3">
            {faq.items.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-primary-100 bg-white/80 px-5 py-1 shadow-sm transition-colors duration-300 hover:border-primary-200 open:border-primary-200 open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-zinc-900 transition-colors hover:text-primary marker:hidden">
                  <span className="text-pretty">{item.q}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary-200 text-primary transition-all duration-300 group-open:rotate-180 group-open:border-primary group-open:bg-primary group-open:text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                      aria-hidden
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </summary>
                <div className="faq-panel">
                  <p className="pb-5 text-pretty leading-7 text-zinc-600">
                    {item.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
