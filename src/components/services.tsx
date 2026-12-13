import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import Reveal from "./reveal";
import { serviceIcons } from "./service-icons";

export default function Services({ dict }: { dict: Dictionary }) {
  const { services } = dict;
  return (
    <section
      className="bg-gradient-to-b from-white via-primary-50 to-white py-16"
      id="services"
    >
      <div className="mx-auto max-w-6xl scroll-mt-20 px-4">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
            {services.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {services.title}
          </h2>
          <p className="mt-2 max-w-2xl text-zinc-600">{services.sub}</p>
        </Reveal>
        <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.groups.map((group, index) => (
            <Reveal key={group.title} delay={index * 60}>
              <div className="group h-full border-t-2 border-primary-100 pt-6 transition-colors duration-300 hover:border-primary-300">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      {serviceIcons[index]}
                    </svg>
                  </span>
                  <h3 className="font-semibold text-zinc-900 transition-colors group-hover:text-primary-800">
                    {group.title}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-6 text-zinc-600"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-300 transition-colors group-hover:bg-primary-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <Reveal delay={360}>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-primary-900 to-primary-700 p-7 text-white shadow-lg shadow-primary-300/50">
              <div>
                <h3 className="text-lg font-bold leading-7">
                  {services.cta.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-primary-100/85">
                  {services.cta.sub}
                </p>
              </div>
              <a
                href={site.phones[0].href}
                className="mt-6 inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-white px-6 font-semibold text-primary-800 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-50"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  {serviceIcons[6]}
                </svg>
                {services.cta.button} · {site.phones[0].display}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
