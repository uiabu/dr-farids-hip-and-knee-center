import type { Dictionary } from "@/app/[locale]/dictionaries";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

export default function Guides({ dict }: { dict: Dictionary }) {
  const { myths } = dict;
  return (
    <section className="bg-gradient-to-b from-white via-primary-50 to-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow={myths.eyebrow}
          title={myths.title}
          sub={myths.sub}
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {myths.items.map((item, index) => (
            <Reveal key={item.myth} delay={index * 90}>
              <div className="group h-full rounded-2xl border border-primary-100 bg-white p-6 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-200/50">
                <p className="flex items-start gap-3 text-sm font-medium text-primary-700">
                  <span
                    aria-hidden
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-50 text-sm font-bold text-red-500 transition-transform duration-300 group-hover:scale-110"
                  >
                    &#10007;
                  </span>
                  <span className="text-pretty">{item.myth}</span>
                </p>
                <span
                  aria-hidden
                  className="my-4 block h-px bg-gradient-to-r from-primary-100 via-primary-200 to-primary-100"
                />
                <p className="flex items-start gap-3 text-sm leading-6 text-zinc-600">
                  <span
                    aria-hidden
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-50 text-sm font-bold text-green-600 transition-transform duration-300 group-hover:scale-110"
                  >
                    &#10003;
                  </span>
                  <span className="text-pretty">{item.fact}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
