"use client";

import { expertiseGroups, type ExpertiseGroup } from "@/data/portfolio";

const accentColors: Record<
  ExpertiseGroup["accent"],
  { label: string; dot: string; badge: string }
> = {
  cobalt: {
    label: "text-cobalt",
    dot: "bg-cobalt",
    badge: "border-cobalt/30 bg-cobalt-soft text-cobalt",
  },
  coral: {
    label: "text-coral",
    dot: "bg-coral",
    badge: "border-coral/30 bg-coral-soft text-coral",
  },
  sage: {
    label: "text-sage",
    dot: "bg-sage",
    badge: "border-sage/30 bg-sage-soft text-sage",
  },
};

export default function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="border-b border-rule bg-ivory py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 border-b border-rule pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt">
              02 / Technical Expertise
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
              What I build across{" "}
              <span className="font-serif font-normal italic text-cobalt">
                orchestration, AI,
              </span>{" "}
              and data.
            </h2>
          </div>
          <p className="text-sm leading-6 text-ink-muted lg:col-span-5">
            Each workflow system pairs visual orchestration in n8n with
            relational state models, bounded AI judgment, and verified external
            API contracts.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {expertiseGroups.map((group) => {
            const accent = accentColors[group.accent];

            return (
              <div
                key={group.number}
                className="rounded-xs border border-rule-strong bg-paper p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4 border-b border-rule pb-5">
                  <div>
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${accent.label}`}
                    >
                      Discipline {group.number}
                    </span>
                    <h3 className="mt-1.5 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-ink-subtle">
                      {group.tagline}
                    </p>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xs border font-mono text-xs font-semibold ${accent.badge}`}
                  >
                    {group.number}
                  </span>
                </div>

                <dl className="mt-5 divide-y divide-rule">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="grid gap-1 py-3 sm:grid-cols-[175px_1fr] sm:items-baseline sm:gap-4"
                    >
                      <dt className="flex items-center gap-2 text-xs font-semibold text-ink">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 ${accent.dot}`}
                          aria-hidden="true"
                        />
                        {item.name}
                      </dt>
                      <dd className="text-xs leading-5 text-ink-muted">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
