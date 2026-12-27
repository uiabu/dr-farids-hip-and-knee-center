"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";

export default function MobileNav({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const close = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  const linkClass =
    "block rounded-xl px-3 py-2.5 text-[15px] font-semibold text-zinc-700 transition-colors hover:bg-primary-50 hover:text-primary";

  return (
    <div ref={rootRef} className="relative lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={dict.nav.menu}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-100 text-primary transition-colors hover:bg-primary-50"
      >
        {open ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="h-5 w-5"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="h-5 w-5"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>
      <div
        className={`absolute right-0 top-full z-50 mt-2 w-[min(88vw,20rem)] ${
          open ? "" : "pointer-events-none"
        }`}
      >
        <div
          className={`max-h-[70vh] origin-top overflow-y-auto rounded-3xl border border-primary-100 bg-white p-3 shadow-2xl shadow-primary-900/10 transition-all duration-200 ${
            open
              ? "translate-y-0 scale-100 opacity-100"
              : "-translate-y-2 scale-[0.98] opacity-0"
          }`}
        >
          <Link href={`/${locale}`} onClick={close} className={linkClass}>
            {dict.nav.home}
          </Link>
          <Link href={`/${locale}/about`} onClick={close} className={linkClass}>
            {dict.nav.about}
          </Link>
          <button
            type="button"
            aria-expanded={servicesOpen}
            onClick={() => setServicesOpen((value) => !value)}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-semibold text-zinc-700 transition-colors hover:bg-primary-50 hover:text-primary"
          >
            {dict.nav.services}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`h-4 w-4 transition-transform duration-200 ${
                servicesOpen ? "rotate-180" : ""
              }`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          {servicesOpen ? (
            <div className="mb-2 ml-3 space-y-4 border-l border-primary-100 pl-3">
              {dict.services.groups.map((group) => (
                <div key={group.title}>
                  <p className="px-3 text-xs font-bold text-primary-700">
                    {group.title}
                  </p>
                  <ul className="mt-1">
                    {group.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/${locale}/conditions/${item.slug}`}
                          onClick={close}
                          className="block rounded-xl px-3 py-1.5 text-sm text-zinc-600 transition-colors hover:bg-primary-50 hover:text-primary"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}
          <Link
            href={`/${locale}/health-tips`}
            onClick={close}
            className={linkClass}
          >
            {dict.nav.advice}
          </Link>
          <Link
            href={`/${locale}/pain-guide`}
            onClick={close}
            className={linkClass}
          >
            {dict.nav.painGuide}
          </Link>
          <Link
            href={`/${locale}/contact`}
            onClick={close}
            className={linkClass}
          >
            {dict.nav.contact}
          </Link>
          <a
            href={site.phones[0].href}
            className="btn-glow mt-2 flex h-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-700"
          >
            {dict.nav.call} · {site.phones[0].display}
          </a>
        </div>
      </div>
    </div>
  );
}
