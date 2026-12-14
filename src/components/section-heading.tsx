import Reveal from "./reveal";

export default function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "left",
  className = "",
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
  className?: string;
  tone?: "light" | "dark";
}) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <Reveal className={className}>
      <div className={centered ? "text-center" : undefined}>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide uppercase ${
            dark
              ? "border border-white/25 bg-white/10 text-primary-100 backdrop-blur"
              : "border border-primary-200 bg-primary-50/80 text-primary-700 backdrop-blur"
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span
              className={`animate-pulse-ring absolute inline-flex h-full w-full rounded-full ${
                dark ? "bg-white" : "bg-primary"
              }`}
            />
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                dark ? "bg-white" : "bg-primary"
              }`}
            />
          </span>
          {eyebrow}
        </span>
        <h2
          className={`mt-4 text-2xl font-bold tracking-tight text-balance sm:text-3xl md:text-4xl ${
            dark ? "text-white" : "text-zinc-900"
          }`}
        >
          {title}
        </h2>
        <span
          aria-hidden
          className={`mt-4 block h-1 w-14 rounded-full bg-gradient-to-r from-primary to-primary-300 ${
            centered ? "mx-auto" : ""
          }`}
        />
        {sub ? (
          <p
            className={`mt-4 max-w-2xl text-pretty leading-8 ${
              dark ? "text-white/75" : "text-zinc-600"
            } ${centered ? "mx-auto" : ""}`}
          >
            {sub}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
