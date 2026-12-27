import type { Dictionary } from "@/app/[locale]/dictionaries";

export type VideoKey = keyof Dictionary["videos"]["items"];

export type VideoCategory =
  | "all"
  | "knee-replacement"
  | "hip-replacement"
  | "arthroscopy"
  | "sports-injuries"
  | "fracture-trauma";

export type VideoKind = "video" | "short";

export type VideoCategoryOption = {
  id: VideoCategory;
  labelKey: keyof Dictionary["videos"]["categories"];
};

export const videoCategories: VideoCategoryOption[] = [
  { id: "all", labelKey: "all" },
  { id: "knee-replacement", labelKey: "kneeReplacement" },
  { id: "hip-replacement", labelKey: "hipReplacement" },
  { id: "arthroscopy", labelKey: "arthroscopy" },
  { id: "sports-injuries", labelKey: "sportsInjuries" },
  { id: "fracture-trauma", labelKey: "fractureTrauma" },
];

export type VideoItemConfig =
  | {
      key: VideoKey;
      id: string;
      kind: VideoKind;
      url: string;
      duration: string;
      categories: Exclude<VideoCategory, "all">[];
      isPlaceholder?: false;
    }
  | {
      key: VideoKey;
      kind: VideoKind;
      categories: Exclude<VideoCategory, "all">[];
      isPlaceholder: true;
    };

/**
 * Verified YouTube videos and Shorts from Dr. A.M. Farid Uddin Ahmed's
 * official channel, plus clearly marked placeholders for categories whose
 * YouTube video IDs have not been supplied yet.
 */
export const videoItems: VideoItemConfig[] = [
  // Regular Videos (16:9) — verified IDs & durations
  {
    key: "osteoarthritisTalk",
    id: "ZEgVqAFLD1g",
    kind: "video",
    url: "https://youtu.be/ZEgVqAFLD1g",
    duration: "8:07",
    categories: ["knee-replacement", "hip-replacement"],
  },
  {
    key: "implantRemovalThr",
    id: "FL3J3VqoHPg",
    kind: "video",
    url: "https://youtu.be/FL3J3VqoHPg",
    duration: "0:28",
    categories: ["hip-replacement"],
  },
  {
    key: "thrTenYearFollowup",
    id: "IWIZ_JTDYCM",
    kind: "video",
    url: "https://youtu.be/IWIZ_JTDYCM",
    duration: "0:27",
    categories: ["hip-replacement"],
  },
  {
    key: "fourYearTkrResult",
    id: "pjTIm-1pGLM",
    kind: "video",
    url: "https://youtu.be/pjTIm-1pGLM",
    duration: "0:19",
    categories: ["knee-replacement"],
  },

  // YouTube Shorts (9:16) — verified IDs & durations
  {
    key: "successfulThrShort",
    id: "PfaYTmHyl9c",
    kind: "short",
    url: "https://youtube.com/shorts/PfaYTmHyl9c",
    duration: "0:49",
    categories: ["hip-replacement"],
  },
  {
    key: "bilateralThrShort",
    id: "OovzwspYrCc",
    kind: "short",
    url: "https://youtube.com/shorts/OovzwspYrCc",
    duration: "1:09",
    categories: ["hip-replacement"],
  },
  {
    key: "nonCementedThrShort",
    id: "SqoeJbfB-Jo",
    kind: "short",
    url: "https://youtube.com/shorts/SqoeJbfB-Jo",
    duration: "1:05",
    categories: ["hip-replacement"],
  },
  {
    key: "tkrThreeMonthShort",
    id: "7wDpCO4vXq8",
    kind: "short",
    url: "https://youtube.com/shorts/7wDpCO4vXq8",
    duration: "0:21",
    categories: ["knee-replacement"],
  },
  {
    key: "tkrDayFourteenShort",
    id: "dnP5SCYUHVM",
    kind: "short",
    url: "https://youtube.com/shorts/dnP5SCYUHVM",
    duration: "0:30",
    categories: ["knee-replacement"],
  },
  {
    key: "tkrSuccessShort",
    id: "6N39fmpGFaI",
    kind: "short",
    url: "https://youtube.com/shorts/6N39fmpGFaI",
    duration: "1:17",
    categories: ["knee-replacement"],
  },

  // Placeholders for categories awaiting real YouTube IDs
  {
    key: "arthroscopyPlaceholderVideo",
    kind: "video",
    categories: ["arthroscopy"],
    isPlaceholder: true,
  },
  {
    key: "sportsPlaceholderVideo",
    kind: "video",
    categories: ["sports-injuries"],
    isPlaceholder: true,
  },
  {
    key: "fracturePlaceholderVideo",
    kind: "video",
    categories: ["fracture-trauma"],
    isPlaceholder: true,
  },
  {
    key: "arthroscopyPlaceholderShort",
    kind: "short",
    categories: ["arthroscopy"],
    isPlaceholder: true,
  },
  {
    key: "sportsPlaceholderShort",
    kind: "short",
    categories: ["sports-injuries"],
    isPlaceholder: true,
  },
  {
    key: "fracturePlaceholderShort",
    kind: "short",
    categories: ["fracture-trauma"],
    isPlaceholder: true,
  },
];
