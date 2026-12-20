import type { Dictionary } from "@/app/[locale]/dictionaries";
import type { ConditionSlug } from "./conditions-types";

export type TreatedCaseKey = keyof Dictionary["treatedPatients"]["cases"];

export type TreatedCaseVariant =
  | "knee-replacement"
  | "hip-replacement"
  | "revision-knee"
  | "acl-reconstruction"
  | "knee-arthroscopy"
  | "complex-joint";

export type TreatedCase = {
  key: TreatedCaseKey;
  slug: ConditionSlug;
  variant: TreatedCaseVariant;
  /** Shown in the 2-column homepage Before & After showcase. */
  featured?: boolean;
  /** Marks illustrative demo radiographs; omit once real consented patient X-rays are swapped in. */
  isIllustrative?: boolean;
  /** Radiograph pair under /images/home/cases/. */
  images?: {
    before: string;
    after: string;
  };
};

/**
 * Featured treated patient cases shown in the Treatment Results section
 * and the dedicated /[locale]/before-after gallery page.
 * Each item maps to a dictionary entry in `treatedPatients.cases` and links
 * to its matching `/conditions/[slug]` page.
 */
export const treatedCases: TreatedCase[] = [
  {
    key: "totalKnee",
    slug: "knee-replacement",
    variant: "knee-replacement",
    featured: true,
    isIllustrative: true,
    images: {
      before: "/images/home/cases/total-knee-before.webp",
      after: "/images/home/cases/total-knee-after.webp",
    },
  },
  {
    key: "totalHip",
    slug: "hip-replacement",
    variant: "hip-replacement",
    featured: true,
    isIllustrative: true,
    images: {
      before: "/images/home/cases/total-hip-before.webp",
      after: "/images/home/cases/total-hip-after.webp",
    },
  },
  {
    key: "revisionKnee",
    slug: "worn-joint-replacement",
    variant: "revision-knee",
    isIllustrative: true,
    images: {
      before: "/images/home/cases/revision-knee-before.webp",
      after: "/images/home/cases/revision-knee-after.webp",
    },
  },
  {
    key: "aclReconstruction",
    slug: "acl-tear",
    variant: "acl-reconstruction",
    isIllustrative: true,
    images: {
      before: "/images/home/cases/acl-before.webp",
      after: "/images/home/cases/acl-after.webp",
    },
  },
  {
    key: "kneeArthroscopy",
    slug: "keyhole-surgery",
    variant: "knee-arthroscopy",
    isIllustrative: true,
    images: {
      before: "/images/home/cases/arthroscopy-before.webp",
      after: "/images/home/cases/arthroscopy-after.webp",
    },
  },
  {
    key: "complexReconstruction",
    slug: "fracture-surgery",
    variant: "complex-joint",
    isIllustrative: true,
    images: {
      before: "/images/home/cases/complex-fracture-before.webp",
      after: "/images/home/cases/complex-fracture-after.webp",
    },
  },
];

export const featuredTreatedCases = treatedCases.filter(
  (item) => item.featured,
);
