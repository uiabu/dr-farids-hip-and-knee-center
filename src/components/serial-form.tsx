"use client";

import { useState } from "react";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { site } from "@/lib/site";

export default function SerialForm({ dict }: { dict: Dictionary }) {
  const f = dict.serialForm;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [problem, setProblem] = useState(f.problems[0]);
  const [day, setDay] = useState(f.days[f.days.length - 1]);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const summary = f.smsTemplate
    .replace("{name}", name.trim() || "—")
    .replace("{phone}", phone.trim() || "—")
    .replace("{problem}", problem)
    .replace("{day}", day);

  function openSms() {
    setSent(true);
    const number = site.phones[0].href.replace("tel:", "");
    window.location.href = `sms:${number}?body=${encodeURIComponent(summary)}`;
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const inputClass =
    "w-full border-0 border-b-2 border-primary-200 bg-transparent px-0 py-2 text-zinc-900 placeholder:text-zinc-400 focus:border-primary focus:outline-none";

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        openSms();
      }}
    >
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
            value={name}
            onChange={(event) => setName(event.target.value)}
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
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder={f.phonePlaceholder}
            className={`mt-1 ${inputClass}`}
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-primary-800">
            {f.problemLabel}
          </span>
          <select
            value={problem}
            onChange={(event) => setProblem(event.target.value)}
            className={`mt-1 ${inputClass}`}
          >
            {f.problems.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-primary-800">
            {f.dayLabel}
          </span>
          <select
            value={day}
            onChange={(event) => setDay(event.target.value)}
            className={`mt-1 ${inputClass}`}
          >
            {f.days.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="flex h-12 items-center justify-center rounded-full bg-primary px-7 font-semibold text-primary-foreground shadow-lg shadow-primary-300/50 transition-all hover:-translate-y-0.5 hover:bg-primary-700"
        >
          {f.submit}
        </button>
        <button
          type="button"
          onClick={copySummary}
          className="flex h-12 items-center justify-center rounded-full border border-primary-200 px-6 font-medium text-primary-800 transition-colors hover:border-primary hover:text-primary"
        >
          {copied ? f.copiedLabel : f.copyLabel}
        </button>
      </div>

      <p className="mt-4 text-xs leading-5 text-zinc-500">{f.smsNote}</p>
      <p className="mt-3 text-sm leading-6 font-medium text-zinc-700">
        {summary}
      </p>
      {sent && (
        <p className="mt-2 text-sm font-semibold text-green-700">
          {f.sentNote}
        </p>
      )}
    </form>
  );
}
