"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/content/personal";
import { Slate } from "@/components/ui/Frame";

const frameNo = (i: number) => `${String(Math.floor(i / 2) + 1).padStart(2, "0")}${i % 2 ? "A" : ""}`;

/** Contact-sheet grid (CSS columns) + native <dialog> lightbox with ← → Esc. */
export function Gallery({ photos }: { photos: Photo[] }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (dir: number) => setOpen((o) => (o === null ? o : (o + dir + photos.length) % photos.length));

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 md:gap-4">
        {photos.map((p, i) => (
          <li
            data-reveal=""
            key={i}
            className="mb-3 break-inside-avoid md:mb-4"
            style={{ "--d": `${(i % 3) * 50}ms` } as React.CSSProperties}
          >
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setOpen(i);
              }}
              className="group block w-full text-left"
              aria-label={`Open frame ${frameNo(i)}${p.alt ? `: ${p.alt}` : ""}`}
            >
              {p.src ? (
                <span className="relative block overflow-hidden border border-line" style={{ aspectRatio: p.ratio }}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </span>
              ) : (
                <Slate
                  number={frameNo(i)}
                  title="Photo"
                  hint="content/personal.ts → photos"
                  ratio={p.ratio}
                  className="transition-transform duration-300 group-hover:-translate-y-1"
                />
              )}
              <span className="t-meta mt-1.5 flex justify-between text-xs text-ink-2">
                <span>{frameNo(i)}</span>
                <span>{p.caption ?? ""}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dlg}
        onClose={() => {
          setOpen(null);
          opener.current?.focus();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === dlg.current) setOpen(null);
        }}
        aria-label="Photo viewer"
        className="m-auto w-[min(92vw,1100px)] max-w-none bg-paper p-0 text-ink backdrop:bg-black/80"
      >
        {open !== null && (
          <div className="p-3 md:p-4">
            <div className="t-meta mb-3 flex items-center justify-between text-xs text-ink-2">
              <span>
                Frame {frameNo(open)} · {open + 1}/{photos.length}
              </span>
              <span className="flex gap-1">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="grid size-9 place-items-center border border-line">
                  <ChevronLeft aria-hidden className="size-4" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className="grid size-9 place-items-center border border-line">
                  <ChevronRight aria-hidden className="size-4" />
                </button>
                <button type="button" onClick={() => setOpen(null)} aria-label="Close viewer" className="grid size-9 place-items-center border border-line">
                  <X aria-hidden className="size-4" />
                </button>
              </span>
            </div>
            {photos[open].src ? (
              <div className="relative max-h-[78vh]" style={{ aspectRatio: photos[open].ratio }}>
                <Image src={photos[open].src!} alt={photos[open].alt} fill sizes="92vw" className="object-contain" />
              </div>
            ) : (
              <Slate number={frameNo(open)} title="Photo placeholder" hint="Add src + alt text in content/personal.ts" ratio="16/9" />
            )}
            {photos[open].caption && <p className="mt-3 text-[15px] text-ink-2">{photos[open].caption}</p>}
          </div>
        )}
      </dialog>
    </>
  );
}
