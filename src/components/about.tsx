import type { Dictionary } from "@/app/[locale]/dictionaries";

export default function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;
  return (
    <section
      className="scroll-mt-20 border-y border-zinc-200 bg-zinc-50 py-16"
      id="about"
    >
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
          {about.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
          {about.title}
        </h2>
        <p className="mt-2 font-medium text-primary-800">{about.role}</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <div>
            <p className="leading-8 text-zinc-700">{about.bio}</p>
            <p className="mt-4 inline-block rounded-full bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-800">
              {about.degreesLine}
            </p>
          </div>
          <ul className="space-y-4">
            {about.positions.map((item) => (
              <li
                key={item.strong}
                className="rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <p className="font-semibold text-zinc-900">{item.strong}</p>
                <p className="mt-1 text-sm text-zinc-600">{item.rest}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
