import { chapter } from "@/content/visibility";
import { toolkit } from "@/content/professional";
import { Section } from "@/components/ui/Section";
import { FadeInItem } from "@/components/ui/Reveal";

/** The stack as a track list: one lane per discipline, tools as clips on the lane. */
export function Toolkit() {
  return (
    <Section
      id="toolkit"
      index={chapter("pro", "toolkit")}
      label="Toolkit"
      title={["The tracks", <>I <span className="serif-accent text-brand">edit</span> on.</>]}
      intro="Grouped the way I reach for them on a project — not a logo wall."
    >
      <ol className="border-t border-line">
        {toolkit.map((track, i) => (
          <FadeInItem
            key={track.name}
            delay={Math.min(i, 6) * 0.04}
            className="group grid gap-3 border-b border-line py-5 md:grid-cols-12 md:items-center md:gap-6"
          >
              <div className="flex items-baseline gap-3 md:col-span-3 lg:col-span-2 lg:col-start-1">
                <span className="t-meta text-ink-2">A{i + 1}</span>
                <span className="font-medium">{track.name}</span>
              </div>
              <ul className="flex flex-wrap gap-1.5 md:col-span-9 lg:col-span-10">
                {track.items.map((t) => (
                  <li
                    key={t}
                    className="border border-line bg-surface px-2.5 py-1 text-[13.5px] text-ink-2 transition-colors duration-200 group-hover:border-line-strong group-hover:text-ink"
                  >
                    {t}
                  </li>
                ))}
              </ul>
          </FadeInItem>
        ))}
      </ol>
    </Section>
  );
}
