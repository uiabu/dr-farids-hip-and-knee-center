import Link from "next/link";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import Reveal from "./reveal";

const serviceCardIcons = [
  // Knee Replacement — femur & tibia joint with highlighted articular cartilage
  <svg
    key="knee-replacement"
    viewBox="0 0 48 48"
    fill="none"
    className="h-10 w-10 text-primary-600"
    aria-hidden="true"
  >
    <path
      d="M18 6v8.5c0 2-1.8 3.2-2.2 5.1-.5 2.4 1 4.4 3.4 4.4h9.6c2.4 0 3.9-2 3.4-4.4-.4-1.9-2.2-3.1-2.2-5.1V6"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18 42v-8.5c0-2-1.8-3.2-2.2-5.1-.5-2.2 1-4.1 3.4-4.1h9.6c2.4 0 3.9 1.9 3.4 4.1-.4 1.9-2.2 3.1-2.2 5.1V42"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.5 23.5c2.5 1.8 14.5 1.8 17 0"
      stroke="#4185c8"
      strokeWidth={3.2}
      strokeLinecap="round"
    />
    <ellipse cx="24" cy="24" rx="4.5" ry="2.2" fill="#cbdbeb" stroke="#2c6196" strokeWidth={1.6} />
  </svg>,

  // Hip Replacement — pelvic bone with highlighted ball-and-socket hip joints
  <svg
    key="hip-replacement"
    viewBox="0 0 48 48"
    fill="none"
    className="h-10 w-10 text-primary-600"
    aria-hidden="true"
  >
    <path
      d="M13 13c-3.2 0-5.5 2.6-5.5 5.8 0 3.6 2.8 6.4 5.5 7.4 1.6.6 3-.6 3.5-2.2l1.8-5.5c.4-1.3 1.7-2 3-1.7 1.8.4 3.6.4 5.4 0 1.3-.3 2.6.4 3 1.7l1.8 5.5c.5 1.6 1.9 2.8 3.5 2.2 2.7-1 5.5-3.8 5.5-7.4 0-3.2-2.3-5.8-5.5-5.8-2.8 0-4.8 1.5-6.8 2.2-2.8 1-5.6 1-8.4 0-2-.7-4-2.2-6.8-2.2Z"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="15" cy="27.5" r="3" fill="#cbdbeb" stroke="#2c6196" strokeWidth={1.8} />
    <circle cx="33" cy="27.5" r="3" fill="#cbdbeb" stroke="#2c6196" strokeWidth={1.8} />
    <path
      d="M12.5 29.8 10 38m5-8.2 1.2 8.2M35.5 29.8 38 38m-5-8.2-1.2 8.2"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    />
  </svg>,

  // Arthroscopy — monitor displaying knee joint + arthroscope probe
  <svg
    key="arthroscopy"
    viewBox="0 0 48 48"
    fill="none"
    className="h-10 w-10 text-primary-600"
    aria-hidden="true"
  >
    <rect
      x="7"
      y="9"
      width="28"
      height="20"
      rx="3"
      stroke="currentColor"
      strokeWidth={2}
    />
    <path
      d="M16 34h10M21 29v5"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    />
    <path
      d="M18 13v3.5c0 1.2 1.2 2 3 2s3-.8 3-2V13M18 25v-3.5c0-1.2 1.2-2 3-2s3 .8 3 2V25"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
    />
    <path d="M18.5 19h5" stroke="#4185c8" strokeWidth={2.4} strokeLinecap="round" />
    <path
      d="M27.5 24.5 39 36"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    <path
      d="M36.5 33.5 41 38l-2 2-4.5-4.5"
      fill="#cbdbeb"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </svg>,

  // Sports Injuries — running athlete with highlighted knee + motion lines
  <svg
    key="sports-injuries"
    viewBox="0 0 48 48"
    fill="none"
    className="h-10 w-10 text-primary-600"
    aria-hidden="true"
  >
    <circle cx="29" cy="10.5" r="3.2" stroke="currentColor" strokeWidth={2} />
    <path
      d="M18 17.5h8l5 4.5 5-1.5"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M26 17.5 22.5 26l6.5 4.5-1.5 9.5"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22.5 26 16 32.5l-4.5-1.5"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="28.5" cy="30.5" r="3.2" fill="#cbdbeb" stroke="#2c6196" strokeWidth={1.8} />
    <path
      d="M8 20h5M6 25h6M9 30h4"
      stroke="#4185c8"
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </svg>,

  // Fracture & Trauma — fractured diagonal bone with impact rays
  <svg
    key="fracture-trauma"
    viewBox="0 0 48 48"
    fill="none"
    className="h-10 w-10 text-primary-600"
    aria-hidden="true"
  >
    <path
      d="M28.5 11.5a3 3 0 0 1 4.2-4.2 3 3 0 0 1 4.2 4.2l-1.5 1.5 1.5 1.5a3 3 0 0 1-4.2 4.2l-5.6 5.6-4.2-4.2 5.6-5.6-1.5-1.5a3 3 0 0 1 1.5-1.5Z"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <path
      d="m20.5 23.5 4.2 4.2-5.6 5.6a3 3 0 0 1-4.2 4.2 3 3 0 0 1-4.2-4.2l1.5-1.5-1.5-1.5a3 3 0 0 1 4.2-4.2l5.6-5.6Z"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <path
      d="m16 14 2.5 4M11 19l4 1.5M32 34l-2.5-4M37 29l-4-1.5"
      stroke="#4185c8"
      strokeWidth={2}
      strokeLinecap="round"
    />
  </svg>,
];

const phoneCardIcon = (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className="h-9 w-9 text-primary-600"
    aria-hidden="true"
  >
    <path
      d="M35.4 30.8c-1.8-1.5-3.6-2.4-5.4-.9l-1.6 1.3c-1.2 1-3.3-.6-5.8-3.1s-4.1-4.6-3.1-5.8l1.3-1.6c1.5-1.8.6-3.6-.9-5.4l-1.5-1.8c-1.5-1.8-3.1-1.9-4.5-.6l-1.4 1.3c-1.7 1.6-2.4 4.1-1.2 7.2 1.5 3.9 4.5 8 8.3 11.8s7.9 6.8 11.8 8.3c3.1 1.2 5.6.5 7.2-1.2l1.3-1.4c1.3-1.4 1.2-3-.6-4.5l-1.9-1.6Z"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Services({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  const { services } = dict;
  const accentAt = services.accent ? services.title.indexOf(services.accent) : -1;
  const hasAccent = accentAt > -1;
  const beforeAccent = hasAccent
    ? services.title.slice(0, accentAt)
    : services.title;
  const afterAccent = hasAccent
    ? services.title.slice(accentAt + services.accent.length)
    : "";

  return (
    <section
      id="services"
      className="scroll-mt-20 bg-gradient-to-b from-white via-primary-50/35 to-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-0.5 w-6 rounded-full bg-primary-300"
              />
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-primary-400">
                {services.eyebrow}
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-primary-600 sm:text-4xl">
              {beforeAccent}
              {hasAccent && (
                <span className="text-primary-300">{services.accent}</span>
              )}
              {afterAccent}
            </h2>

            <p className="mt-3 max-w-2xl text-pretty text-base leading-7 text-zinc-600 sm:text-lg">
              {services.sub}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.cards.map((card, index) => (
            <Reveal key={card.slug} delay={index * 60} className="h-full">
              <Link
                href={`/${locale}/conditions/${card.slug}`}
                className="group flex h-full items-center gap-4 rounded-2xl border border-primary-100/90 bg-white p-4 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-900/5 sm:p-5"
              >
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary-50/90 transition-colors duration-300 group-hover:bg-primary-100/70 sm:h-[72px] sm:w-[72px]">
                  {serviceCardIcons[index % serviceCardIcons.length]}
                </span>

                <span className="flex min-w-0 flex-1 items-center gap-3 border-l border-primary-100/70 pl-4">
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-primary-600 transition-colors group-hover:text-primary-400 sm:text-[17px]">
                      {card.title}
                    </span>
                    <span className="mt-1 block text-pretty text-sm leading-5 text-zinc-600">
                      {card.desc}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}

          <Reveal delay={services.cards.length * 60} className="h-full">
            <div className="flex h-full items-center gap-4 rounded-2xl border border-primary-100/90 bg-white p-4 shadow-sm sm:p-5">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary-50/90 sm:h-[72px] sm:w-[72px]">
                {phoneCardIcon}
              </span>

              <div className="min-w-0 flex-1 border-l border-primary-100/70 pl-4">
                <h3 className="font-bold leading-snug text-primary-600 sm:text-[17px]">
                  {services.helpCard.title}
                </h3>
                <p className="mt-0.5 text-sm text-zinc-600">
                  {services.helpCard.sub}
                </p>
                <a
                  href={site.phones[0].href}
                  className="btn-glow mt-2.5 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-700"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {site.phones[0].display}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
