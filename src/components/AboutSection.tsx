import Image from "next/image";
import { identity } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-rule bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <div className="rounded-xs border border-rule-strong bg-ivory p-3">
            <div className="relative aspect-[4/4.3] overflow-hidden border border-rule bg-linen">
              <Image
                src="/images/aditya-portrait.jpg"
                alt="Aditya Kurella, AI Automation Developer"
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
              I enjoy connecting disparate operational tools, including webhooks,
              messaging APIs, spreadsheets, LLMs, and PostgreSQL, into cohesive
              systems that solve real operational bottlenecks. Every workflow is
              structured around explicit state transitions, idempotency checks,
              test assertions, and human-in-the-loop checkpoints.
            </p>
          </div>

          <dl className="mt-8 divide-y divide-rule border-y border-rule">
            <div className="grid gap-1 py-3.5 sm:grid-cols-[180px_1fr] sm:items-center">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                Education
              </dt>
              <dd className="text-sm font-medium text-ink">
                {identity.education}, {identity.college}
              </dd>
            </div>
            <div className="grid gap-1 py-3.5 sm:grid-cols-[180px_1fr] sm:items-center">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                Core Stack
              </dt>
              <dd className="text-sm font-medium text-ink">
                n8n, PostgreSQL, JavaScript, Python, Docker, REST APIs, Gemini &amp; Groq
              </dd>
            </div>
            <div className="grid gap-1 py-3.5 sm:grid-cols-[180px_1fr] sm:items-center">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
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
