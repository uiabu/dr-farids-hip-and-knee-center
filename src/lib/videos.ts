import type { Dictionary } from "@/app/[locale]/dictionaries";

export type VideoKey = keyof Dictionary["videos"]["items"];

export type VideoKind = "video" | "short";

export type VideoItemConfig = {
  key: VideoKey;
  kind: VideoKind;
  duration: string;
  /** Optional 11-character YouTube video ID (e.g. "dQw4w9WgXcQ"). */
  youtubeId?: string;
  /** Optional individual YouTube watch/shorts/youtu.be URL. */
  url?: string;
  /** Optional self-hosted MP4/WebM path under /videos/. */
  videoSrc?: string;
  /** Fallback index inside Dr. Farid's official YouTube channel uploads playlist. */
  playlistIndex: number;
  /** Optional thumbnail path under /images/home/videos/ when provided. */
  thumbnail?: string;
};

/** Official uploads playlist for Dr. Farid's YouTube channel (UC -> UU). */
const CHANNEL_UPLOADS_PLAYLIST_ID = "UUDbPIaHguW9vBf0-uyj46RA";
const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Extracts a validated 11-character YouTube video ID from a raw ID or YouTube URL.
 */
export function extractYouTubeId(input?: string): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (YOUTUBE_ID_PATTERN.test(trimmed)) return trimmed;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const candidate = parsed.pathname.slice(1).split("/")[0];
      return YOUTUBE_ID_PATTERN.test(candidate) ? candidate : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com") {
      const vParam = parsed.searchParams.get("v");
      if (vParam && YOUTUBE_ID_PATTERN.test(vParam)) return vParam;

      const segments = parsed.pathname.split("/").filter(Boolean);
      if (
        (segments[0] === "shorts" || segments[0] === "embed") &&
        segments[1] &&
        YOUTUBE_ID_PATTERN.test(segments[1])
      ) {
        return segments[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Returns a privacy-friendly YouTube embed URL with autoplay enabled for the modal player.
 * Uses an explicit video ID/URL when provided, or falls back to Dr. Farid's channel uploads playlist.
 */
export function getYouTubeEmbedUrl(item: VideoItemConfig): string {
  const videoId = extractYouTubeId(item.youtubeId ?? item.url);
  if (videoId) {
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
  }
  return `https://www.youtube.com/embed/videoseries?list=${CHANNEL_UPLOADS_PLAYLIST_ID}&index=${item.playlistIndex}&autoplay=1&rel=0`;
}

/**
 * Featured videos and Shorts shown in the Videos & Shorts section.
 * Each entry references a localized item under `dict.videos.items`.
 * Set `youtubeId`, `url`, or `videoSrc` on any item to bind a specific video directly.
 */
export const videoItems: VideoItemConfig[] = [
  { key: "kneeOsteoarthritis", kind: "video", duration: "12:36", playlistIndex: 0 },
  { key: "kneeArthroscopy", kind: "video", duration: "8:14", playlistIndex: 1 },
  { key: "aclInjuryShort", kind: "short", duration: "0:58", playlistIndex: 2 },
  { key: "rehabTipsShort", kind: "short", duration: "0:49", playlistIndex: 3 },
  { key: "totalHipReplacement", kind: "video", duration: "10:27", playlistIndex: 4 },
];
