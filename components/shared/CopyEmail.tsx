"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email, onDark = false }: { email: string; onDark?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {}
      }}
      className={
        onDark
          ? "inline-flex items-center gap-2 rounded-full border border-paper/30 px-5 py-3 text-[15px] text-paper transition-colors hover:border-paper hover:bg-paper/10"
          : "btn-wipe inline-flex items-center gap-2 border border-ink px-4 py-2.5 text-[14px] font-medium"
      }
    >
      {done ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
      <span aria-live="polite">{done ? "Copied" : "Copy email"}</span>
    </button>
  );
}
