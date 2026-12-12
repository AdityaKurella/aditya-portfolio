import Image from "next/image";
import { GraduationCap, MapPin, TerminalSquare } from "lucide-react";
import { identity } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-rule bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16">
        {/* Left Editorial Portrait */}
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-rule-strong bg-ivory p-3">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-lg border border-rule bg-linen">
              <Image
                src="/images/aditya-portrait.png"
                alt="Aditya Kurella — AI Automation Developer"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1.5 pb-1 font-mono text-[11px] text-ink-subtle">
              <span>{identity.name}</span>
              <span>{identity.location}</span>
            </div>
          </div>
        </div>

        {/* Right Grounded Narrative + Factual Ledger */}
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt">
            04 / About Me
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            Engineering student focused on{" "}
            <span className="font-serif font-normal italic text-cobalt">
              practical
            </span>{" "}
            automation systems.
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-7 text-ink-muted sm:text-base sm:leading-8">
            <p>
              I am pursuing a{" "}
              <strong className="font-semibold text-ink">
                {identity.education}
              </strong>{" "}
              at{" "}
              <strong className="font-semibold text-ink">
                {identity.college}
              </strong>{" "}
              in Andhra Pradesh, India. Outside my coursework, I focus on
              software automation, AI workflow systems, and backend data
              reliability.
            </p>
            <p>
              What excites me most is connecting separate tools—webhooks,
              messaging APIs, spreadsheets, LLMs, and PostgreSQL—into coherent
              systems that solve real operational problems. Rather than treating
              automation as fragile glue code, I design explicit state
              transitions, idempotency checks, test assertions, and clear
              human-in-the-loop checkpoints.
            </p>
          </div>

          {/* Clean Swiss Typographic Fact Table */}
          <dl className="mt-8 divide-y divide-rule border-y border-rule">
            <div className="grid gap-1 py-3.5 sm:grid-cols-[180px_1fr] sm:items-center">
              <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                <GraduationCap className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
                Education
              </dt>
              <dd className="text-sm font-medium text-ink">
                {identity.education} — {identity.college}
              </dd>
            </div>
            <div className="grid gap-1 py-3.5 sm:grid-cols-[180px_1fr] sm:items-center">
              <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                <TerminalSquare className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                Core Stack
              </dt>
              <dd className="text-sm font-medium text-ink">
                n8n, PostgreSQL, JavaScript, Python, Docker, REST APIs, Gemini &amp; Groq
              </dd>
            </div>
            <div className="grid gap-1 py-3.5 sm:grid-cols-[180px_1fr] sm:items-center">
              <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                <MapPin className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                Location
              </dt>
              <dd className="text-sm font-medium text-ink">{identity.location}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
