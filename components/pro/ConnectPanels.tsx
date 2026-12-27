"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { site } from "@/content/site";
import { BookCall, formatDay, nextOpenDays, useToday } from "@/components/shared/BookCall";
import { CopyEmail } from "@/components/shared/CopyEmail";

const QUICK_DAYS = 5;
const onOrange = "focus-visible:outline-[#111]";

/** Orange block: the next free days, one tap from the calendar. Dark block: email. */
export function ConnectPanels() {
  const today = useToday();
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const quick = today ? nextOpenDays(today, QUICK_DAYS) : Array<null>(QUICK_DAYS).fill(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "nearest" });
  }, [open, day]);

  const show = (date: string | null) => {
    setDay(date);
    setOpen(true);
  };

  return (
    <>
      <div className="mt-12 grid gap-4 md:mt-16 md:gap-5 lg:grid-cols-12">
        <div className="flex flex-col rounded-[14px] bg-tally p-6 text-[#111] md:p-9 lg:col-span-7">
          <h3 className="t-h1">Schedule a call</h3>
          <p className="mt-3 text-[17px]">{site.booking.minutes} minutes. Pick a day to see the times.</p>

          <div className="mt-10 lg:mt-auto lg:pt-16">
            {!site.booking.calLink && (
              <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {quick.map((d, i) => (
                  <li key={d ?? i} className={i > 2 ? "hidden sm:block" : undefined}>
                    <button
                      type="button"
                      disabled={!d}
                      aria-label={d ? `See times on ${formatDay(d, { weekday: "long", day: "numeric", month: "long" })}` : "Loading"}
                      aria-pressed={open && d !== null && d === day}
                      onClick={() => show(d)}
                      className={`flex h-[104px] w-full flex-col justify-between rounded-[8px] p-3 text-left transition-colors ${onOrange} ${
                        open && d && d === day ? "bg-[#111] text-white" : "bg-[#111]/10 hover:bg-[#111] hover:text-white"
                      }`}
                    >
                      <span className="text-[14px]">{d && formatDay(d, { weekday: "short" })}</span>
                      <span>
                        <span className="block font-[family-name:var(--font-display)] text-[2rem] leading-none tracking-[-0.04em] tabular-nums">
                          {d && formatDay(d, { day: "numeric" })}
                        </span>
                        <span className="mt-1 block text-[13px]">{d && formatDay(d, { month: "short" })}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button
              ref={trigger}
              type="button"
              aria-expanded={open}
              aria-controls="book-a-call"
              onClick={() => (open ? setOpen(false) : show(null))}
              className={`mt-4 inline-flex min-h-11 items-center rounded-full border border-[#111] px-5 text-[15px] font-medium transition-colors hover:bg-[#111] hover:text-white ${onOrange}`}
            >
              {open ? "Close calendar" : "See all dates"}
            </button>
          </div>
        </div>

        {/* stays dark in both themes, so its colours are fixed */}
        <div className="flex flex-col rounded-[14px] border border-white/10 bg-[#17191f] p-6 text-white md:p-9 lg:col-span-5">
          <h3 className="t-h1">Send a message</h3>
          <p className="mt-3 max-w-[34ch] text-[17px] text-white/70">Tell me what you&apos;re building and where it&apos;s stuck.</p>
          <div className="mt-10 lg:mt-auto lg:pt-16">
            <p className="break-all text-[17px]">{site.email}</p>
            <div className="mt-4 flex flex-wrap gap-2 [--ink:#17191f] [--paper:#fff]">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] font-medium text-[#111] transition-colors hover:bg-tally focus-visible:outline-white"
              >
                Write an email
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:rotate-45" />
              </a>
              <CopyEmail email={site.email} onDark />
            </div>
          </div>
        </div>
      </div>

      <div
        id="book-a-call"
        ref={panel}
        tabIndex={-1}
        hidden={!open}
        role="region"
        aria-labelledby="book-title"
        className="mt-4 scroll-mb-16 scroll-mt-20 rounded-[14px] border border-line-strong bg-surface p-5 outline-none md:mt-5 md:p-9"
      >
        <div className="mb-8 flex items-center justify-between gap-4">
          <h3 id="book-title" className="t-h2">
            Pick a time
          </h3>
          <button
            type="button"
            aria-label="Close calendar"
            onClick={() => {
              setOpen(false);
              trigger.current?.focus();
            }}
            className="grid size-11 place-items-center rounded-full border border-line-strong hover:border-ink"
          >
            <X aria-hidden className="size-[18px]" strokeWidth={1.6} />
          </button>
        </div>
        {open && <BookCall key={day ?? "all"} initialDate={day} />}
      </div>
    </>
  );
}
