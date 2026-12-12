"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { heroPipelineStages, type PipelineStage } from "@/data/portfolio";

const accentStyles: Record<
  PipelineStage["accent"],
  { badge: string; border: string; dot: string; activeBg: string }
> = {
  cobalt: {
    badge: "bg-cobalt-soft text-cobalt border-cobalt/30",
    border: "border-cobalt",
    dot: "bg-cobalt",
    activeBg: "bg-cobalt-soft/80",
  },
  sage: {
    badge: "bg-sage-soft text-sage border-sage/30",
    border: "border-sage",
    dot: "bg-sage",
    activeBg: "bg-sage-soft/80",
  },
  coral: {
    badge: "bg-coral-soft text-coral border-coral/30",
    border: "border-coral",
    dot: "bg-coral",
    activeBg: "bg-coral-soft/80",
  },
};

export default function HeroPipelineDiagram() {
  const [activeId, setActiveId] = useState<string>("review");
  const prefersReducedMotion = useReducedMotion();

  const activeStage =
    heroPipelineStages.find((stage) => stage.id === activeId) ??
    heroPipelineStages[0];
  const activeStyle = accentStyles[activeStage.accent];

  return (
    <div
      className="relative overflow-hidden rounded-xs border border-rule-strong bg-paper"
      aria-label="Interactive automation architecture pipeline"
    >
      <div className="flex items-center justify-between border-b border-rule bg-linen px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 bg-cobalt" aria-hidden="true" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
            Automation Pipeline Blueprint
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
          Select stage
        </span>
      </div>

      <div className="relative p-5 sm:p-6">
        <div className="relative space-y-2.5">
          <div
            className="pointer-events-none absolute bottom-6 left-[27px] top-6 w-px bg-rule-strong"
            aria-hidden="true"
          />

          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-[24px] top-6 h-3 w-[7px] bg-cobalt/80"
              animate={{ y: [0, 224, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          {heroPipelineStages.map((stage, idx) => {
            const isActive = stage.id === activeStage.id;
            const style = accentStyles[stage.accent];

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`group relative flex w-full items-center justify-between gap-3 rounded-xs border px-3.5 py-3 text-left transition-colors ${
                  isActive
                    ? `${style.border} ${style.activeBg}`
                    : "border-rule bg-ivory hover:border-rule-strong"
                }`}
                aria-pressed={isActive}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-xs border font-mono text-[11px] font-semibold ${
                      isActive
                        ? style.badge
                        : "border-rule-strong bg-paper text-ink-muted group-hover:text-ink"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <div>
                    <span className="block text-sm font-semibold tracking-tight text-ink">
                      {stage.label}
                    </span>
                    <p className="text-xs text-ink-subtle">{stage.sublabel}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {idx < heroPipelineStages.length - 1 && (
                    <span className="hidden font-mono text-[10px] text-ink-subtle sm:inline">
                      →
                    </span>
                  )}
                  <span
                    className={`h-2 w-2 transition-opacity ${
                      isActive ? style.dot : "bg-rule-strong opacity-60"
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xs border border-rule-strong bg-ivory p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-xs border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${activeStyle.badge}`}
            >
              Stage {activeStage.step} · {activeStage.label}
            </span>
            <span className="font-mono text-[11px] text-ink-subtle">
              {activeStage.guarantee}
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
            {activeStage.mechanism}
          </p>
          <div className="mt-3 flex items-center justify-between border border-rule bg-paper px-3 py-1.5 font-mono text-[11px] text-ink">
            <span className="truncate">{activeStage.exampleArtifact}</span>
            <span className="ml-2 shrink-0 text-[10px] uppercase tracking-wider text-cobalt">
              Pattern
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
