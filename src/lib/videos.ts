import type { Dictionary } from "@/app/[locale]/dictionaries";

export type VideoKey = keyof Dictionary["videos"]["items"];

export type VideoKind = "video" | "short";

export type VideoItemConfig = {
  key: VideoKey;
  kind: VideoKind;
  duration: string;
  /** Optional individual YouTube URL; falls back to `site.youtubeUrl`. */
  url?: string;
  /** Optional thumbnail path under /images/home/videos/ when provided. */
  thumbnail?: string;
};

/**
 * Featured videos and Shorts shown in the Videos & Shorts section.
 * Each entry references a localized item under `dict.videos.items`.
 */
export const videoItems: VideoItemConfig[] = [
  { key: "kneeOsteoarthritis", kind: "video", duration: "12:36" },
  { key: "kneeArthroscopy", kind: "video", duration: "8:14" },
  { key: "aclInjuryShort", kind: "short", duration: "0:58" },
  { key: "rehabTipsShort", kind: "short", duration: "0:49" },
  { key: "totalHipReplacement", kind: "video", duration: "10:27" },
];
