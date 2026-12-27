import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";

export default function CallBar({ dict }: { dict: Dictionary }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-primary-100 bg-white/95 p-3 backdrop-blur md:hidden">
      <a
        href={site.phones[0].href}
        className="btn-glow flex h-12 w-full items-center justify-center rounded-full bg-primary font-medium text-primary-foreground transition-colors hover:bg-primary-700"
      >
        {dict.appointment.callNow} · {site.phones[0].display}
      </a>
    </div>
  );
}
