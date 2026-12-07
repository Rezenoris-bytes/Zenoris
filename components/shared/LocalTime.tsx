"use client";

import { useEffect, useState } from "react";

/** Live local time in Salem (IST). Renders a neutral placeholder on the server to avoid a hydration mismatch. */
export function LocalTime({ timeZone = "Asia/Kolkata" }: { timeZone?: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return <time className="tabular-nums">{now ?? "--:--"}</time>;
}
