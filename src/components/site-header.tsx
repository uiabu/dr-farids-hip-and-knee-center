import Link from "next/link";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import OpenBadge from "./open-badge";

export default function SiteHeader({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-primary-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href={`/${locale}`} className="leading-tight">
          <span className="block text-sm font-bold text-zinc-900 sm:text-lg">
            {dict.hero.name}
          </span>
          <span className="mt-0.5 hidden text-xs font-medium text-primary-700 sm:block">
            {dict.hero.role}
          </span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-zinc-600 lg:flex">
          <a href="#about" className="transition-colors hover:text-primary">
            {dict.nav.about}
          </a>
          <a href="#services" className="transition-colors hover:text-primary">
            {dict.nav.services}
          </a>
          <a href="#videos" className="transition-colors hover:text-primary">
            {dict.nav.videos}
          </a>
          <Link
            href={`/${locale}/guide`}
            className="transition-colors hover:text-primary"
          >
            {dict.nav.guide}
          </Link>
          <a href="#faq" className="transition-colors hover:text-primary">
            {dict.nav.faq}
          </a>
          <a href="#chamber" className="transition-colors hover:text-primary">
            {dict.nav.chamber}
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <OpenBadge
              open={dict.status.open}
              until={dict.status.until}
              opensToday={dict.status.opensToday}
              closed={dict.status.closed}
            />
          </div>
          <Link
            href={`/${dict.nav.switchTo}`}
            className="text-sm font-semibold text-primary hover:underline"
          >
            {dict.nav.switchLabel}
          </Link>
          <a
            href={site.phones[0].href}
            className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary-700 hover:shadow-md hover:shadow-primary-300 sm:block"
          >
            {dict.nav.call}
          </a>
        </div>
      </div>
    </header>
  );
}
