import type { ConditionSlug } from "./conditions-types";

export type ConditionVisual = {
  src: string;
  fit: "cover" | "contain";
  objectPosition?: string;
  backdropClass: string;
};

const LIGHT_CLINICAL_BACKDROP =
  "bg-gradient-to-br from-primary-50 via-white to-primary-100/75";
const DARK_RADIOGRAPH_BACKDROP = "bg-[#07101c]";

/**
 * Relevant medical visual shown at the top of each `/[locale]/conditions/[slug]`
 * service detail page. Every `ConditionSlug` is enforced by TypeScript.
 */
export const conditionVisuals: Record<ConditionSlug, ConditionVisual> = {
  // Joint Replacement
  "knee-replacement": {
    src: "/images/home/hero/hero-bg-2.png",
    fit: "contain",
    backdropClass: LIGHT_CLINICAL_BACKDROP,
  },
  "hip-replacement": {
    src: "/images/home/hero/hero-bg-3.png",
    fit: "contain",
    backdropClass: LIGHT_CLINICAL_BACKDROP,
  },
  "worn-joint-replacement": {
    src: "/images/home/cases/revision-knee-after.webp",
    fit: "cover",
    objectPosition: "object-center",
    backdropClass: DARK_RADIOGRAPH_BACKDROP,
  },

  // Arthroscopy (Keyhole Surgery)
  "ligament-meniscus-injury": {
    src: "/images/home/hero/hero-bg-1.png",
    fit: "contain",
    backdropClass: LIGHT_CLINICAL_BACKDROP,
  },
  "knee-cartilage-problems": {
    src: "/images/home/cases/arthroscopy-before.webp",
    fit: "cover",
    objectPosition: "object-center",
    backdropClass: DARK_RADIOGRAPH_BACKDROP,
  },
  "keyhole-surgery": {
    src: "/images/home/treatment-journey/treatment-plan.png",
    fit: "cover",
    objectPosition: "object-top",
    backdropClass: LIGHT_CLINICAL_BACKDROP,
  },

  // Arthritis & Joint Pain
  "knee-hip-osteoarthritis": {
    src: "/images/home/treatment-journey/diagnosis.png",
    fit: "cover",
    objectPosition: "object-center",
    backdropClass: LIGHT_CLINICAL_BACKDROP,
  },
  "rheumatoid-arthritis": {
    src: "/images/home/cases/total-knee-before.webp",
    fit: "cover",
    objectPosition: "object-center",
    backdropClass: DARK_RADIOGRAPH_BACKDROP,
  },
  "injection-therapy": {
    src: "/images/home/treatment-journey/consultation.png",
    fit: "cover",
    objectPosition: "object-top",
    backdropClass: LIGHT_CLINICAL_BACKDROP,
  },

  // Fracture & Trauma
  "fracture-care": {
    src: "/images/home/cases/complex-fracture-before.webp",
    fit: "cover",
    objectPosition: "object-center",
    backdropClass: DARK_RADIOGRAPH_BACKDROP,
  },
  "fracture-surgery": {
    src: "/images/home/cases/complex-fracture-after.webp",
    fit: "cover",
    objectPosition: "object-center",
    backdropClass: DARK_RADIOGRAPH_BACKDROP,
  },
  malunion: {
    src: "/images/home/cases/total-hip-after.webp",
    fit: "cover",
    objectPosition: "object-center",
    backdropClass: DARK_RADIOGRAPH_BACKDROP,
  },

  // Sports & Ligament Injuries
  "acl-tear": {
    src: "/images/home/cases/acl-after.webp",
    fit: "cover",
    objectPosition: "object-center",
    backdropClass: DARK_RADIOGRAPH_BACKDROP,
  },
  "knee-sprain": {
    src: "/images/home/hero/hero-bg-1.png",
    fit: "contain",
    backdropClass: LIGHT_CLINICAL_BACKDROP,
  },
  "sports-rehabilitation": {
    src: "/images/home/treatment-journey/recovery.png",
    fit: "cover",
    objectPosition: "object-top",
    backdropClass: LIGHT_CLINICAL_BACKDROP,
  },

  // Other Orthopaedic Problems
  "frozen-shoulder": {
    src: "/images/home/treatment-journey/consultation.png",
    fit: "cover",
    objectPosition: "object-top",
    backdropClass: LIGHT_CLINICAL_BACKDROP,
  },
  "back-pain-sciatica": {
    src: "/images/home/treatment-journey/diagnosis.png",
    fit: "cover",
    objectPosition: "object-center",
    backdropClass: LIGHT_CLINICAL_BACKDROP,
  },
  "heel-ankle-pain": {
    src: "/images/home/treatment-journey/recovery.png",
    fit: "cover",
    objectPosition: "object-top",
    backdropClass: LIGHT_CLINICAL_BACKDROP,
  },
};

export function getConditionVisual(slug: string): ConditionVisual {
  return (
    (conditionVisuals as Record<string, ConditionVisual | undefined>)[slug] ?? {
      src: "/images/home/treatment-journey/diagnosis.png",
      fit: "cover",
      objectPosition: "object-center",
      backdropClass: LIGHT_CLINICAL_BACKDROP,
    }
  );
}
