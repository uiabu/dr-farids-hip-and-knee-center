import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";

/**
 * Sticky doctor profile card shared between the About and Contact pages.
 */
export default function DoctorProfileCard({
  dict,
  bookHref,
}: {
  dict: Dictionary;
  bookHref: string;
}) {
  const { aboutPage } = dict;
  const isAnchor = bookHref.startsWith("#");
  const ctaClass =
    "flex h-11 w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-700";

  return (
    <div>
      <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-primary-50 via-primary-100/60 to-primary-100/80 pt-3">
        <Image
          src="/images/home/doctor.png"
          alt={dict.hero.name}
          width={2298}
          height={2738}
          priority
          sizes="290px"
          className="h-full w-full object-contain object-bottom"
        />
      </div>

      <div className="mt-4">
        <h2 className="text-[17px] font-bold leading-snug text-primary-600">
          {dict.hero.name}
        </h2>
        <p className="mt-1 text-xs font-semibold text-primary-400">
          {aboutPage.specialty}
        </p>
        <p className="mt-1.5 text-xs leading-5 text-zinc-500">
          {aboutPage.roleLine}
          <br />
          {aboutPage.hospitalLine}
        </p>
      </div>

      <div className="mt-5 space-y-2.5">
        {isAnchor ? (
          <a href={bookHref} className={ctaClass}>
            {aboutPage.bookCta}
          </a>
        ) : (
          <Link href={bookHref} className={ctaClass}>
            {aboutPage.bookCta}
          </Link>
        )}
        <a
          href={site.phones[0].href}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-primary-200 bg-white px-5 text-sm font-semibold text-primary-600 transition-colors hover:border-primary hover:bg-primary-50/60"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 text-primary-400"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          {site.phones[0].display}
        </a>
      </div>
    </div>
  );
}
