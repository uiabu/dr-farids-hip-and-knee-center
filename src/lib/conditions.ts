import type { Locale } from "@/app/[locale]/dictionaries";
import { conditionContentBn } from "./conditions-bn";
import { conditionContentEn } from "./conditions-en";
import type {
  ConditionDetail,
  ConditionSlug,
} from "./conditions-types";

export const conditionContent: Record<
  Locale,
  Record<ConditionSlug, ConditionDetail>
> = {
  bn: conditionContentBn,
  en: conditionContentEn,
};

export function conditionSlugs(locale: Locale): ConditionSlug[] {
  return Object.keys(
    conditionContent[locale],
  ) as ConditionSlug[];
}

export function getCondition(
  locale: Locale,
  slug: string,
): ConditionDetail | undefined {
  return (
    conditionContent[locale] as Record<string, ConditionDetail>
  )[slug];
}
