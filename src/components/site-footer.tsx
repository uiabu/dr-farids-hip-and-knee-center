import Link from "next/link";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";

export default function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-zinc-200 bg-white pb-24 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-semibold text-zinc-900">{dict.brand}</p>
            <p className="mt-1 text-sm text-zinc-600">
              {site.chamber} — {site.address}
            </p>
            <p className="mt-1 text-sm text-zinc-600">
              {site.phones.map((phone) => phone.display).join(" · ")} ·{" "}
              {dict.appointment.shortcodeLabel}: {site.shortcode}
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm md:items-end">
            <Link
              href={`/${dict.footer.switchTo}`}
              className="font-semibold text-primary hover:underline"
            >
              {dict.footer.switchLabel}
            </Link>
            <a href={site.phones[0].href} className="text-zinc-600 hover:text-primary">
              {dict.appointment.callNow}: {site.phones[0].display}
            </a>
          </div>
        </div>
        <p className="mt-8 border-t border-zinc-100 pt-6 text-xs leading-6 text-zinc-500">
          {dict.footer.disclaimer}
        </p>
        <p className="mt-2 text-xs text-zinc-400">
          © {site.copyrightYear} {dict.brand} — {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
