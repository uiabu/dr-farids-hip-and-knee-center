"use client";

import { useSyncExternalStore } from "react";
import type { Dictionary } from "@/app/[locale]/dictionaries";
import { schedule } from "@/lib/site";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
type Weekday = (typeof WEEKDAYS)[number];

const subscribe = (onStoreChange: () => void) => {
  const id = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(id);
};

function computeSnapshot(): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: schedule.timezone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";
  const day = get("weekday") as Weekday;
  const hour = parseInt(get("hour"), 10) % 24;
  const minute = parseInt(get("minute"), 10);
  const now = hour * 60 + minute;

  if (schedule.openDays.includes(day)) {
    if (now >= schedule.startHour * 60 && now < schedule.endHour * 60) {
      return "open";
    }
    if (now < schedule.startHour * 60) {
      return "today";
    }
  }

  const todayIdx = WEEKDAYS.indexOf(day);
  if (todayIdx >= 0) {
    for (let offset = 1; offset <= 7; offset += 1) {
      const candidate = WEEKDAYS[(todayIdx + offset) % 7];
      if (schedule.openDays.includes(candidate)) {
        return offset === 1 ? "closed:tomorrow" : `closed:${candidate}`;
      }
    }
  }

  return "closed";
}

const getServerSnapshot = () => null;

/**
 * Live chamber schedule indicator synchronized to Asia/Dhaka time.
 */
export default function OpenBadge({
  statusCopy,
  hoursLine,
  variant = "topbar",
}: {
  statusCopy: Dictionary["status"];
  hoursLine: string;
  variant?: "topbar" | "card";
}) {
  const snapshot = useSyncExternalStore(
    subscribe,
    computeSnapshot,
    getServerSnapshot,
  );

  if (!snapshot) {
    if (variant === "card") {
      return (
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-600">
          <span className="h-2 w-2 rounded-full bg-primary-300" />
          {hoursLine}
        </span>
      );
    }

    return (
      <div
        title={hoursLine}
        className="flex items-center gap-2 text-primary-100"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5 shrink-0 text-primary-200"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span className="font-medium">{hoursLine}</span>
      </div>
    );
  }

  const [state, nextKey] = snapshot.split(":");
  const isOpen = state === "open";
  const isToday = state === "today";

  let text = hoursLine;
  if (isOpen) {
    text = `${statusCopy.open} · ${statusCopy.until}`;
  } else if (isToday) {
    text = `${statusCopy.opensToday} · ${statusCopy.todayHours}`;
  } else {
    const nextDay =
      nextKey === "tomorrow"
        ? statusCopy.tomorrow
        : nextKey && nextKey in statusCopy.days
          ? statusCopy.days[nextKey as keyof typeof statusCopy.days]
          : "";
    text = nextDay
      ? `${statusCopy.closed} · ${statusCopy.nextLabel} ${nextDay} ${statusCopy.atOpenTime}`
      : statusCopy.closed;
  }

  const dotColor = isOpen
    ? "bg-emerald-400"
    : isToday
      ? "bg-amber-400"
      : "bg-rose-400";

  if (variant === "card") {
    const cardTone = isOpen
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : isToday
        ? "border-amber-200 bg-amber-50 text-amber-800"
        : "border-primary-100 bg-primary-50/75 text-primary-700";

    const cardDot = isOpen
      ? "bg-emerald-500"
      : isToday
        ? "bg-amber-500"
        : "bg-rose-500";

    return (
      <span
        title={hoursLine}
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${cardTone}`}
      >
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          {isOpen && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
          )}
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${cardDot}`}
          />
        </span>
        <span>{text}</span>
      </span>
    );
  }

  return (
    <div title={hoursLine} className="flex items-center gap-2 text-primary-100">
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        {isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`}
        />
      </span>
      <span className="font-medium text-white">{text}</span>
    </div>
  );
}
