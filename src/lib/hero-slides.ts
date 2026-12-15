import type { Dictionary } from "@/app/[locale]/dictionaries";

type HeroSlideText = {
  /** Which `hero.slides` entry (per-locale title/description) belongs to this slide. */
  text: keyof Dictionary["hero"]["slides"];
};

export type HeroSlide = HeroSlideText &
  (
    | {
        /** Secondary image shown behind the permanent doctor. */
        image: string;
        width: number;
        height: number;
        /** Optional alt text; falls back to the doctor's name from the dictionary. */
        alt?: string;
      }
    | {
        /** No secondary image — the permanent doctor alone is the slide's visual. */
        image?: undefined;
      }
  );

/**
 * Hero slider slides, in show order. The section background
 * (hero-main-bg.png) and the doctor (doctor.png) stay permanent; each slide's
 * optional secondary image + text animate in behind the doctor. Add future
 * slides here AND a matching text entry under `hero.slides` in both
 * dictionaries.
 */
export const heroSlides: HeroSlide[] = [
  // Slide 1: doctor only.
  { text: "hipKnee" },
  // Slide 2: knee illustration behind the doctor.
  {
    image: "/images/home/hero/hero-bg-1.png",
    width: 2268,
    height: 2162,
    text: "sports",
    alt: "Knee anatomy illustration highlighting the ACL ligament and meniscus",
  },
  // Slide 3: knee replacement implant behind the doctor.
  {
    image: "/images/home/hero/hero-bg-2.png",
    width: 1134,
    height: 1081,
    text: "kneeReplacement",
    alt: "Knee replacement implant illustration showing the artificial joint",
  },
  // Slide 4: hip replacement implant behind the doctor.
  {
    image: "/images/home/hero/hero-bg-3.png",
    width: 1134,
    height: 1081,
    text: "hipReplacement",
    alt: "Hip replacement implant illustration showing the artificial joint",
  },
];
