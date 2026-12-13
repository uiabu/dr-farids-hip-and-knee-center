"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export default function BackToTop({ label }: { label: string }) {
  const show = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 700,
    () => false,
  );

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={label}
      className={`fixed right-5 bottom-24 z-40 hidden h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-primary-700 text-white shadow-lg shadow-primary-900/30 transition-all duration-300 hover:bg-primary-600 md:flex ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    </button>
  );
}
