"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-primary-100 bg-white/85 backdrop-blur-md transition-[box-shadow,background-color] duration-300 ${
        scrolled ? "shadow-lg shadow-primary-900/5" : ""
      }`}
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href={`/${locale}`}
          aria-label={dict.hero.name}
          className="flex items-center"
        >
          <Image
            src="/images/logo.png"
            alt={dict.hero.name}
            width={2604}
            height={1000}
            priority
            className="h-11 w-auto sm:h-12"
          />
        </Link>
        <nav className="hidden items-center gap-1 text-sm font-medium text-zinc-600 lg:flex">
          <Link
            href={`/${locale}`}
            className="rounded-full border border-transparent px-3 py-1.5 transition-colors hover:border-primary-100 hover:bg-primary-50 hover:text-primary"
          >
            {dict.nav.home}
          </Link>
          <Link
            href={`/${locale}/about`}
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
