"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LanguageSwitch({
  toLocale,
  label,
  className,
}: {
  toLocale: string;
  label: string;
  className?: string;
}) {
  const pathname = usePathname() ?? "/";
  const segments = pathname.split("/");
  segments[1] = toLocale;
  const href = segments.join("/") || `/${toLocale}`;

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}
