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
  /** Optional real radiograph paths under /images/home/cases/ when provided. */
  beforeImage?: string;
  afterImage?: string;
};

/**
 * Featured treated patient cases shown in the Treatment Results section.
 * Each item maps to a dictionary entry in `treatedPatients.cases` and links
 * to its matching `/conditions/[slug]` page.
 */
export const treatedCases: TreatedCase[] = [
  {
    key: "totalKnee",
    slug: "knee-replacement",
    variant: "knee-replacement",
  },
  {
    key: "totalHip",
    slug: "hip-replacement",
    variant: "hip-replacement",
  },
  {
    key: "revisionKnee",
    slug: "worn-joint-replacement",
    variant: "revision-knee",
  },
  {
    key: "aclReconstruction",
    slug: "acl-tear",
    variant: "acl-reconstruction",
  },
  {
    key: "kneeArthroscopy",
    slug: "keyhole-surgery",
    variant: "knee-arthroscopy",
  },
  {
    key: "complexReconstruction",
    slug: "fracture-surgery",
    variant: "complex-joint",
  },
];
