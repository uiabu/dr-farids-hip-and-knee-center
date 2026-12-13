"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";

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

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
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
  const [problem, setProblem] = useState("");
  const [day, setDay] = useState<string | null>(null);
  const [patientType, setPatientType] = useState<string>(f.newPatient);
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured) {
      setStatus("not-configured");
      return;
    }
    setStatus("sending");
    try {
      await emailjs.sendForm(SERVICE_ID!, TEMPLATE_ID!, formRef.current!, {
        publicKey: PUBLIC_KEY!,
      });
      setStatus("success");
      setProblem("");
      setDay(null);
      setPatientType(f.newPatient);
      formRef.current?.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-[15px] text-zinc-900 transition-colors placeholder:text-zinc-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100";
  const labelClass = "block text-sm font-semibold text-zinc-800";

  return (
    <form ref={formRef} onSubmit={submit}>
      <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
        {f.eyebrow}
      </p>
      <h3 className="mt-2 text-xl font-bold text-zinc-900">{f.title}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-600">{f.sub}</p>

      <input type="hidden" name="day" value={day ?? ""} />
      <input type="hidden" name="patientType" value={patientType} />

      <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>
            {f.nameLabel} <span className="text-red-500">*</span>
          </span>
          <input
            type="text"
            name="name"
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
            required
            placeholder={f.phonePlaceholder}
            className={`mt-2 ${inputClass}`}
          />
        </label>
        <label className="block">
          <span className={labelClass}>{f.problemLabel}</span>
          <select
            name="problem"
            value={problem}
            onChange={(event) => setProblem(event.target.value)}
            className={`mt-2 ${inputClass}`}
          >
            <option value="">{f.problemPlaceholder}</option>
            {f.problems.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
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

      <div className="mt-5">
        <p className={labelClass}>
          {f.dayLabel}{" "}
          <span className="font-normal text-zinc-500">{f.dayHint}</span>
        </p>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {f.days.map((d) => {
            const selected = day === d;
            return (
              <button
                key={d}
                type="button"
                aria-pressed={selected}
                onClick={() => setDay(selected ? null : d)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  selected
                    ? "border-primary bg-primary text-white shadow-md shadow-primary-300/50"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-primary-300 hover:text-primary"
                }`}
              >
                {selected && <CheckIcon className="h-4 w-4" />}
                {d}
              </button>
            );
          })}
        </div>
      </div>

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
                    : "border-zinc-200 bg-white text-zinc-600 hover:border-primary-300"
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
            className="mt-2 block w-full cursor-pointer rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-600 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-primary-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary hover:file:bg-primary-100"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-semibold text-primary-foreground shadow-lg shadow-primary-300/50 transition-all hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <CalendarIcon />
        {status === "sending" ? f.sending : f.submit}
      </button>

      {status === "success" && (
        <p className="mt-4 rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
          {f.success}
        </p>
      )}
      {status === "error" && (
        <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {f.error}
        </p>
      )}
      {status === "not-configured" && (
        <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
          {f.notConfigured} · {site.phones[0].display}
        </p>
      )}
    </form>
  );
}
