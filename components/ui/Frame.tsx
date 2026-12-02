/** Square-cornered media frame. With no source it renders a slate (frame number + what to add). */
export function Slate({
  number,
  title,
  hint,
  ratio = "16/9",
  className = "",
}: {
  number: string;
  title: string;
  hint: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      className={`scanline relative overflow-hidden border border-line bg-surface ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(to right, var(--line) 1px, transparent 1px)",
          backgroundSize: "25% 33.333%",
        }}
      />
      <div className="t-meta absolute inset-x-0 top-0 flex justify-between p-3 text-xs text-ink-2">
        <span>{number}</span>
        <span>Placeholder</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-3">
        <p className="text-[15px] font-medium leading-tight">{title}</p>
        <p className="t-meta mt-1 text-xs text-ink-2">{hint}</p>
      </div>
    </div>
  );
}
