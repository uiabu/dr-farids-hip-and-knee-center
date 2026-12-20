import type { Dictionary } from "@/app/[locale]/dictionaries";

export type PatientStoryKey = keyof Dictionary["testimonials"]["items"];

export type PatientStoryConfig = {
  key: PatientStoryKey;
  /** Optional portrait path under /images/home/patients/ when provided. */
  avatar?: string;
};

/**
 * Featured patient stories shown in the Patient Stories section.
 * Each item references an entry in `dict.testimonials.items`.
 */
export const patientStories: PatientStoryConfig[] = [
  { key: "juniadur" },
  { key: "shafiur" },
  { key: "saiful" },
];
