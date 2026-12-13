import type { ConditionSection } from "./conditions-types";

export type AdviceSlug =
  | "knee-pain-daily-habits"
  | "sitting-posture-joints"
  | "prepare-for-joint-surgery"
  | "exercise-after-replacement"
  | "weight-and-joint-health"
  | "fracture-home-care"
  | "morning-walk-for-joints"
  | "calcium-vitamin-d-foods"
  | "office-desk-back-pain"
  | "high-heel-joint-pain"
  | "winter-joint-care"
  | "when-imaging-needed";

export type AdviceArticle = {
  title: string;
  excerpt: string;
  intro: string;
  sections: ConditionSection[];
};
