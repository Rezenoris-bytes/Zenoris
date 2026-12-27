"use client";

import { useState, useSyncExternalStore } from "react";
import { CalendarPlus, ChevronLeft, ChevronRight, Mail } from "lucide-react";
import { site } from "@/content/site";

const { calLink, minutes, days, startHour, endHour, daysAhead } = site.booking;

const DAY = 86_400_000;
const IST = 5.5 * 3_600_000; // India has no daylight saving, so a fixed offset is safe
const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Dates are plain "YYYY-MM-DD" strings in IST, so the visitor's own time zone can't shift the grid. */
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const utc = (date: string) => Date.parse(`${date}T00:00:00Z`);
const todayInIndia = () => iso(Date.now() + IST);
const noSubscribe = () => () => {};

const hours = Array.from({ length: endHour - startHour }, (_, i) => startHour + i);
const hourLabel = (h: number) => `${h % 12 || 12}:00 ${h < 12 ? "am" : "pm"}`;
export const formatDay = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(utc(date));

/** null while prerendering: "today" is only known in the visitor's browser */
export const useToday = () => useSyncExternalStore(noSubscribe, todayInIndia, () => null);

const isOpen = (ms: number, today: string) =>
  ms > utc(today) && ms <= utc(today) + daysAhead * DAY && days.includes(new Date(ms).getUTCDay());

/** The next `n` days that can be booked. */
export const nextOpenDays = (today: string, n: number) =>
  Array.from({ length: daysAhead }, (_, i) => utc(today) + (i + 1) * DAY)
    .filter((ms) => isOpen(ms, today))
    .slice(0, n)
    .map(iso);

const pill =
  "inline-flex items-center gap-2 rounded-full px-5 py-3 text-[15px] transition-colors";

/** Give it a new `key` when `initialDate` changes. */
export function BookCall({ initialDate = null }: { initialDate?: string | null }) {
  if (calLink) {
    return (
      <iframe
        src={`https://cal.com/${calLink}?embed=true`}
        title="Book a call"
        loading="lazy"
        className="h-[640px] w-full rounded-[6px] border border-line-strong bg-paper"
      />
    );
  }
  return <Picker initialDate={initialDate} />;
}

const monthsBetween = (a: string, b: string) => {
  const [x, y] = [new Date(utc(a)), new Date(utc(b))];
  return (y.getUTCFullYear() - x.getUTCFullYear()) * 12 + y.getUTCMonth() - x.getUTCMonth();
};

function Picker({ initialDate }: { initialDate: string | null }) {
  const today = useToday();
  const [offset, setOffset] = useState(() => (initialDate ? monthsBetween(todayInIndia(), initialDate) : 0));
  const [date, setDate] = useState(initialDate);
  const [hour, setHour] = useState<number | null>(null);

  if (!today) return <div className="min-h-[420px]" aria-hidden />;

  const last = utc(today) + daysAhead * DAY;
  const base = new Date(utc(today));
  const month = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + offset, 1));
  const monthStart = month.getTime();
  const nextMonth = Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 1);
  const count = (nextMonth - monthStart) / DAY;
  const lead = (month.getUTCDay() + 6) % 7;

  const start = date && hour !== null ? utc(date) + hour * 3_600_000 - IST : null;

  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-[17px] font-medium" aria-live="polite">
            {formatDay(iso(monthStart), { month: "long", year: "numeric" })}
          </p>
          <div className="flex gap-1">
            <button
              type="button"
              aria-label="Previous month"
              disabled={offset === 0}
              onClick={() => setOffset(offset - 1)}
              className="grid size-10 place-items-center rounded-full border border-line-strong enabled:hover:border-ink disabled:opacity-30"
            >
              <ChevronLeft aria-hidden className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next month"
              disabled={nextMonth > last}
              onClick={() => setOffset(offset + 1)}
              className="grid size-10 place-items-center rounded-full border border-line-strong enabled:hover:border-ink disabled:opacity-30"
            >
              <ChevronRight aria-hidden className="size-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1 text-center">
          {WEEK.map((d) => (
            <span key={d} aria-hidden className="py-1 text-[12px] text-ink-2">
              {d}
            </span>
          ))}
          {Array.from({ length: count }, (_, i) => {
            const ms = monthStart + i * DAY;
            const d = iso(ms);
            const open = isOpen(ms, today);
            const on = d === date;
            return (
              <button
                key={d}
                type="button"
                disabled={!open}
                aria-pressed={on}
                aria-label={formatDay(d, { weekday: "long", day: "numeric", month: "long" })}
                onClick={() => {
                  setDate(d);
                  setHour(null);
                }}
                style={i === 0 ? { gridColumnStart: lead + 1 } : undefined}
                className={`grid h-11 place-items-center rounded-[6px] text-[15px] tabular-nums transition-colors ${
                  on ? "bg-tally font-medium text-[#111]" : open ? "bg-ink/10 hover:bg-ink/20" : "text-ink-2/50"
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col">
        <p className="text-[17px] font-medium">
          {date ? formatDay(date, { weekday: "long", day: "numeric", month: "long" }) : "Pick a day to see times"}
        </p>
        <p className="mt-1 text-[14px] text-ink-2">{minutes} minutes · times in India (IST)</p>

        {date && (
          <div className="mt-5 grid grid-cols-3 gap-2">
            {hours.map((h) => (
              <button
                key={h}
                type="button"
                aria-pressed={h === hour}
                onClick={() => setHour(h)}
                className={`h-11 rounded-[6px] border text-[14px] tabular-nums transition-colors ${
                  h === hour ? "border-tally bg-tally font-medium text-[#111]" : "border-line-strong hover:border-ink"
                }`}
              >
                {hourLabel(h)}
              </button>
            ))}
          </div>
        )}

        {start !== null && date && hour !== null && <Confirm start={start} label={`${formatDay(date, { weekday: "long", day: "numeric", month: "long" })}, ${hourLabel(hour)} IST`} />}
      </div>
    </div>
  );
}

function Confirm({ start, label }: { start: number; label: string }) {
  const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const calendar = `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: `Call with ${site.name}`,
    dates: `${stamp(start)}/${stamp(start + minutes * 60_000)}`,
    details: "What I'd like to talk about: ",
    add: site.email,
  })}`;
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(`Call request: ${label}`)}&body=${encodeURIComponent(
    `Hi ${site.name},\n\nCould we have a ${minutes}-minute call on ${label}?\n\nWhat I'd like to talk about: `,
  )}`;
  const local = new Intl.DateTimeFormat(undefined, { weekday: "short", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(start);
  const elsewhere = new Date(start).getTimezoneOffset() !== -330;

  return (
    <div className="mt-6 border-t border-line-strong pt-6">
      {elsewhere && <p className="mb-3 text-[15px]">That&apos;s {local} for you.</p>}
      <div className="flex flex-wrap gap-2">
        <a href={calendar} target="_blank" rel="noreferrer" className={`${pill} bg-tally font-medium text-[#111] hover:bg-tally/85`}>
          <CalendarPlus aria-hidden className="size-4" /> Invite me on Google Calendar
        </a>
        <a href={mail} className={`${pill} border border-line-strong hover:border-ink hover:bg-ink/10`}>
          <Mail aria-hidden className="size-4" /> Ask by email
        </a>
      </div>
      <p className="mt-3 text-[14px] text-ink-2">Save the invite, or send the email, to request this time. I&apos;ll reply to confirm.</p>
    </div>
  );
}
