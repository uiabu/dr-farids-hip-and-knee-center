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
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href={`/${locale}`} className="text-sm font-semibold leading-tight text-zinc-900 sm:text-base">
          {dict.brand}
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 md:flex">
          <a href="#about" className="hover:text-primary">
            {dict.nav.about}
          </a>
          <a href="#services" className="hover:text-primary">
            {dict.nav.services}
          </a>
          <a href="#faq" className="hover:text-primary">
            {dict.nav.faq}
          </a>
          <a href="#chamber" className="hover:text-primary">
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
            className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-700 sm:block"
          >
            {dict.nav.call}
          </a>
        </div>
      </div>
    </header>
  );
}
