import Link from "next/link";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { featuredTreatedCases } from "@/lib/treated-cases";
import BeforeAfterSlider from "./before-after-slider";
import Reveal from "./reveal";

export default function TreatedPatients({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  const { treatedPatients } = dict;
  const accentAt = treatedPatients.accent
    ? treatedPatients.title.indexOf(treatedPatients.accent)
    : -1;
  const hasAccent = accentAt > -1;
  const beforeAccent = hasAccent
    ? treatedPatients.title.slice(0, accentAt)
    : treatedPatients.title;
  const afterAccent = hasAccent
    ? treatedPatients.title.slice(accentAt + treatedPatients.accent.length)
    : "";

  return (
    <section
      id="results"
      className="relative scroll-mt-20 overflow-hidden bg-white"
    >
      {/* Soft sky-blue upper band with subtle curved wave transition into white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[72%] bg-primary-50/80"
      >
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-24 w-full sm:h-36"
        >
          <path
            d="M0,32 C420,140 1020,140 1440,32 L1440,160 L0,160 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <Reveal>
          <div className="text-center">
            <div className="inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-0.5 w-6 rounded-full bg-primary-300"
              />
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-primary-400">
                {treatedPatients.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-0.5 w-6 rounded-full bg-primary-300"
              />
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-primary-600 sm:text-4xl">
              {beforeAccent}
              {hasAccent && (
                <span className="text-primary-300">
                  {treatedPatients.accent}
                </span>
              )}
              {afterAccent}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-7 text-zinc-600 sm:text-lg">
              {treatedPatients.sub}
            </p>
          </div>
        </Reveal>

        {/* 2-column side-by-side interactive Before/After comparison sliders */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredTreatedCases.map((item, index) => {
            const caseTitle = treatedPatients.cases[item.key].title;
            return (
              <Reveal key={item.key} delay={index * 90}>
                <div className="flex flex-col">
                  <BeforeAfterSlider
                    title={caseTitle}
                    variant={item.variant}
                    beforeLabel={treatedPatients.beforeLabel}
                    afterLabel={treatedPatients.afterLabel}
                    illustrativeLabel={treatedPatients.illustrativeLabel}
                    isIllustrative={item.isIllustrative}
                    sliderAria={treatedPatients.sliderAria}
                    images={item.images}
                    imageSizes="(min-width: 768px) 48vw, 96vw"
                  />
                  <Link
                    href={`/${locale}/conditions/${item.slug}`}
                    className="group mt-3 flex items-center justify-between gap-3 px-2 py-1"
                  >
                    <span className="text-base font-bold text-primary-600 transition-colors group-hover:text-primary-400 sm:text-[17px]">
                      {caseTitle}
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
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Centered CTA linking to dedicated /[locale]/before-after gallery page */}
        <Reveal delay={180}>
          <div className="mt-10 flex justify-center">
            <Link
              href={`/${locale}/before-after`}
              className="btn-glow inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-700 sm:text-base"
            >
              <span>{treatedPatients.cta}</span>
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
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
