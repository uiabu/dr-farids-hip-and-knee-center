"use client";

import { useSyncExternalStore } from "react";
import { schedule } from "@/lib/site";

type Status = "open" | "today" | "closed" | null;

const subscribe = () => () => {};

function computeStatus(): Status {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: schedule.timezone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";
  const day = get("weekday");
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
  return "closed";
}

const getServerStatus = () => null;

export default function OpenBadge({
  open,
  until,
  opensToday,
  closed,
}: {
  open: string;
  until: string;
  opensToday: string;
  closed: string;
}) {
  const status = useSyncExternalStore(
    subscribe,
    computeStatus,
    getServerStatus,
  );

  if (!status) return null;

  const styles =
    status === "open"
      ? "bg-green-100 text-green-800"
      : "bg-zinc-100 text-zinc-600";
  const text =
    status === "open"
      ? `${open} · ${until}`
      : status === "today"
        ? opensToday
        : closed;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${styles}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {text}
    </span>
  );
}
