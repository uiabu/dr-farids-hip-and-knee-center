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
  variant?: "pill" | "link";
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

  return (
    <Link
      href={href}
      aria-label={label}
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-primary-600/50 bg-primary-950 px-3.5 py-1.5 text-sm font-semibold transition-colors hover:border-primary-400/70 hover:bg-primary-900/50 ${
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
