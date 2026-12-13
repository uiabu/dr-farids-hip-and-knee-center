"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import { serviceIcons } from "./service-icons";

export default function ServicesMegaMenu({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), 150);
  }, [cancelClose]);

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

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={`flex items-center gap-1 rounded-full border border-transparent px-3 py-1.5 transition-colors ${
          open
            ? "border-primary-100 bg-primary-50 text-primary"
            : "hover:border-primary-100 hover:bg-primary-50 hover:text-primary"
        }`}
      >
        {dict.nav.services}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div
        className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${
          open ? "" : "pointer-events-none"
        }`}
      >
        <div
          className={`w-[min(88vw,56rem)] origin-top rounded-3xl border border-primary-100 bg-white p-6 shadow-2xl shadow-primary-900/10 transition-all duration-200 ${
            open
              ? "translate-y-0 scale-100 opacity-100"
              : "-translate-y-2 scale-[0.98] opacity-0"
          }`}
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.services.groups.map((group, index) => (
              <div key={group.title}>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      {serviceIcons[index]}
                    </svg>
                  </span>
                  <span className="text-sm font-semibold text-zinc-900">
                    {group.title}
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/${locale}/conditions/${item.slug}`}
                        onClick={() => setOpen(false)}
                        className="block text-[13px] leading-6 text-zinc-600 transition-colors hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex h-full flex-col justify-between rounded-2xl bg-gradient-to-br from-primary-900 to-primary-700 p-5 text-white sm:col-span-2 lg:col-span-1 lg:col-start-4 lg:row-span-2 lg:row-start-1">
              <div>
                <h3 className="text-sm font-bold leading-6">
                  {dict.services.cta.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-5 text-primary-100/85">
                  {dict.services.cta.sub}
                </p>
              </div>
              <a
                href={site.phones[0].href}
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-primary-800 shadow-md transition-all hover:bg-primary-50"
              >
                {dict.services.cta.button} · {site.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
