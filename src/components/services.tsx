import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import Reveal from "./reveal";

const icons = [
  <g key="replacement">
    <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
  </g>,
  <g key="keyhole">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </g>,
  <g key="pill">
    <path d="m10.5 20.5 10-10a5 5 0 0 0-7-7l-10 10a5 5 0 0 0 7 7Z" />
    <path d="m8.5 8.5 7 7" />
  </g>,
  <path
    key="fracture"
    d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"
  />,
  <g key="trophy">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </g>,
  <path
    key="activity"
    d="M22 12h-4l-3 9L9 3l-3 9H2"
  />,
  <path
    key="phone"
    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
  />,
];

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
                      {icons[index]}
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
                  {icons[6]}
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
