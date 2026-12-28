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
    <>
      <div className="border-b border-primary-700/60 bg-primary text-xs text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2">
          {/* Chamber Opening Time & Serial Number (Left) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-4">
            <OpenBadge
              statusCopy={dict.status}
              hoursLine={dict.hero.hoursLine}
            />

            <span
              aria-hidden="true"
              className="hidden h-3.5 w-px bg-white/20 sm:inline-block"
            />

            <a
              href={site.phones[0].href}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-primary-200"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 shrink-0 text-primary-200"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span className="font-normal text-primary-200">
                {dict.topBar.serialLabel}
              </span>
              <span>{site.phones[0].display}</span>
            </a>
          </div>

          {/* Live Google Location & Language Switch (Right) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-4">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary-100 transition-colors hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 shrink-0 text-primary-200"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="hidden md:inline">
                {dict.topBar.locationText}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {dict.topBar.mapLabel}
              </span>
            </a>

            <span aria-hidden="true" className="h-3.5 w-px bg-white/20" />

            <LanguageSwitch
              toLocale={dict.nav.switchTo}
              label={dict.nav.switchLabel}
              variant="topbar"
            />
          </div>
        </div>
      </div>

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
          <a
            href={site.phones[0].href}
            aria-label={`${dict.nav.call} ${site.phones[0].display}`}
            className="btn-glow hidden items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-700 sm:inline-flex"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>{site.phones[0].display}</span>
          </a>
          <MobileNav dict={dict} locale={locale} />
        </div>
      </div>
    </header>
    </>
  );
}
