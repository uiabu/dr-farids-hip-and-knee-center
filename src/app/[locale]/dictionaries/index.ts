import bn from "./bn";
import en from "./en";

export type Dictionary = typeof bn;
export type Locale = "bn" | "en";

export const locales: Locale[] = ["bn", "en"];
export const defaultLocale: Locale = "bn";

export const hasLocale = (locale: string): locale is Locale =>
  locale === "bn" || locale === "en";

export const getDictionary = (locale: Locale): Dictionary =>
  locale === "bn" ? bn : en;
