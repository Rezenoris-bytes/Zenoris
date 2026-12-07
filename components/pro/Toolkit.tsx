import * as icons from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import {
  Binary,
  Box,
  ChartLine,
  Database,
  KeyRound,
  Layers,
  Search,
  Share2,
  Sparkles,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import { chapter } from "@/content/visibility";
import { toolkit, type Tool } from "@/content/professional";
import { Section } from "@/components/ui/Section";
import { FadeInItem } from "@/components/ui/Reveal";

/** Concepts and tools without a brand logo get a neutral line icon. */
const fallback: Record<string, LucideIcon> = {
  RAG: Sparkles,
  "Knowledge graphs": Share2,
  Embeddings: Binary,
  "Semantic search": Search,
  "REST APIs": Webhook,
  "JWT / OAuth": KeyRound,
  MSSQL: Database,
  pgvector: Database,
  Chroma: Layers,
  Recharts: ChartLine,
};

function brandIcon(slug?: string): SimpleIcon | undefined {
  if (!slug) return undefined;
  const key = `si${slug[0].toUpperCase()}${slug.slice(1)}` as keyof typeof icons;
  return icons[key] as SimpleIcon | undefined;
}

/** Brand colours that are near-black or near-white would vanish in one of the themes — use ink instead. */
function hoverColour(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 0.12 || lum > 0.9 ? "var(--ink)" : `#${hex}`;
}

function ToolTile({ tool }: { tool: Tool }) {
  const si = brandIcon(tool.icon);
  const Fallback = fallback[tool.name] ?? Box;
  return (
    <li
      className="group/tile flex aspect-[5/4] flex-col items-center justify-center gap-3 border-b border-r border-line px-2 text-center transition-colors duration-200 hover:bg-surface"
      style={si ? ({ "--brand-c": hoverColour(si.hex) } as React.CSSProperties) : undefined}
    >
      {si ? (
        <svg
          role="img"
          aria-hidden
          viewBox="0 0 24 24"
          className="size-7 fill-ink-2 transition-[fill,transform] duration-300 group-hover/tile:-translate-y-0.5 group-hover/tile:fill-[var(--brand-c)]"
        >
          <path d={si.path} />
        </svg>
      ) : (
        <Fallback
          aria-hidden
          className="size-7 text-ink-2 transition-[color,transform] duration-300 group-hover/tile:-translate-y-0.5 group-hover/tile:text-tally"
          strokeWidth={1.5}
        />
      )}
      <span className="text-[13px] leading-tight text-ink-2 transition-colors group-hover/tile:text-ink">{tool.name}</span>
    </li>
  );
}

/** The stack as logo tiles on a hairline grid, grouped the way I reach for them. */
export function Toolkit() {
  return (
    <Section
      id="toolkit"
      index={chapter("pro", "toolkit")}
      label="Stack"
      title={["The stack", <>I <span className="text-ink-2">work with.</span></>]}
      intro="Grouped the way I reach for them on a project. Hover a tile for its colour."
    >
      <ol className="space-y-10">
        {toolkit.map((track, i) => (
          <FadeInItem key={track.name} delay={Math.min(i, 6) * 0.04} className="grid gap-4 lg:grid-cols-12 lg:gap-6">
            <div className="flex items-baseline gap-3 lg:col-span-2">
              <span className="t-meta text-ink-2">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-[family-name:var(--font-display)] text-[1.15rem] tracking-[-0.02em]">{track.name}</h3>
            </div>
            <ul className="grid grid-cols-3 border-l border-t border-line sm:grid-cols-4 md:grid-cols-6 lg:col-span-10 xl:grid-cols-8">
              {track.items.map((t) => (
                <ToolTile key={t.name} tool={t} />
              ))}
            </ul>
          </FadeInItem>
        ))}
      </ol>
      <p className="t-meta mt-6 text-[12px] text-ink-2">Logos via Simple Icons (CC0). Trademarks belong to their owners.</p>
    </Section>
  );
}
