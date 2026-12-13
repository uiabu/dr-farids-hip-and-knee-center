import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import ContactForm from "./contact-form";
import Reveal from "./reveal";

export default function Appointment({ dict }: { dict: Dictionary }) {
  const { appointment, chamber, hoursTable } = dict;
  return (
    <section
      className="bg-gradient-to-b from-white via-primary-50 to-white py-16"
      id="appointment"
    >
      <div className="mx-auto max-w-7xl scroll-mt-20 px-4">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
            {appointment.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {appointment.title}
          </h2>
          <p className="mt-2 max-w-2xl text-zinc-600">{appointment.sub}</p>
        </Reveal>

        <div className="mt-10 grid gap-x-14 gap-y-12 lg:grid-cols-2">
          <Reveal delay={80}>
            <ContactForm dict={dict} />
          </Reveal>

          <Reveal delay={140}>
            <div className="lg:sticky lg:top-24">
              <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
                {appointment.phonesLabel}
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {site.phones.map((phone, index) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className={`flex h-14 items-center justify-center rounded-full px-6 text-xl font-semibold transition-all hover:-translate-y-0.5 ${
                      index === 0
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary-300/50 hover:bg-primary-700"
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
                    {appointment.shortcodeLabel}
                  </dt>
                  <dd className="text-right text-zinc-600">
                    {site.shortcode} — {appointment.shortcodeHint}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="font-semibold text-zinc-800">
                    {appointment.landlineLabel}
                  </dt>
                  <dd className="text-right text-zinc-600">
                    {site.landlines.join(", ")}
                  </dd>
                </div>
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
              <p className="mt-1.5 leading-7 text-zinc-600">
                {appointment.bring}
              </p>
              <p className="mt-6 border-l-4 border-amber-400 pl-4 text-sm leading-6 text-amber-900">
                {appointment.emergency}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div
            className="mt-14 border-t border-primary-100 pt-10 scroll-mt-20"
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
                    className="flex h-11 flex-1 items-center justify-center rounded-full border border-primary-300 font-medium text-primary-800 transition-colors hover:border-primary hover:text-primary"
                  >
                    {chamber.directions}
                  </a>
                  <a
                    href={site.phones[0].href}
                    className="flex h-11 flex-1 items-center justify-center rounded-full bg-primary font-medium text-primary-foreground transition-colors hover:bg-primary-700"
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
                        className="border-b border-primary-100 last:border-0"
                      >
                        <td className="py-2.5 font-medium text-zinc-800">
                          {row.day}
                        </td>
                        <td
                          className={`py-2.5 text-right ${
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
