import Link from "next/link";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";

export default function SiteFooter({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  return (
    <footer className="bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 pb-24 text-primary-50 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="text-lg font-bold text-white">{dict.hero.name}</p>
            <p className="mt-1 text-sm font-medium text-primary-200">
              {dict.hero.role}
            </p>
            <p className="mt-3 text-sm leading-6 text-primary-100/80">
              {site.chamber} — {site.address}
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm md:items-end">
            <Link
              href={`/${locale}/guide`}
              className="font-semibold text-white hover:text-primary-200 hover:underline"
            >
              {dict.nav.guide}
            </Link>
            <Link
              href={`/${locale}/health-tips`}
              className="font-semibold text-white hover:text-primary-200 hover:underline"
            >
              {dict.nav.advice}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="font-semibold text-white hover:text-primary-200 hover:underline"
            >
              {dict.nav.contact}
            </Link>
            <Link
              href={`/${dict.footer.switchTo}`}
              className="font-semibold text-white hover:text-primary-200 hover:underline"
            >
              {dict.footer.switchLabel}
            </Link>
            <a
              href={site.phones[0].href}
              className="text-primary-100 hover:text-white hover:underline"
            >
              {dict.appointment.callNow}: {site.phones[0].display}
            </a>
            <span className="text-primary-100/80">
              {site.phones.map((phone) => phone.display).join(" · ")} ·{" "}
              {dict.appointment.shortcodeLabel}: {site.shortcode}
            </span>
          </div>
        </div>
        <p className="mt-10 border-t border-primary-700/50 pt-6 text-xs leading-6 text-primary-200/70">
          {dict.footer.disclaimer}
        </p>
        <div className="mt-2 flex flex-col gap-1 text-xs text-primary-300/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {dict.brand} — {dict.footer.rights}
          </p>
          <p>
            {dict.footer.creditLabel}{" "}
            <a
              href="https://www.believerssoftware.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-200/80 transition-colors hover:text-white"
            >
              Believers Software
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
