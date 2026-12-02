"use client";

import { motion } from "framer-motion";
import { Bot, Database, FileInput, Send, Workflow } from "lucide-react";
import type { PipelineNode } from "@/content/projects";

const icon = { input: FileInput, process: Workflow, store: Database, model: Bot, output: Send } as const;
const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * A project's architecture drawn as stages. Vertical in the monitor, horizontal on case-study pages.
 * Connectors draw in sequence — the "edit" being assembled.
 */
export function PipelineDiagram({ nodes, orientation = "vertical" }: { nodes: PipelineNode[]; orientation?: "vertical" | "horizontal" }) {
  const vertical = orientation === "vertical";
  return (
    <ol
      aria-label="Pipeline stages"
      className={vertical ? "flex flex-col" : "flex flex-col gap-0 md:flex-row md:flex-wrap md:items-center md:gap-y-4"}
    >
      {nodes.map((n, i) => {
        const Icon = icon[n.kind];
        return (
          <li key={n.label} className={vertical ? "flex flex-col" : "flex flex-col md:flex-row md:items-center"}>
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: EASE }}
              className="flex items-center gap-3 border border-line bg-paper px-3 py-2"
            >
              <Icon aria-hidden className="size-4 shrink-0 text-brand" strokeWidth={1.6} />
              <span className="text-[14px] font-medium leading-tight">{n.label}</span>
              <span className="t-meta ml-auto pl-3 text-xs text-ink-2">{n.kind}</span>
            </motion.div>
            {i < nodes.length - 1 && (
              <motion.span
                aria-hidden
                className={
                  vertical
                    ? "ml-[19px] block h-4 w-px origin-top bg-tally"
                    : "ml-[19px] block h-4 w-px origin-top bg-tally md:ml-0 md:h-px md:w-8 md:origin-left"
                }
                initial={{ scaleY: 0, scaleX: vertical ? 1 : 0 }}
                animate={{ scaleY: 1, scaleX: 1 }}
                transition={{ duration: 0.3, delay: 0.1 + i * 0.08, ease: EASE }}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
