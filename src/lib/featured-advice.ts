import type { Dictionary } from "@/app/[locale]/dictionaries";
import type { AdviceSlug } from "./advice-types";

export type FeaturedAdviceCategoryKey =
  keyof Dictionary["advice"]["home"]["categories"];

export type FeaturedAdviceItem = {
  slug: AdviceSlug;
  categoryKey: FeaturedAdviceCategoryKey;
};

/**
 * Three featured health-tips articles rendered on the homepage section.
 * Each slug points to a full article in `adviceContent` and its WebP cover
 * under `/images/health-tips/[locale]/[slug].webp`.
 */
export const featuredAdviceItems: FeaturedAdviceItem[] = [
  { slug: "prepare-for-joint-surgery", categoryKey: "surgeryPrep" },
  { slug: "fracture-home-care", categoryKey: "fracture" },
  { slug: "knee-pain-daily-habits", categoryKey: "practicalTips" },
];
