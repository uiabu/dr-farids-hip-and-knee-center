import type { Dictionary } from "@/app/[locale]/dictionaries";

export type JourneyStepKey = keyof Dictionary["journey"]["items"];

export type JourneyStepConfig = {
  key: JourneyStepKey;
  /** Photo path under /images/home/treatment-journey/. */
  image?: string;
};

/**
 * Five-step treatment journey shown in order inside the Treatment Journey
 * section. Each entry references a localized item under `dict.journey.items`.
 */
export const journeySteps: JourneyStepConfig[] = [
  {
    key: "book",
    image: "/images/home/treatment-journey/book-appointment.png",
  },
  {
    key: "consultation",
    image: "/images/home/treatment-journey/consultation.png",
  },
  {
    key: "diagnosis",
    image: "/images/home/treatment-journey/diagnosis.png",
  },
  {
    key: "plan",
    image: "/images/home/treatment-journey/treatment-plan.png",
  },
  {
    key: "recovery",
    image: "/images/home/treatment-journey/recovery.png",
  },
];
