import type { Dictionary } from "@/app/[locale]/dictionaries";

export default function Services({ dict }: { dict: Dictionary }) {
  const { services } = dict;
  return (
    <section className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16" id="services">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
        {services.eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
        {services.title}
      </h2>
      <p className="mt-2 max-w-2xl text-zinc-600">{services.sub}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.items.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-zinc-200 bg-white p-6"
          >
            <span className="block h-1.5 w-10 rounded-full bg-primary" />
            <h3 className="mt-4 font-semibold text-zinc-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
