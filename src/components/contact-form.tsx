"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { schedule, site } from "@/lib/site";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const configured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

type Status =
  | "idle"
  | "sending"
  | "success"
  | "error"
  | "not-configured";

function getDhakaTimestamp() {
  const now = new Date();
  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: schedule.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: schedule.timezone,
    weekday: "short",
  }).format(now);
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: schedule.timezone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(now);
  return {
    date,
    time,
    combined: `${date} (${weekday}) · ${time}`,
  };
}

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect x="3" y="4.5" width="14" height="12.5" rx="2" />
      <path d="M3 8.5h14M7 2.5v4M13 2.5v4" />
    </svg>
  );
}

export default function ContactForm({ dict }: { dict: Dictionary }) {
  const f = dict.contactForm;
  const formRef = useRef<HTMLFormElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const timeInputRef = useRef<HTMLInputElement>(null);
  const dayInputRef = useRef<HTMLInputElement>(null);

  const [problem, setProblem] = useState("");
  const [patientType, setPatientType] = useState<string>(f.newPatient);
  const [status, setStatus] = useState<Status>("idle");
  const [whatsappHref, setWhatsappHref] = useState<string>(site.socials.whatsapp);

  function buildWhatsappLink(
    formEl: HTMLFormElement,
    timestamp: ReturnType<typeof getDhakaTimestamp>,
  ) {
    const data = new FormData(formEl);
    const lines = [
      `Serial Request — ${site.chamber}`,
      `Name: ${String(data.get("name") ?? "").trim()}`,
      `Phone: ${String(data.get("phone") ?? "").trim()}`,
      `Submitted: ${timestamp.combined}`,
      `Patient Type: ${patientType}`,
    ];
    const ageVal = String(data.get("age") ?? "").trim();
    const probVal = String(data.get("problem") ?? "").trim();
    const msgVal = String(data.get("message") ?? "").trim();
    if (probVal) lines.push(`Problem: ${probVal}`);
    if (ageVal) lines.push(`Age: ${ageVal}`);
    if (msgVal) lines.push(`Note: ${msgVal}`);
    return `${site.socials.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current) return;

    // Populate current Dhaka date & time automatically on submission
    const timestamp = getDhakaTimestamp();
    if (dateInputRef.current) dateInputRef.current.value = timestamp.date;
    if (timeInputRef.current) timeInputRef.current.value = timestamp.time;
    if (dayInputRef.current) dayInputRef.current.value = timestamp.combined;

    if (!configured) {
      setWhatsappHref(buildWhatsappLink(formRef.current, timestamp));
      setStatus("not-configured");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(SERVICE_ID!, TEMPLATE_ID!, formRef.current, {
        publicKey: PUBLIC_KEY!,
      });
      setStatus("success");
      setProblem("");
      setPatientType(f.newPatient);
      formRef.current?.reset();
    } catch {
      setWhatsappHref(buildWhatsappLink(formRef.current, timestamp));
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-primary-100 bg-primary-50/60 px-4 py-3 text-[15px] text-primary transition-colors placeholder:text-zinc-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100";
  const labelClass = "block text-sm font-semibold text-primary-700";

  return (
    <form ref={formRef} onSubmit={submit}>
      <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
        {f.eyebrow}
      </p>
      <h3 className="mt-2 text-xl font-bold text-primary">{f.title}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-600">{f.sub}</p>

      {/* Automatically filled with current Asia/Dhaka date & time on submit */}
      <input ref={dateInputRef} type="hidden" name="preferredDate" defaultValue="" />
      <input ref={timeInputRef} type="hidden" name="preferredTime" defaultValue="" />
      <input ref={dayInputRef} type="hidden" name="day" defaultValue="" />
      <input type="hidden" name="patientType" value={patientType} />

      <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>
            {f.nameLabel} <span className="text-red-500">*</span>
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            className={`mt-2 ${inputClass}`}
          />
        </label>

        <label className="block">
          <span className={labelClass}>
            {f.phoneLabel} <span className="text-red-500">*</span>
          </span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            required
            placeholder={f.phonePlaceholder}
            className={`mt-2 ${inputClass}`}
          />
        </label>

        <label className="block">
          <span className={labelClass}>{f.problemLabel}</span>
          <div className="relative mt-2">
            <select
              name="problem"
              value={problem}
              onChange={(event) => setProblem(event.target.value)}
              className={`${inputClass} cursor-pointer appearance-none pr-10`}
            >
              <option value="">{f.problemPlaceholder}</option>
              {f.problems.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-primary-500"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </label>

        <label className="block">
          <span className={labelClass}>{f.ageLabel}</span>
          <input
            type="number"
            name="age"
            min={0}
            max={120}
            inputMode="numeric"
            className={`mt-2 ${inputClass}`}
          />
        </label>
      </div>

      {/* Chamber Opening Days & Times */}
      <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-primary-100 bg-primary-50/50 px-4 py-2.5 text-xs font-medium text-primary-700">
        <span className="font-bold text-primary">
          {dict.contact.hoursTitle}:
        </span>
        <span>{dict.hero.hoursLine}</span>
        <span className="text-zinc-400">·</span>
        <span className="text-zinc-500">{dict.appointment.closedDays}</span>
      </p>

      <div className="mt-5">
        <p className={labelClass}>{f.patientTypeLabel}</p>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {[f.newPatient, f.followUp].map((option) => {
            const selected = patientType === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setPatientType(option)}
                className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                  selected
                    ? "border-primary bg-primary-50 text-primary"
                    : "border-primary-100 bg-white text-zinc-600 hover:border-primary-300"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <label className="block">
          <span className={labelClass}>{f.messageLabel}</span>
          <textarea
            name="message"
            rows={4}
            placeholder={f.messagePlaceholder}
            className={`mt-2 resize-none ${inputClass}`}
          />
        </label>
      </div>

      <div className="mt-5">
        <label className="block">
          <span className={labelClass}>{f.attachmentLabel}</span>
          <input
            type="file"
            name="attachment"
            accept="image/*,.pdf"
            className="mt-2 block w-full cursor-pointer rounded-xl border border-primary-100 bg-primary-50/60 px-4 py-3 text-sm text-zinc-600 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-primary-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary hover:file:bg-primary-100"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-glow mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-semibold text-primary-foreground transition-all hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <CalendarIcon />
        {status === "sending" ? f.sending : f.submit}
      </button>

      {status === "success" && (
        <p className="mt-4 rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
          {f.success}
        </p>
      )}
      {(status === "error" || status === "not-configured") && (
        <div className="mt-4 rounded-2xl border border-primary-100 bg-primary-50/70 p-4 text-sm text-primary-900">
          <p className="font-semibold">
            {status === "error" ? f.error : f.notConfigured}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90"
            >
              {f.whatsappCta}
            </a>
            <a
              href={site.phones[0].href}
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-4 py-2 text-xs font-bold text-primary transition-colors hover:border-primary"
            >
              {f.callCta} · {site.phones[0].display}
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
