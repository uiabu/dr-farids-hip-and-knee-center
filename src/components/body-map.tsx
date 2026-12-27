import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

const icons = [
  // Knee — bent joint
  <svg key="knee" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
    <path d="M7 4c0 4 2 6 5 6s5 2 5 6" />
    <path d="M7 4v3m10 13v-3" />
    <circle cx="12" cy="12.5" r="2.2" />
  </svg>,
  // Hip — ball in socket
  <svg key="hip" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
    <path d="M4 9c0-3 3.6-5 8-5s8 2 8 5" />
    <path d="M4 9c0 4 2.5 6.5 6 7" />
    <path d="M20 9c0 4-2.5 6.5-6 7" />
    <circle cx="12" cy="13" r="3" />
  </svg>,
  // Fracture — cracked bone
  <svg key="fracture" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
    <path d="M6.5 4.5a2 2 0 0 1 2.9 2.5l4.6 4.6a2 2 0 0 1 2.5 2.9 2 2 0 1 1-3.4 1.4l-4.9-4.9A2 2 0 1 1 6.5 4.5Z" />
    <path d="m12.5 10.5-1-2m1 2 2-.5" />
  </svg>,
  // Shoulder — arm socket
  <svg key="shoulder" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
    <path d="M5 19c0-6 3-9 7-9" />
    <circle cx="14.5" cy="8.5" r="3.5" />
    <path d="M14.5 12V8.5" />
  </svg>,
  // Ankle & foot
  <svg key="ankle" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
    <path d="M7 4v8c0 2-2 3-2 5.5S7 21 9.5 21H15a3 3 0 0 0 0-6h-2.5C10.5 15 11 12.5 11 10V4" />
    <path d="M7 8h4" />
  </svg>,
  // Spine — vertebrae
  <svg key="spine" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
    <path d="M9 3h6M9 8h6M9 13h6M10 18h4" />
    <path d="M12 3v15" />
    <path d="M10 21h4" />
  </svg>,
];

export default function BodyMap({ dict }: { dict: Dictionary }) {
  const { hurt } = dict;
  return (
    <section className="bg-gradient-to-b from-white via-primary-50 to-white">
      <div className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16" id="pain">
        <SectionHeading
          eyebrow={hurt.eyebrow}
          title={hurt.title}
          sub={hurt.sub}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hurt.parts.map((part, index) => (
            <Reveal key={part.label} delay={index * 70}>
              <a
                href={site.phones[0].href}
                className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-primary-100 bg-white p-5 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-200/50"
              >
                <span
                  aria-hidden
                  className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-primary-50 transition-colors duration-300 group-hover:bg-primary-100/70"
                />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-white">
                  {icons[index % icons.length]}
                </span>
                <span className="relative">
                  <span className="flex items-center justify-between gap-3 font-semibold text-primary transition-colors group-hover:text-primary-400">
                    {part.label}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 shrink-0 text-primary-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary"
                      aria-hidden
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                  <span className="mt-1 block text-pretty text-sm text-zinc-500">
                    {part.hint}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal delay={140}>
          <p className="mt-8 text-sm text-zinc-600">
            {hurt.unsure}{" "}
            <a
              href={site.phones[0].href}
              className="font-semibold text-primary transition-colors hover:text-primary-700 hover:underline"
            >
              {site.phones[0].display}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
