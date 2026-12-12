"use client";

import { useState } from "react";
import Image from "next/image";
import { processSteps } from "@/data/portfolio";

export default function ProcessSection() {
  const [selectedStep, setSelectedStep] = useState<string>("01");
  const active =
    processSteps.find((s) => s.step === selectedStep) ?? processSteps[0];

  return (
    <section
      aria-labelledby="process-heading"
      className="border-b border-rule bg-linen py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-rule-strong pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt">
              03 / Engineering Approach
            </p>
            <h2
              id="process-heading"
              className="mt-3 max-w-2xl text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl"
            >
              How I take a manual process from{" "}
              <span className="font-serif font-normal italic text-cobalt">
                bottleneck
              </span>{" "}
              to reliable system.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-6 text-ink-muted sm:text-sm">
            Select any phase below to inspect the engineering focus and concrete
            deliverable produced at that stage.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {processSteps.map((item) => {
              const isSelected = item.step === active.step;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setSelectedStep(item.step)}
                  aria-pressed={isSelected}
                  className={`flex flex-col justify-between rounded-xs border p-5 text-left transition-colors ${
                    isSelected
                      ? "border-cobalt bg-paper"
                      : "border-rule-strong bg-ivory hover:border-ink/50 hover:bg-paper"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isSelected ? "text-cobalt" : "text-ink-subtle"
                      }`}
                    >
                      PHASE {item.step}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-cobalt" : "text-ink-subtle"
                      }`}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                    {item.artifact}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-xs border border-rule-strong bg-paper">
              <div className="flex items-center justify-between border-b border-rule bg-ivory px-6 py-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cobalt">
                  Phase {active.step} Specification
                </span>
                <span className="font-mono text-[11px] text-ink-subtle">
                  {active.step} / 06
                </span>
              </div>

              <div className="relative aspect-video w-full border-b border-rule bg-ivory">
                <Image
                  src="/images/automation-craft-visual.jpg"
                  alt="Architectural workflow engineering blueprint with branching state-machine nodes and retry fallback loops"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="text-2xl font-bold tracking-tight text-ink">
                  {active.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-ink-muted sm:text-[15px]">
                  {active.description}
                </p>

                <div className="mt-6 rounded-xs border border-sage/30 bg-sage-soft p-4">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-sage">
                    Deliverable Artifact
                  </span>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {active.artifact}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-rule pt-4">
                  {processSteps.map((s) => (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setSelectedStep(s.step)}
                      aria-label={`Select phase ${s.step}: ${s.title}`}
                      className={`h-1.5 flex-1 transition-colors ${
                        s.step === active.step
                          ? "bg-cobalt"
                          : "bg-rule hover:bg-rule-strong"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
