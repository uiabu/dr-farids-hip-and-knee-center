import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import Reveal from "./reveal";

export default function Videos({ dict }: { dict: Dictionary }) {
  const { videos } = dict;
  return (
    <section
      className="bg-gradient-to-b from-white via-primary-100/50 to-white py-16"
      id="videos"
    >
      <div className="mx-auto max-w-3xl scroll-mt-20 px-4 text-center">
        <Reveal>
          <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
            {videos.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            {videos.title}
          </h2>
          <p className="mt-3 text-zinc-600">{videos.sub}</p>
          <a
            href={site.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex h-13 items-center gap-3 rounded-full bg-primary px-7 font-semibold text-primary-foreground shadow-lg shadow-primary-300/50 transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-300/50"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m10 8 6 4-6 4Z" />
            </svg>
            {videos.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
