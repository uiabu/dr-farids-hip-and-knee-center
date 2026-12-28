"use client";

import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { schedule, site } from "@/lib/site";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const configured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

type EmailStatus =
  | "idle"
  | "sending"
  | "success"
  | "error"
  | "not-configured";

type ModalSummary = {
  name: string;
  phone: string;
  submittedAt: string;
  patientType: string;
  problem: string;
  whatsappHref: string;
};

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
  const prefersReducedMotion = useReducedMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const timeInputRef = useRef<HTMLInputElement>(null);
  const dayInputRef = useRef<HTMLInputElement>(null);

  const [problem, setProblem] = useState("");
  const [patientType, setPatientType] = useState<string>(f.newPatient);
  const [modalSummary, setModalSummary] = useState<ModalSummary | null>(null);
  const [emailStatus, setEmailStatus] = useState<EmailStatus>("idle");

  useEffect(() => {
    if (!modalSummary) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && emailStatus !== "sending") {
        setModalSummary(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalSummary, emailStatus]);

  function buildSummary(
    formEl: HTMLFormElement,
    timestamp: ReturnType<typeof getDhakaTimestamp>,
  ): ModalSummary {
    const data = new FormData(formEl);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const ageVal = String(data.get("age") ?? "").trim();
    const probVal = String(data.get("problem") ?? "").trim();
    const msgVal = String(data.get("message") ?? "").trim();

    const lines = [
      `Serial Request — ${site.chamber}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Submitted: ${timestamp.combined}`,
      `Patient Type: ${patientType}`,
    ];
    if (probVal) lines.push(`Problem: ${probVal}`);
    if (ageVal) lines.push(`Age: ${ageVal}`);
    if (msgVal) lines.push(`Note: ${msgVal}`);

    return {
      name,
      phone,
      submittedAt: timestamp.combined,
      patientType,
      problem: probVal,
      whatsappHref: `${site.socials.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`,
    };
  }

  function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current) return;

    const timestamp = getDhakaTimestamp();
    if (dateInputRef.current) dateInputRef.current.value = timestamp.date;
    if (timeInputRef.current) timeInputRef.current.value = timestamp.time;
    if (dayInputRef.current) dayInputRef.current.value = timestamp.combined;

    setEmailStatus("idle");
    setModalSummary(buildSummary(formRef.current, timestamp));
  }

  async function handleSendEmail() {
    if (!formRef.current) return;

    if (!configured) {
      setEmailStatus("not-configured");
      return;
    }

    setEmailStatus("sending");
    try {
      await emailjs.sendForm(SERVICE_ID!, TEMPLATE_ID!, formRef.current, {
        publicKey: PUBLIC_KEY!,
      });
      setEmailStatus("success");
      setProblem("");
      setPatientType(f.newPatient);
      formRef.current?.reset();
    } catch {
      setEmailStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-primary-100 bg-primary-50/60 px-4 py-3 text-[15px] text-primary transition-colors placeholder:text-zinc-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100";
  const labelClass = "block text-sm font-semibold text-primary-700";

  return (
    <>
      <form ref={formRef} onSubmit={handleFormSubmit}>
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
          className="btn-glow mt-6 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary font-semibold text-primary-foreground transition-all hover:bg-primary-700"
        >
          <CalendarIcon />
          {f.submit}
        </button>
      </form>

      {/* Send Method Selection Modal (Email or WhatsApp) */}
      <AnimatePresence>
        {modalSummary && (
          <motion.div
            key="serial-send-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="serial-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            onClick={() => {
              if (emailStatus !== "sending") setModalSummary(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-primary-950/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-primary-100 bg-white p-6 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setModalSummary(null)}
                disabled={emailStatus === "sending"}
                aria-label={f.modalClose}
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-primary-100 bg-primary-50/70 text-primary-600 transition-colors hover:border-primary hover:bg-primary hover:text-white disabled:opacity-50"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>

              <p className="text-xs font-bold tracking-wider uppercase text-primary-400">
                {f.eyebrow}
              </p>
              <h4
                id="serial-modal-title"
                className="mt-1.5 pr-8 text-xl font-extrabold text-primary-600"
              >
                {f.modalTitle}
              </h4>
              <p className="mt-1.5 text-sm leading-6 text-zinc-600">
                {f.modalSub}
              </p>

              {/* Submitted Summary */}
              <div className="mt-4 rounded-2xl border border-primary-100 bg-primary-50/50 p-3.5 text-xs leading-5 text-primary-700">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-semibold text-primary-600">
                  <span>{modalSummary.name}</span>
                  <span>{modalSummary.phone}</span>
                </div>
                <p className="mt-1 text-zinc-500">
                  {modalSummary.patientType}
                  {modalSummary.problem ? ` · ${modalSummary.problem}` : ""} ·{" "}
                  {modalSummary.submittedAt}
                </p>
              </div>

              {/* Choice Buttons: Email vs WhatsApp */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleSendEmail}
                  disabled={emailStatus === "sending" || emailStatus === "success"}
                  className="group flex cursor-pointer flex-col items-start rounded-2xl border border-primary-200 bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-primary-50/60 disabled:cursor-not-allowed disabled:opacity-65"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.9}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <span className="mt-3 text-sm font-bold text-primary-600">
                    {emailStatus === "sending" ? f.sending : f.sendEmailTitle}
                  </span>
                  <span className="mt-1 text-xs leading-4 text-zinc-500">
                    {f.sendEmailSub}
                  </span>
                </button>

                <a
                  href={modalSummary.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-start rounded-2xl border border-[#25D366]/35 bg-[#25D366]/8 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#25D366]/14"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-xs">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.16L2.5 22l4.98-1.05A9.95 9.95 0 1 0 12.04 2Zm5.8 14.04c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.83-.12-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.8-4.2-4.95-4.4-.14-.2-1.18-1.57-1.18-3 0-1.42.74-2.12 1-2.41.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.18.29.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.12.66-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.07.12.07.7-.17 1.38Z" />
                    </svg>
                  </span>
                  <span className="mt-3 text-sm font-bold text-primary-600">
                    {f.sendWhatsappTitle}
                  </span>
                  <span className="mt-1 text-xs leading-4 text-zinc-500">
                    {f.sendWhatsappSub}
                  </span>
                </a>
              </div>

              {/* Email Action Feedback */}
              {emailStatus === "success" && (
                <p className="mt-4 rounded-2xl bg-green-50 px-4 py-3 text-xs font-semibold leading-5 text-green-700">
                  {f.success}
                </p>
              )}
              {emailStatus === "error" && (
                <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-xs font-semibold leading-5 text-red-700">
                  {f.error}
                </p>
              )}
              {emailStatus === "not-configured" && (
                <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-xs font-semibold leading-5 text-amber-900">
                  {f.emailNotConfigured}
                </p>
              )}

              {/* Direct Call Strip */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-primary-100 pt-4 text-xs">
                <span className="font-medium text-zinc-500">
                  {f.orCallDirectly}
                </span>
                <a
                  href={site.phones[0].href}
                  className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {site.phones[0].display}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
