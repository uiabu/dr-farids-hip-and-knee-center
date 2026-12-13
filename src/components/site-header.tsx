import Link from "next/link";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import LanguageSwitch from "./language-switch";
import MobileNav from "./mobile-nav";
import OpenBadge from "./open-badge";
import ServicesMegaMenu from "./services-mega-menu";

export default function SiteHeader({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-primary-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href={`/${locale}`} className="leading-tight">
          <span className="block text-sm font-bold text-zinc-900 sm:text-lg">
            {dict.hero.name}
          </span>
          <span className="mt-0.5 hidden text-xs font-medium text-primary-700 sm:block">
            {dict.hero.role}
          </span>
        </Link>
        <nav className="hidden items-center gap-1 text-sm font-medium text-zinc-600 lg:flex">
          <Link
            href={`/${locale}#about`}
            className="rounded-full border border-transparent px-3 py-1.5 transition-colors hover:border-primary-100 hover:bg-primary-50 hover:text-primary"
          >
            {dict.nav.about}
          </Link>
          <ServicesMegaMenu dict={dict} locale={locale} />
          <Link
            href={`/${locale}/health-tips`}
            className="rounded-full border border-transparent px-3 py-1.5 transition-colors hover:border-primary-100 hover:bg-primary-50 hover:text-primary"
          >
            {dict.nav.advice}
          </Link>
          <Link
            href={`/${locale}/pain-guide`}
            className="hidden rounded-full border border-transparent px-3 py-1.5 transition-colors hover:border-primary-100 hover:bg-primary-50 hover:text-primary xl:block"
          >
            {dict.nav.painGuide}
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="rounded-full border border-transparent px-3 py-1.5 transition-colors hover:border-primary-100 hover:bg-primary-50 hover:text-primary"
          >
            {dict.nav.contact}
          </Link>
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
          <LanguageSwitch
            toLocale={dict.nav.switchTo}
            label={dict.nav.switchLabel}
            className="whitespace-nowrap text-sm font-semibold text-primary hover:underline"
          />
          <a
            href={site.phones[0].href}
            className="btn-glow hidden whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary-700 sm:block"
          >
            {dict.nav.call}
          </a>
          <MobileNav dict={dict} locale={locale} />
        </div>
      </div>
    </header>
  );
}
