import Image from "next/image";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { faqVisual } from "@/lib/faq";
import Reveal from "./reveal";

function AnatomyIllustration() {
  const vertebrae = Array.from({ length: 18 }, (_, i) => 98 + i * 11.5);
  const ribPairs = Array.from({ length: 7 }, (_, i) => i);

  return (
    <svg
      viewBox="0 0 360 440"
      className="h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="faq-anat-bg" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#7a7c80" />
          <stop offset="60%" stopColor="#636569" />
          <stop offset="100%" stopColor="#525458" />
        </radialGradient>
        <linearGradient id="faq-body-sil" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2f3134" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#222427" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#1b1d20" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id="faq-bone" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5ede3" />
          <stop offset="55%" stopColor="#e2cdb8" />
          <stop offset="100%" stopColor="#bfa084" />
        </linearGradient>
        <linearGradient id="faq-muscle" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e29578" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#c97156" stopOpacity="0.48" />
        </linearGradient>
      </defs>

      <rect width="360" height="440" fill="url(#faq-anat-bg)" />

      {/* Translucent posterior human silhouette */}
      <path
        d="M180 14c-16 0-27 12-27 30 0 13 5 24 11 30v12c-34 5-60 22-66 56l-16 98c-2 12 6 19 14 19 7 0 12-6 14-16l13-78 4 86c-8 42-12 96-10 189h54l5-136h8l5 136h54c2-93-2-147-10-189l4-86 13 78c2 10 7 16 14 16 8 0 16-7 14-19l-16-98c-6-34-32-51-66-56V74c6-6 11-17 11-30 0-18-11-30-27-30Z"
        fill="url(#faq-body-sil)"
        stroke="#d4d4d8"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />

      {/* Cranium */}
      <ellipse cx="180" cy="44" rx="21" ry="25" fill="url(#faq-bone)" />
      <path d="M166 56c8 6 20 6 28 0" stroke="#9f8065" strokeWidth="1.5" fill="none" />

      {/* Scapula & dorsal muscle shading */}
      <path
        d="M174 116c-18 4-36 18-38 42-2 22 6 44 18 52 10 6 18 2 20-8V116Z"
        fill="url(#faq-muscle)"
      />
      <path
        d="M186 116c18 4 36 18 38 42 2 22-6 44-18 52-10 6-18 2-20-8V116Z"
        fill="url(#faq-muscle)"
      />

      {/* Ribcage */}
      {ribPairs.map((i) => {
        const y = 114 + i * 13;
        const spread = 24 + Math.sin((i / 6) * Math.PI) * 20;
        return (
          <g key={i} stroke="url(#faq-bone)" strokeWidth="4.2" strokeLinecap="round" fill="none" opacity="0.88">
            <path d={`M174 ${y} Q${174 - spread * 0.7} ${y - 2} ${174 - spread} ${y + 8}`} />
            <path d={`M186 ${y} Q${186 + spread * 0.7} ${y - 2} ${186 + spread} ${y + 8}`} />
          </g>
        );
      })}

      {/* Clavicles / Shoulders & Humerus */}
      <path d="M168 96 Q140 94 116 112" stroke="url(#faq-bone)" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d="M192 96 Q220 94 244 112" stroke="url(#faq-bone)" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <circle cx="114" cy="116" r="8.5" fill="url(#faq-bone)" />
      <circle cx="246" cy="116" r="8.5" fill="url(#faq-bone)" />
      <path d="M113 124 103 204l-6 42" stroke="url(#faq-bone)" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M247 124 257 204l6 42" stroke="url(#faq-bone)" strokeWidth="6" strokeLinecap="round" fill="none" />

      {/* Spine vertebrae */}
      <path d="M180 68v242" stroke="#9f8065" strokeWidth="2" />
      {vertebrae.map((y, idx) => (
        <rect
          key={y}
          x={idx > 12 ? 173 : 174}
          y={y}
          width={idx > 12 ? 14 : 12}
          height="7.5"
          rx="2.5"
          fill="url(#faq-bone)"
        />
      ))}

      {/* Pelvis & Hip joints */}
      <path
        d="M174 282c-16-8-38-4-44 16-4 14 4 32 18 36 10 3 18-6 26-22v-30Z"
        fill="url(#faq-bone)"
        opacity="0.92"
      />
      <path
        d="M186 282c16-8 38-4 44 16 4 14-4 32-18 36-10 3-18-6-26-22v-30Z"
        fill="url(#faq-bone)"
        opacity="0.92"
      />
      <circle cx="141" cy="332" r="10.5" fill="url(#faq-bone)" />
      <circle cx="219" cy="332" r="10.5" fill="url(#faq-bone)" />

      {/* Femurs & Knees */}
      <path d="M141 340 151 434" stroke="url(#faq-bone)" strokeWidth="11" strokeLinecap="round" />
      <path d="M219 340 209 434" stroke="url(#faq-bone)" strokeWidth="11" strokeLinecap="round" />
      <ellipse cx="151" cy="432" rx="11" ry="8" fill="#f5ede3" />
      <ellipse cx="209" cy="432" rx="11" ry="8" fill="#f5ede3" />
    </svg>
  );
}

export default function Faq({ dict }: { dict: Dictionary }) {
  const { faq } = dict;

  return (
    <section id="faq" className="scroll-mt-20 bg-gradient-to-b from-white via-primary-50/60 to-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* Left column: Heading + Accordion items */}
          <div>
            <Reveal>
              <h2 className="text-3xl leading-[1.2] font-extrabold tracking-tight text-balance text-primary sm:text-4xl">
                {faq.title}
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-7 space-y-3">
                {faq.items.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-xl border border-primary-100/70 bg-primary-50/75 px-5 transition-colors duration-200 hover:border-primary-200 open:border-primary-200 open:bg-primary-50"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-medium text-primary-700 transition-colors hover:text-primary marker:hidden sm:text-base">
                      <span className="text-pretty">{item.q}</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 group-open:rotate-90 group-open:text-primary"
                        aria-hidden="true"
                      >
                        <path d="m9 6 6 6-6 6" />
                      </svg>
                    </summary>
                    <div className="faq-panel">
                      <p className="pb-4 text-pretty text-sm leading-6 text-zinc-600 sm:text-[15px]">
                        {item.a}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right column: Anatomical illustration card */}
          <Reveal variant="right" delay={120}>
            <div className="relative mx-auto h-[420px] w-full max-w-md overflow-hidden rounded-2xl bg-zinc-700 shadow-lg shadow-primary-900/10 sm:h-[480px] lg:max-w-none">
              {faqVisual.image ? (
                <Image
                  src={faqVisual.image}
                  alt={faq.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover object-top"
                />
              ) : (
                <AnatomyIllustration />
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
