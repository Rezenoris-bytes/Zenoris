import { sectionTimecode } from "@/components/timeline/timecode";
import { DrawLine, RevealLines } from "./Reveal";

/**
 * Every chapter of the page. Desktop: a left "track header" column holds index + timecode.
 * `data-chapter` feeds the bottom timeline ruler.
 */
export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  index: number;
  label: string;
  title: React.ReactNode[];
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const headingId = `${id}-title`;
  return (
    <section id={id} data-chapter={label} aria-labelledby={headingId} className={`section-y ${className}`}>
      <div className="container-x">
        <DrawLine />
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-6">
          <div className="t-meta flex gap-4 text-ink-2 lg:col-span-2 lg:flex-col lg:gap-1">
            <span className="text-ink">{String(index).padStart(2, "0")}</span>
            <span className="tabular-nums">{sectionTimecode(index)}</span>
            <span>{label}</span>
          </div>
          <div className="lg:col-span-10">
            <RevealLines id={headingId} lines={title} className="t-h1 max-w-[16ch]" />
            {intro && <div className="t-body-lg mt-6 max-w-[56ch] text-ink-2">{intro}</div>}
          </div>
        </div>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
