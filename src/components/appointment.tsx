import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import ContactForm from "./contact-form";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

export default function Appointment({ dict }: { dict: Dictionary }) {
  const { appointment, chamber, hoursTable } = dict;
  return (
    <section
      className="bg-gradient-to-b from-white via-primary-50 to-white py-16"
      id="appointment"
    >
      <div className="mx-auto max-w-7xl scroll-mt-20 px-4">
        <SectionHeading
          eyebrow={appointment.eyebrow}
          title={appointment.title}
          sub={appointment.sub}
        />

        <div className="mt-10 grid gap-x-14 gap-y-12 lg:grid-cols-2">
          <Reveal variant="left" delay={80}>
            <ContactForm dict={dict} />
          </Reveal>

          <Reveal variant="right" delay={140}>
            <div className="lg:sticky lg:top-24">
              <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
                {appointment.phonesLabel}
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {site.phones.map((phone, index) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className={`btn-glow flex h-14 items-center justify-center rounded-full px-6 text-xl font-semibold transition-[transform,background-color,border-color,color,box-shadow] duration-300 hover:-translate-y-0.5 ${
                      index === 0
                        ? "bg-primary text-primary-foreground hover:bg-primary-700"
                        : "border border-primary-300 text-primary-800 hover:border-primary hover:text-primary"
                    }`}
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
              <dl className="mt-6 divide-y divide-primary-100 border-y border-primary-100 text-sm">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="font-semibold text-zinc-800">
                    {appointment.hoursTitle}
                  </dt>
                  <dd className="text-right text-zinc-600">
                    {appointment.hours}
                    <span className="mt-0.5 block text-xs text-zinc-400">
                      {appointment.closedDays}
                    </span>
                  </dd>
                </div>
              </dl>
              <p className="mt-6 text-sm font-semibold text-zinc-800">
                {appointment.bringTitle}
              </p>
              <p className="mt-1.5 text-pretty leading-7 text-zinc-600">
                {appointment.bring}
              </p>
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                  aria-hidden
                >
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                  <path d="M12 9v4m0 4h.01" />
                </svg>
                <p className="text-sm leading-6 text-amber-900">
                  {appointment.emergency}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div
            className="mt-14 scroll-mt-20 rounded-3xl border border-primary-100 bg-white/70 p-6 shadow-sm backdrop-blur sm:p-8"
            id="chamber"
          >
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
                  {chamber.eyebrow}
                </p>
                <h3 className="mt-2 text-xl font-bold text-zinc-900">
                  {chamber.name}
                </h3>
                <p className="mt-1 text-zinc-600">{chamber.address}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow flex h-11 flex-1 items-center justify-center rounded-full border border-primary-300 font-medium text-primary-800 transition-colors hover:border-primary hover:text-primary"
                  >
                    {chamber.directions}
                  </a>
                  <a
                    href={site.phones[0].href}
                    className="btn-glow flex h-11 flex-1 items-center justify-center rounded-full bg-primary font-medium text-primary-foreground transition-colors hover:bg-primary-700"
                  >
                    {chamber.callNow}
                  </a>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold tracking-wide text-zinc-500 uppercase">
                  {chamber.visitingTitle}
                </p>
                <table className="mt-3 w-full text-sm">
                  <tbody>
                    {hoursTable.map((row) => (
                      <tr
                        key={row.day}
                        className="border-b border-primary-100 transition-colors duration-200 last:border-0 hover:bg-primary-50/60"
                      >
                        <td className="py-2.5 pl-2 font-medium text-zinc-800">
                          {row.day}
                        </td>
                        <td
                          className={`py-2.5 pr-2 text-right tabular-nums ${
                            row.time === chamber.closed
                              ? "text-zinc-400"
                              : "text-zinc-700"
                          }`}
                        >
                          {row.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
