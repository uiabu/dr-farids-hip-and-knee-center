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

export default function ContactForm({ dict }: { dict: Dictionary }) {
  const f = dict.contactForm;
  const formRef = useRef<HTMLFormElement>(null);
  const [subject, setSubject] = useState(f.subjects[0]);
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
      setSubject(f.subjects[0]);
      formRef.current?.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full border-0 border-b-2 border-primary-200 bg-transparent px-0 py-2 text-zinc-900 placeholder:text-zinc-400 focus:border-primary focus:outline-none";

  return (
    <form ref={formRef} onSubmit={submit}>
      <p className="text-sm font-semibold tracking-wide text-primary-600 uppercase">
        {f.eyebrow}
      </p>
      <h3 className="mt-2 text-xl font-bold text-zinc-900">{f.title}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-600">{f.sub}</p>

      <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold text-primary-800">
            {f.nameLabel}
          </span>
          <input
            type="text"
            name="name"
            required
            placeholder={f.namePlaceholder}
            className={`mt-1 ${inputClass}`}
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-primary-800">
            {f.phoneLabel}
          </span>
          <input
            type="tel"
            name="phone"
            required
            placeholder={f.phonePlaceholder}
            className={`mt-1 ${inputClass}`}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-semibold text-primary-800">
            {f.subjectLabel}
          </span>
          <select
            name="subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className={`mt-1 ${inputClass}`}
          >
            {f.subjects.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-semibold text-primary-800">
            {f.messageLabel}
          </span>
          <textarea
            name="message"
            rows={3}
            required
            placeholder={f.messagePlaceholder}
            className={`mt-1 resize-none ${inputClass}`}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-semibold text-primary-800">
            {f.attachmentLabel}
          </span>
          <input
            type="file"
            name="attachment"
            accept="image/*,.pdf"
            className="mt-2 block w-full cursor-pointer text-sm text-zinc-600 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-primary-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary hover:file:bg-primary-100"
          />
          <span className="mt-1 block text-xs text-zinc-400">
            {f.attachmentHint}
          </span>
        </label>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "sending"}
          className="flex h-12 items-center justify-center rounded-full bg-primary px-7 font-semibold text-primary-foreground shadow-lg shadow-primary-300/50 transition-all hover:-translate-y-0.5 hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {status === "sending" ? f.sending : f.submit}
        </button>
      </div>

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
