import type { Locale } from "@/app/[locale]/dictionaries";
import { adviceContentBn } from "./advice-bn";
import { adviceContentEn } from "./advice-en";
import type {
  AdviceArticle,
  AdviceSlug,
} from "./advice-types";

export const adviceContent: Record<
  Locale,
  Record<AdviceSlug, AdviceArticle>
> = {
  bn: adviceContentBn,
  en: adviceContentEn,
};

export function adviceSlugs(locale: Locale): AdviceSlug[] {
  return Object.keys(adviceContent[locale]) as AdviceSlug[];
}

export function getAdvice(
  locale: Locale,
  slug: string,
): AdviceArticle | undefined {
  return (adviceContent[locale] as Record<string, AdviceArticle>)[slug];
}

export function adviceImageUrl(locale: Locale, slug: string): string {
  return `/images/health-tips/${locale}/${slug}.webp`;
}
