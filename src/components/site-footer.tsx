import Link from "next/link";
import Image from "next/image";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";
import LanguageSwitch from "./language-switch";

export default function SiteFooter({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: string;
}) {
  return (
    <footer className="bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 pb-24 text-white md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <span className="inline-block rounded-xl bg-white p-3">
              <Image
                src="/images/logo.png"
                alt={dict.hero.name}
                width={2604}
                height={1000}
                className="h-10 w-auto sm:h-11"
              />
            </span>
            <p className="mt-3 text-sm leading-6 text-white/80">
              {site.chamber} — {site.address}
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-primary-900"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href={site.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-primary-900"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={site.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-primary-900"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-primary-900"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-sm md:items-end">
            <Link
              href={`/${locale}/guide`}
              className="inline-flex font-semibold text-white transition-all duration-300 hover:translate-x-0.5 hover:text-primary-200 hover:underline"
            >
              {dict.nav.guide}
            </Link>
            <Link
              href={`/${locale}/health-tips`}
              className="inline-flex font-semibold text-white transition-all duration-300 hover:translate-x-0.5 hover:text-primary-200 hover:underline"
            >
              {dict.nav.advice}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex font-semibold text-white transition-all duration-300 hover:translate-x-0.5 hover:text-primary-200 hover:underline"
            >
              {dict.nav.contact}
            </Link>
            <LanguageSwitch
              toLocale={dict.footer.switchTo}
              label={dict.footer.switchLabel}
              variant="link"
              className="inline-flex font-semibold text-white transition-all duration-300 hover:translate-x-0.5 hover:text-primary-200 hover:underline"
            />
            <a
              href={site.phones[0].href}
              className="inline-flex text-white transition-all duration-300 hover:translate-x-0.5 hover:text-primary-200 hover:underline"
            >
              {dict.appointment.callNow}: {site.phones[0].display}
            </a>
            <span className="text-white/80">
              {site.phones.map((phone) => phone.display).join(" · ")}
            </span>
          </div>
        </div>
        <p className="mt-10 border-t border-primary-700/50 pt-6 text-xs leading-6 text-white/75">
          {dict.footer.disclaimer}
        </p>
        <div className="mt-2 flex flex-col gap-1 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {dict.brand} — {dict.footer.rights}
          </p>
          <p>
            {dict.footer.creditLabel}{" "}
            <a
              href="https://www.believerssoftware.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white transition-colors hover:text-primary-200"
            >
              Believers Software
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
