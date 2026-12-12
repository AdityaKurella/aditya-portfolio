"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
} from "lucide-react";
import { identity } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const opportunityTags = [
  "AI Automation Developer internships",
  "n8n / workflow engineering opportunities",
  "Startup engineering teams",
  "Scoped automation projects",
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: mailto link remains directly accessible
    }
  };

  return (
    <section
      id="contact"
      className="bg-ivory py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-2xl border border-rule-strong bg-paper">
          <div className="grid lg:grid-cols-12">
            {/* Left Copy */}
            <div className="border-b border-rule p-8 sm:p-12 lg:col-span-7 lg:border-b-0 lg:border-r">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt">
                05 / Contact &amp; Availability
              </p>
              <h2 className="mt-4 max-w-xl text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
                Looking to build or scale{" "}
                <span className="font-serif font-normal italic text-cobalt">
                  dependable
                </span>{" "}
                automations?
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-ink-muted sm:text-base">
                I&apos;m actively open to roles and collaborations where I can
                design n8n pipelines, integrate AI models safely, and build
                reliable PostgreSQL-backed operational workflows.
              </p>

              <div className="mt-7">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                  Open to
                </span>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {opportunityTags.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 rounded-md border border-rule bg-ivory px-3 py-2 text-xs font-medium text-ink"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Direct Channels (No Fake Form) */}
            <div className="flex flex-col justify-between bg-linen/50 p-8 sm:p-12 lg:col-span-5">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                  Direct Channels
                </span>
                <p className="mt-2 text-sm text-ink-muted">
                  Reach out directly via email or inspect my code and profile
                  links below.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-stretch gap-2">
                    <a
                      href={`mailto:${identity.email}`}
                      className="flex flex-1 items-center justify-between rounded-md bg-cobalt px-5 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-cobalt-dark"
                    >
                      <span className="flex items-center gap-2.5">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Email Aditya
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email address"
                      className="inline-flex items-center justify-center rounded-md border border-rule-strong bg-paper px-3.5 text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-sage" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <p className="font-mono text-xs text-ink-subtle">
                    {copied ? "Copied to clipboard: " : ""}
                    {identity.email}
                  </p>

                  <a
                    href={identity.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-rule-strong bg-paper px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                  >
                    <span className="flex items-center gap-2.5">
                      <GitHubIcon className="h-4 w-4" />
                      GitHub · @AdityaKurella
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                  </a>

                  <a
                    href={identity.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-rule-strong bg-paper px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                  >
                    <span className="flex items-center gap-2.5">
                      <LinkedInIcon className="h-4 w-4" />
                      LinkedIn · aditya-kurella
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-rule-strong pt-5 font-mono text-[11px] text-ink-subtle">
                Based in {identity.location} · B.Tech ECE
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
