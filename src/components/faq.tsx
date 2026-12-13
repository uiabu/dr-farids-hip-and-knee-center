import type { Dictionary } from "@/app/[locale]/dictionaries";

export default function Faq({ dict }: { dict: Dictionary }) {
  const { faq } = dict;
  return (
    <section className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16" id="faq">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
        {faq.eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
        {faq.title}
      </h2>
      <div className="mt-8 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white">
        {faq.items.map((item) => (
          <details key={item.q} className="group px-6 py-5">
            <summary className="cursor-pointer list-none font-semibold text-zinc-900 marker:hidden">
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
    </section>
  );
}
