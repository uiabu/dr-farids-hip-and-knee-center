import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";

export default function BodyMap({ dict }: { dict: Dictionary }) {
  const { hurt } = dict;
  return (
    <section className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16" id="pain">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
        {hurt.eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
        {hurt.title}
      </h2>
      <p className="mt-2 max-w-2xl text-zinc-600">{hurt.sub}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {hurt.parts.map((part) => (
          <a
            key={part.label}
            href={site.phones[0].href}
            className="group rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-primary-300 hover:bg-primary-50"
          >
            <p className="font-semibold text-zinc-900 group-hover:text-primary-800">
              {part.label}
            </p>
            <p className="mt-1 text-sm text-zinc-500">{part.hint}</p>
          </a>
        ))}
      </div>
      <p className="mt-6 text-sm text-zinc-600">
        {hurt.unsure}{" "}
        <a
          href={site.phones[0].href}
          className="font-semibold text-primary hover:underline"
        >
          {site.phones[0].display}
        </a>
      </p>
    </section>
  );
}
