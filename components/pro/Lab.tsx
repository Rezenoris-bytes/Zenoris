import { chapter } from "@/content/visibility";
import { lab } from "@/content/professional";
import { Section } from "@/components/ui/Section";
import { FadeInItem } from "@/components/ui/Reveal";
import { Placeholder, showPlaceholders } from "@/components/ui/Placeholder";

export function Lab() {
  const items = lab.filter((l) => l.note || showPlaceholders);
  if (items.length === 0) return null;
  return (
    <Section
      id="lab"
      index={chapter("pro", "lab")}
      label="Lab"
      title={["Rough cuts", <>& <span className="serif-accent text-brand">experiments</span>.</>]}
      intro="Things I'm working with outside client delivery. Short notes, not polished case studies."
    >
      <ol className="grid gap-px border border-line bg-line sm:grid-cols-2">
        {items.map((l, i) => (
          <FadeInItem key={l.title} delay={i * 0.05} className="flex min-h-[200px] flex-col bg-paper p-6">
            <span className="t-meta flex justify-between text-xs text-ink-2">
              <span>R{String(i + 1).padStart(2, "0")}</span>
              <span>{l.tag}</span>
            </span>
            <span className="t-h3 mt-auto pt-10">{l.title}</span>
            {l.note ? (
              <p className="mt-2 text-[15px] text-ink-2">{l.note}</p>
            ) : (
              <Placeholder className="mt-3 self-start">write-up</Placeholder>
            )}
          </FadeInItem>
        ))}
      </ol>
    </Section>
  );
}
