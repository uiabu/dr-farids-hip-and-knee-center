import type { ConditionSection } from "./conditions-types";

export type AdviceSlug =
  | "knee-pain-daily-habits"
  | "sitting-posture-joints"
  | "prepare-for-joint-surgery"
  | "exercise-after-replacement"
  | "weight-and-joint-health"
  | "fracture-home-care";

export type AdviceArticle = {
  title: string;
  excerpt: string;
  intro: string;
  sections: ConditionSection[];
};
