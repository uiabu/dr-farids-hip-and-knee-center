import type { Dictionary } from "@/app/[locale]/dictionaries";

export type JourneyStepKey = keyof Dictionary["journey"]["items"];

export type JourneyStepConfig = {
  key: JourneyStepKey;
  /** Optional photo path under /images/home/journey/ when provided. */
  image?: string;
};

/**
 * Five-step treatment journey shown in order inside the Treatment Journey
 * section. Each entry references a localized item under `dict.journey.items`.
 */
export const journeySteps: JourneyStepConfig[] = [
  { key: "book" },
  { key: "consultation" },
  { key: "diagnosis" },
  { key: "plan" },
  { key: "recovery" },
];
