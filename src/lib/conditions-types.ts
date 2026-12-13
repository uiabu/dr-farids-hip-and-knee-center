import type { Dictionary } from "@/app/[locale]/dictionaries";

export type ConditionSlug = Dictionary["services"]["groups"][number]["items"][number]["slug"];

export type ConditionSection = {
  title: string;
  body?: string;
  items?: string[];
};

export type ConditionDetail = {
  title: string;
  intro: string;
  sections: ConditionSection[];
};
