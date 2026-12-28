"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const localeLabels: Record<string, string> = {
  en: "EN",
  bn: "বাং",
};

export default function LanguageSwitch({
  toLocale,
  label,
  className,
  variant = "pill",
}: {
  toLocale: string;
  label: string;
  className?: string;
  variant?: "pill" | "link" | "topbar" | "footer";
}) {
  const pathname = usePathname() ?? "/";
  const segments = pathname.split("/");
  const currentLocale =
    segments[1] && localeLabels[segments[1]]
      ? segments[1]
      : toLocale === "en"
        ? "bn"
        : "en";
  segments[1] = toLocale;
  const href = segments.join("/") || `/${toLocale}`;

  if (variant === "link") {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }

  if (variant === "footer") {
    return (
      <Link
        href={href}
        aria-label={label}
        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/20 ${
          className ?? ""
        }`}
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
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
        <span className="text-white">
          {localeLabels[currentLocale] ?? currentLocale.toUpperCase()}
        </span>
        <span aria-hidden="true" className="h-3 w-px bg-white/25" />
        <span className="text-primary-200">
          {localeLabels[toLocale] ?? toLocale.toUpperCase()}
        </span>
      </Link>
    );
  }

  if (variant === "topbar") {
    return (
      <Link
        href={href}
        aria-label={label}
        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold transition-colors hover:border-white/35 hover:bg-white/20 ${
          className ?? ""
        }`}
      >
        <span className="text-white">
          {localeLabels[currentLocale] ?? currentLocale.toUpperCase()}
        </span>
        <span aria-hidden="true" className="h-3 w-px bg-white/25" />
        <span className="text-primary-200">
          {localeLabels[toLocale] ?? toLocale.toUpperCase()}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-label={label}
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-primary/50 bg-primary px-3.5 py-1.5 text-sm font-semibold transition-colors hover:border-primary-400/70 hover:bg-primary-700 ${
        className ?? ""
      }`}
    >
      <span className="text-white">
        {localeLabels[currentLocale] ?? currentLocale.toUpperCase()}
      </span>
      <span aria-hidden="true" className="h-3.5 w-px bg-primary-400/50" />
      <span className="text-primary-300">
        {localeLabels[toLocale] ?? toLocale.toUpperCase()}
      </span>
    </Link>
  );
}
