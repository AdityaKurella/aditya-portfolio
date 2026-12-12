"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  bakeryWorkflows,
  leadSuiteWorkflows,
  lmsWorkflows,
  scoringDimensions,
} from "@/data/portfolio";

export default function FeaturedProjects() {
  const [suiteTab, setSuiteTab] = useState<"topology" | "scoring">("topology");
  const [activeBakeryCode, setActiveBakeryCode] = useState<string>("C");

  const selectedBakeryWf =
    bakeryWorkflows.find((wf) => wf.code === activeBakeryCode) ??
    bakeryWorkflows[2];

  return (
    <section
      id="projects"
      className="border-b border-rule bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-rule pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt">
              01 / Featured Systems
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
              Workflows built for{" "}
              <span className="font-serif font-normal italic text-cobalt">
                state integrity
              </span>{" "}
              and safe execution.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-ink-muted">
            Each case study reflects actual repository source code, SQL schemas,
            workflow exports, and documented validation boundaries, stated
            without inflated claims.
          </p>
        </div>

        <div className="mt-16 space-y-24">
          {/* =========================================================
              PROJECT 01: AI LEAD INTELLIGENCE & ACQUISITION SUITE
             ========================================================= */}
          <article
            aria-labelledby="proj-01-title"
            className="grid gap-10 lg:grid-cols-12 lg:items-start"
          >
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-cobalt">
                  CASE STUDY 01
                </span>
                <span className="h-px flex-1 bg-rule" aria-hidden="true" />
                <span className="rounded-xs border border-cobalt/35 bg-cobalt-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt">
                  Prototype · Dry-Run Mode
                </span>
              </div>

              <h3
                id="proj-01-title"
                className="mt-4 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl"
              >
                AI Lead Intelligence &amp; Acquisition Suite
              </h3>

              <div className="mt-6 space-y-5 text-sm leading-7 text-ink-muted">
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Operational Problem
                  </h4>
                  <p className="mt-1.5">
                    B2B outbound workflows frequently lose leads on webhook
                    retries, duplicate contacts, or send unvetted AI drafts
                    without an audit trail or bounce suppression.
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Solution &amp; Architecture
                  </h4>
                  <p className="mt-1.5">
                    11 modular native{" "}
                    <strong className="font-semibold text-ink">n8n 2.22.6</strong>{" "}
                    workflows coordinated around a 15-table{" "}
                    <strong className="font-semibold text-ink">
                      PostgreSQL 16
                    </strong>{" "}
                    state machine and 9 PL/pgSQL procedures, running with an
                    isolated{" "}
                    <code className="font-mono text-xs text-ink">
                      n8nio/runners:2.22.6
                    </code>{" "}
                    container and{" "}
                    <code className="font-mono text-xs text-ink">
                      FOR UPDATE SKIP LOCKED
                    </code>{" "}
                    queue workers.
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Key Implementation Details
                  </h4>
                  <dl className="mt-2 divide-y divide-rule border-y border-rule text-[13px]">
                    <div className="grid grid-cols-[84px_1fr] gap-3 py-2">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt">
                        INTAKE
                      </dt>
                      <dd>
                        Advisory-locked lead intake and deduplication via{" "}
                        <code className="font-mono text-xs text-ink">
                          fn_ingest_lead()
                        </code>
                      </dd>
                    </div>
                    <div className="grid grid-cols-[84px_1fr] gap-3 py-2">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt">
                        TOKEN
                      </dt>
                      <dd>
                        Single-use 64-character SHA-256 approval tokens (72h
                        TTL) via{" "}
                        <code className="font-mono text-xs text-ink">
                          pgcrypto
                        </code>
                      </dd>
                    </div>
                    <div className="grid grid-cols-[84px_1fr] gap-3 py-2">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt">
                        LIFECYCLE
                      </dt>
                      <dd>
                        Follow-up scheduling (
                        <code className="font-mono text-xs text-ink">WF-07</code>
                        ), RFC 3464 bounce suppression (
                        <code className="font-mono text-xs text-ink">WF-06</code>
                        ), and credential-redacting error handler (
                        <code className="font-mono text-xs text-ink">WF-08</code>
                        )
                      </dd>
                    </div>
                    <div className="grid grid-cols-[84px_1fr] gap-3 py-2">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt">
                        TESTS
                      </dt>
                      <dd>
                        5 documented Node.js test suites covering schema
                        validation, unit logic, analytics, and lifecycle
                        simulation
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {["n8n 2.22.6", "PostgreSQL 16", "Docker", "JavaScript"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="rounded-xs border border-rule-strong bg-ivory px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div className="mt-6 rounded-xs border border-coral/35 bg-coral-soft p-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-coral">
                  Status &amp; Known Limitations
                </div>
                <p className="mt-1.5 text-xs leading-5 text-ink-muted">
                  Local Docker and test-suite verified prototype;{" "}
                  <strong className="font-semibold text-ink">
                    not a live production deployment
                  </strong>
                  . AI qualification and drafting use a deterministic mock
                  adapter, enrichment signals are synthetic, and outbound email
                  runs in{" "}
                  <code className="font-mono text-[11px] text-ink">
                    DRY_RUN_MODE=true
                  </code>
                  .
                </p>
              </div>

              <div className="mt-6">
                <a
                  href="https://github.com/AdityaKurella/ai-lead-intelligence-suite."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xs border border-ink bg-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:border-cobalt hover:bg-cobalt"
                >
                  Inspect Source Repository
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xs border border-rule-strong bg-ivory">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-linen px-5 py-3.5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    System Blueprint · 11 Native Workflows
                  </span>
                  <div className="flex rounded-xs border border-rule-strong bg-paper p-0.5">
                    <button
                      type="button"
                      onClick={() => setSuiteTab("topology")}
                      className={`rounded-xs px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                        suiteTab === "topology"
                          ? "bg-cobalt text-ivory"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      Pipeline Map
                    </button>
                    <button
                      type="button"
                      onClick={() => setSuiteTab("scoring")}
                      className={`rounded-xs px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                        suiteTab === "scoring"
                          ? "bg-cobalt text-ivory"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      6-Dim Scoring
                    </button>
                  </div>
                </div>

                {suiteTab === "topology" ? (
                  <div className="p-5 sm:p-6">
                    <figure className="mb-5 overflow-hidden rounded-xs border border-rule-strong bg-ivory">
                      <div className="relative aspect-video w-full">
                        <Image
                          src="/images/lead-intelligence-visual.jpg"
                          alt="Editorial technical schematic of webhook intake, PostgreSQL storage, six-dimension scoring prism, and SHA-256 human approval gate"
                          fill
                          sizes="(max-width: 1024px) 100vw, 640px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="border-t border-rule bg-paper px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                        FIG 01 · Intake → PostgreSQL State → 6-Dim Scoring → SHA-256 Approval Gate
                      </figcaption>
                    </figure>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-xs border border-cobalt/35 bg-paper p-3.5">
                        <span className="font-mono text-[10px] font-semibold text-cobalt">
                          INTAKE &amp; QUEUE
                        </span>
                        <p className="mt-1 text-xs font-semibold text-ink">
                          WF-01 → SKIP LOCKED
                        </p>
                        <p className="mt-1 text-[11px] leading-4 text-ink-subtle">
                          Webhook validates payload, deduplicates via advisory
                          lock, and queues{" "}
                          <code className="font-mono">ENRICHMENT</code>.
                        </p>
                      </div>
                      <div className="rounded-xs border border-sage/35 bg-paper p-3.5">
                        <span className="font-mono text-[10px] font-semibold text-sage">
                          SCORE &amp; TOKEN
                        </span>
                        <p className="mt-1 text-xs font-semibold text-ink">
                          WF-02 / 03 / 04
                        </p>
                        <p className="mt-1 text-[11px] leading-4 text-ink-subtle">
                          Scores ≥ 70 advance to drafting; mints 64-char SHA-256
                          review token.
                        </p>
                      </div>
                      <div className="rounded-xs border border-coral/35 bg-paper p-3.5">
                        <span className="font-mono text-[10px] font-semibold text-coral">
                          HUMAN GATE &amp; RECOVERY
                        </span>
                        <p className="mt-1 text-xs font-semibold text-ink">
                          WF-05 / 06 / 07 / 10
                        </p>
                        <p className="mt-1 text-[11px] leading-4 text-ink-subtle">
                          Portal review unlocks dry-run send, follow-ups, bounce
                          locks, and 5m lease recovery.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-xs border border-rule-strong bg-paper">
                      <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                          Executable Workflow Registry
                        </span>
                        <span className="font-mono text-[10px] text-ink-subtle">
                          PostgreSQL 16 + External Runners
                        </span>
                      </div>
                      <div className="grid divide-y divide-rule sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                        {leadSuiteWorkflows.map((wf, i) => (
                          <div
                            key={wf.id}
                            className={`flex items-start justify-between gap-2 px-4 py-2.5 ${
                              i >= 2 ? "sm:border-t sm:border-rule" : ""
                            }`}
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[10px] font-semibold text-cobalt">
                                  {wf.id}
                                </span>
                                <span className="text-xs font-semibold text-ink">
                                  {wf.title}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[11px] text-ink-subtle">
                                {wf.role}
                              </p>
                            </div>
                            <span className="shrink-0 bg-ivory px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                              {wf.nodes}n
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 sm:p-6">
                    <div className="rounded-xs border border-rule-strong bg-paper p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
                        <div>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cobalt">
                            WF-03 Qualification Rubric (0 to 100 pts)
                          </span>
                          <h4 className="mt-1 text-sm font-bold text-ink">
                            Explainable Six-Dimension Scoring Model
                          </h4>
                        </div>
                        <span className="rounded-xs border border-sage/35 bg-sage-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-sage">
                          Threshold ≥ 70.0 → Draft
                        </span>
                      </div>

                      <div className="mt-4 space-y-3.5">
                        {scoringDimensions.map((dim) => {
                          const pct = Math.round((dim.sample / dim.max) * 100);
                          return (
                            <div key={dim.name}>
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-semibold text-ink">
                                  {dim.name}{" "}
                                  <span className="font-normal text-ink-subtle">
                                    ({dim.note})
                                  </span>
                                </span>
                                <span className="font-mono font-semibold text-cobalt">
                                  max {dim.max} pts
                                </span>
                              </div>
                              <div className="mt-1.5 h-2 w-full overflow-hidden bg-linen">
                                <div
                                  className="h-full bg-cobalt"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-rule bg-ivory px-3.5 py-2.5 text-xs">
                        <span className="font-medium text-ink">
                          Scores ≥ 70 mint a single-use SHA-256 review token
                        </span>
                        <span className="font-mono text-[11px] text-ink-subtle">
                          &lt; 70 → DISQUALIFIED
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </article>

          {/* =========================================================
              PROJECT 02: BAKERY WHATSAPP ORDERING SYSTEM
             ========================================================= */}
          <article
            aria-labelledby="proj-02-title"
            className="grid gap-10 border-t border-rule pt-16 lg:grid-cols-12 lg:items-start"
          >
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="overflow-hidden rounded-xs border border-rule-strong bg-ivory">
                <div className="flex items-center justify-between border-b border-rule bg-linen px-5 py-3.5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    PostgreSQL-First WhatsApp State Architecture
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-coral">
                    6 Modular Workflows (A to F)
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <figure className="mb-4 overflow-hidden rounded-xs border border-rule-strong bg-ivory">
                    <div className="relative aspect-video w-full">
                      <Image
                        src="/images/bakery-whatsapp-visual.jpg"
                        alt="Editorial schematic showing signed WhatsApp message packets entering a transactional bakery order ledger and notification outbox"
                        fill
                        sizes="(max-width: 1024px) 100vw, 640px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="border-t border-rule bg-paper px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                      FIG 02 · Signed Webhook Intake → Transactional Order Ledger → Notification Outbox
                    </figcaption>
                  </figure>

                  <div className="rounded-xs border border-rule-strong bg-paper p-4 sm:p-5">
                    <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
                      <div className="rounded-xs border border-rule bg-ivory p-3">
                        <div className="font-mono text-[10px] font-semibold text-coral">
                          A / B INTAKE
                        </div>
                        <p className="mt-1 text-xs font-semibold text-ink">
                          HMAC Raw-Body Check
                        </p>
                        <p className="mt-1 text-[11px] leading-4 text-ink-subtle">
                          Writes{" "}
                          <code className="font-mono">webhook_event_log</code>{" "}
                          before 200 ACK.
                        </p>
                      </div>

                      <ArrowRight
                        className="mx-auto hidden h-4 w-4 text-ink-subtle sm:block"
                        aria-hidden="true"
                      />

                      <div className="rounded-xs border border-coral/40 bg-coral-soft p-3">
                        <div className="font-mono text-[10px] font-semibold text-coral">
                          C ENGINE
                        </div>
                        <p className="mt-1 text-xs font-semibold text-ink">
                          fn_handle_inbound()
                        </p>
                        <p className="mt-1 text-[11px] leading-4 text-ink-subtle">
                          Single PL/pgSQL transaction for cart, pricing, and{" "}
                          <code className="font-mono">CONFIRM:&lt;ver&gt;</code>
                          .
                        </p>
                      </div>

                      <ArrowRight
                        className="mx-auto hidden h-4 w-4 text-ink-subtle sm:block"
                        aria-hidden="true"
                      />

                      <div className="rounded-xs border border-sage/35 bg-sage-soft p-3">
                        <div className="font-mono text-[10px] font-semibold text-sage">
                          D OUTBOX
                        </div>
                        <p className="mt-1 text-xs font-semibold text-ink">
                          SKIP LOCKED Send
                        </p>
                        <p className="mt-1 text-[11px] leading-4 text-ink-subtle">
                          Retries WhatsApp replies and handles staff status
                          webhook.
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border border-dashed border-rule-strong bg-ivory px-3 py-2 font-mono text-[11px] text-ink-muted">
                      <span>
                        E Maintenance (5m): expire carts and replay stale events
                      </span>
                      <span>F Error Handler: redact and log</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div
                      className="flex flex-wrap gap-1.5"
                      role="tablist"
                      aria-label="Bakery workflow modules"
                    >
                      {bakeryWorkflows.map((wf) => {
                        const active = wf.code === selectedBakeryWf.code;
                        return (
                          <button
                            key={wf.code}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveBakeryCode(wf.code)}
                            className={`rounded-xs border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                              active
                                ? "border-coral bg-coral text-ivory"
                                : "border-rule-strong bg-paper text-ink hover:border-coral/50"
                            }`}
                          >
                            {wf.code} · {wf.method}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-3 rounded-xs border border-rule-strong bg-paper p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-ink">
                          Workflow {selectedBakeryWf.code}:{" "}
                          {selectedBakeryWf.title}
                        </span>
                        <span className="bg-linen px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                          {selectedBakeryWf.nodes} nodes
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-5 text-ink-muted">
                        {selectedBakeryWf.summary}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-coral">
                  CASE STUDY 02
                </span>
                <span className="h-px flex-1 bg-rule" aria-hidden="true" />
                <span className="rounded-xs border border-sage/35 bg-sage-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-sage">
                  Local Validation Documented
                </span>
              </div>

              <h3
                id="proj-02-title"
                className="mt-4 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl"
              >
                Bakery WhatsApp Ordering System
              </h3>

              <div className="mt-6 space-y-5 text-sm leading-7 text-ink-muted">
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Operational Problem
                  </h4>
                  <p className="mt-1.5">
                    Conversational WhatsApp ordering breaks when webhook
                    redeliveries trigger duplicate orders, customers tap stale
                    confirmation buttons, or LLM parsers invent prices.
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Solution &amp; Architecture
                  </h4>
                  <p className="mt-1.5">
                    Six modular{" "}
                    <strong className="font-semibold text-ink">n8n 2.22.6</strong>{" "}
                    workflows paired with a 15-table PostgreSQL schema where{" "}
                    <code className="font-mono text-xs text-ink">
                      bakery.fn_handle_inbound()
                    </code>{" "}
                    executes cart mutations, integer minor-unit pricing, and
                    order creation inside one database transaction.
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Key Implementation Details
                  </h4>
                  <dl className="mt-2 divide-y divide-rule border-y border-rule text-[13px]">
                    <div className="grid grid-cols-[92px_1fr] gap-3 py-2">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-coral">
                        SECURITY
                      </dt>
                      <dd>
                        Fail-closed HMAC-SHA256 verification on raw request
                        bytes (
                        <code className="font-mono text-xs text-ink">
                          X-Hub-Signature-256
                        </code>
                        )
                      </dd>
                    </div>
                    <div className="grid grid-cols-[92px_1fr] gap-3 py-2">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-coral">
                        STATE
                      </dt>
                      <dd>
                        Version-locked order confirmation (
                        <code className="font-mono text-xs text-ink">
                          CONFIRM:&lt;cart_version&gt;
                        </code>
                        ) and rule-first parsing with optional advisory LLM
                      </dd>
                    </div>
                    <div className="grid grid-cols-[92px_1fr] gap-3 py-2">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-coral">
                        OUTBOX
                      </dt>
                      <dd>
                        At-least-once{" "}
                        <code className="font-mono text-xs text-ink">
                          notification_outbox
                        </code>{" "}
                        written post-commit with retry backoff and staff status
                        API
                      </dd>
                    </div>
                    <div className="grid grid-cols-[92px_1fr] gap-3 py-2">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-coral">
                        VALIDATION
                      </dt>
                      <dd>
                        179 JavaScript assertions (
                        <code className="font-mono text-xs text-ink">
                          tests/unit_test.js
                        </code>
                        ), static validator (
                        <code className="font-mono text-xs text-ink">
                          tools/validate.py
                        </code>
                        ), and 54-check SQL smoke test
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "WhatsApp Cloud API",
                  "n8n 2.22.6",
                  "PostgreSQL",
                  "JavaScript",
                  "Python",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xs border border-rule-strong bg-ivory px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 rounded-xs border border-rule-strong bg-linen p-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                  Status &amp; Known Limitations
                </div>
                <p className="mt-1.5 text-xs leading-5 text-ink-muted">
                  Repository documents static workflow validation and local unit
                  tests (179 JS assertions, demo seed catalog).{" "}
                  <strong className="font-semibold text-ink">
                    Production customer deployment is not claimed
                  </strong>
                  ; live Meta Cloud API setup requires public HTTPS webhooks,
                  credentials, and approved message templates.
                </p>
              </div>

              <div className="mt-6">
                <a
                  href="https://github.com/AdityaKurella/bakery-whatsapp-ordering-system"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xs border border-ink bg-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:border-coral hover:bg-coral"
                >
                  Inspect Source Repository
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* =========================================================
              PROJECT 03: LEAD MANAGEMENT SYSTEM
             ========================================================= */}
          <article
            aria-labelledby="proj-03-title"
            className="border-t border-rule pt-16"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-sage">
                    CASE STUDY 03
                  </span>
                  <span className="h-px w-12 bg-rule" aria-hidden="true" />
                  <span className="rounded-xs border border-rule-strong bg-ivory px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                    Modular Exports · Config Required
                  </span>
                </div>
                <h3
                  id="proj-03-title"
                  className="mt-4 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl"
                >
                  Lead Management System
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-muted">
                  <strong className="font-semibold text-ink">
                    Operational problem &amp; solution:
                  </strong>{" "}
                  Lightweight teams running outreach out of Google Sheets and
                  Gmail need AI qualification and follow-ups while keeping
                  unreviewed LLM messages gated behind human sign-off. This
                  suite splits the lifecycle into four importable n8n workflows:
                  capturing leads, qualifying and drafting via Gemini API,
                  pausing for human approval before Gmail dispatch, scheduling
                  follow-ups, and updating row statuses on reply detection.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {["n8n", "Google Sheets", "Gmail", "Gemini API"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded-xs border border-rule-strong bg-ivory px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
                <a
                  href="https://github.com/AdityaKurella/lead-management-system"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xs border border-ink bg-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:border-sage hover:bg-sage"
                >
                  Inspect Source Repository
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 rounded-xs border border-rule-strong bg-ivory p-5 sm:p-6">
              <figure className="mb-5 overflow-hidden rounded-xs border border-rule-strong bg-paper">
                <div className="relative aspect-[16/7] w-full">
                  <Image
                    src="/images/lead-management-visual.jpg"
                    alt="Modular four-stage lead management diagram connecting Google Sheets, Gemini qualification, human approval toggle, and Gmail reply loop"
                    fill
                    sizes="(max-width: 1024px) 100vw, 1100px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-rule bg-linen px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                  FIG 03 · Sheets Ledger → Gemini Qualification → Human Approval Gate → Gmail Dispatch &amp; Reply Loop
                </figcaption>
              </figure>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {lmsWorkflows.map((wf, idx) => (
                  <div
                    key={wf.index}
                    className="relative flex flex-col justify-between rounded-xs border border-rule-strong bg-paper p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-rule pb-2.5">
                        <span className="font-mono text-[11px] font-semibold text-sage">
                          MODULE {wf.index}
                        </span>
                        <span className="bg-sage-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-sage">
                          {wf.nodes} nodes
                        </span>
                      </div>
                      <h4 className="mt-3 text-sm font-bold leading-snug text-ink">
                        {wf.title}
                      </h4>
                      <p className="mt-2 text-xs leading-5 text-ink-muted">
                        {wf.summary}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-rule pt-2.5 font-mono text-[10px] text-ink-subtle">
                      <span className="truncate">{wf.file}</span>
                      {idx < lmsWorkflows.length - 1 && (
                        <span className="ml-2 shrink-0 text-sage" aria-hidden="true">
                          →
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-12">
                <div className="flex flex-wrap items-center gap-3 rounded-xs border border-rule bg-paper px-4 py-3 text-xs lg:col-span-5">
                  <span className="font-semibold text-ink">
                    Shared State &amp; Services:
                  </span>
                  <span className="text-ink-muted">
                    Google Sheets lead ledger · Gemini HTTP calls · Gmail
                    verified send &amp; reply watch
                  </span>
                </div>
                <div className="rounded-xs border border-coral/35 bg-coral-soft px-4 py-3 text-xs lg:col-span-7">
                  <p className="leading-5 text-ink-muted">
                    <strong className="font-semibold text-ink">
                      Implementation status &amp; limitations:
                    </strong>{" "}
                    Exported workflows strip credential bindings and use setup
                    placeholders. Requires your own Google Sheets ID, Gmail and
                    Gemini API credentials, webhook path configuration, and
                    isolated end-to-end testing before live outreach.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
