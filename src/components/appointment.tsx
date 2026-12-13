import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import Reveal from "./reveal";

export default function Appointment({ dict }: { dict: Dictionary }) {
  const { appointment, chamber, hoursTable } = dict;
  return (
    <section
      className="bg-gradient-to-br from-primary-100/60 via-primary-50/40 to-white py-16"
      id="appointment"
    >
      <div className="mx-auto max-w-6xl scroll-mt-20 px-4">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
            {appointment.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {appointment.title}
          </h2>
          <p className="mt-2 max-w-2xl text-zinc-600">{appointment.sub}</p>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <Reveal delay={80}>
            <div className="rounded-2xl border border-primary-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              {appointment.phonesLabel}
            </p>
            <div className="mt-3 space-y-3">
              {site.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex h-14 items-center justify-center rounded-xl bg-primary px-6 text-xl font-semibold text-primary-foreground transition-colors hover:bg-primary-700"
                >
                  {phone.display}
                </a>
              ))}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-primary-50 p-4">
                <p className="text-sm font-semibold text-primary-800">
                  {appointment.shortcodeLabel}: {site.shortcode}
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  {appointment.shortcodeHint}
                </p>
              </div>
              <div className="rounded-xl bg-zinc-100 p-4">
                <p className="text-sm font-semibold text-zinc-800">
                  {appointment.landlineLabel}
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  {site.landlines.join(", ")}
                </p>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                {appointment.hoursTitle}
              </p>
              <p className="mt-2 font-medium text-zinc-900">
                {appointment.hours}
              </p>
              <p className="text-sm text-zinc-500">{appointment.closedDays}</p>
            </div>
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
              {appointment.emergency}
            </div>
            </div>
          </Reveal>

          <div className="space-y-8">
            <Reveal delay={140}>
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-zinc-900">
                  {appointment.bringTitle}
                </h3>
                <p className="mt-2 leading-7 text-zinc-600">
                  {appointment.bring}
                </p>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
                id="chamber"
              >
                <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
                  {chamber.eyebrow}
                </p>
                <h3 className="mt-1 text-lg font-bold text-zinc-900">
                  {chamber.name}
                </h3>
                <p className="mt-1 text-zinc-600">{chamber.address}</p>
                <p className="mt-4 text-sm font-semibold tracking-wide text-zinc-500 uppercase">
                  {chamber.visitingTitle}
                </p>
                <table className="mt-2 w-full text-sm">
                  <tbody>
                    {hoursTable.map((row) => (
                      <tr
                        key={row.day}
                        className="border-b border-zinc-100 last:border-0"
                      >
                        <td className="py-2 font-medium text-zinc-800">
                          {row.day}
                        </td>
                        <td
                          className={`py-2 text-right ${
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
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 flex-1 items-center justify-center rounded-full border border-zinc-300 font-medium text-zinc-800 transition-colors hover:border-primary hover:text-primary"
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
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
