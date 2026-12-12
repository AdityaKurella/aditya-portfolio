import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { identity } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Terms of Use | Aditya Kurella",
  description:
    "Terms of service and repository usage boundaries for Aditya Kurella's portfolio.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-ivory text-ink">
      <header className="border-b border-rule bg-ivory">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:text-cobalt"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
            Effective Dec 2026
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cobalt">
          Legal / Terms of Service
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-muted sm:text-base">
          By accessing this portfolio website published by {identity.name}, you
          agree to the informational terms below.
        </p>

        <div className="mt-10 space-y-8 border-t border-rule pt-8 text-sm leading-7 text-ink-muted">
          <section>
            <h2 className="text-base font-bold text-ink">
              1. Informational Purpose &amp; Technical Accuracy
            </h2>
            <p className="mt-2">
              Project descriptions, workflow diagrams, and validation summaries
              presented on this site document the architecture and current state
              of the referenced GitHub repositories. Prototype boundaries, mock
              adapters, dry-run configurations, and setup requirements are stated
              explicitly and should be reviewed in each repository before
              deployment.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">
              2. Open-Source Repositories &amp; Licensing
            </h2>
            <p className="mt-2">
              Linked source repositories on GitHub are governed by their
              individual repository license files (such as the MIT License where
              specified). All workflow exports and database scripts are provided
              as-is without warranty, and operators remain responsible for API
              credentials, compliance, and testing prior to live use.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              Original case-study copy, layout structure, and custom illustrations
              on this portfolio belong to {identity.name}. Third-party tool names
              (such as n8n, PostgreSQL, Docker, WhatsApp Cloud API, Google
              Sheets, Gmail, Gemini, and Groq) remain trademarks of their
              respective owners.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">4. Inquiries</h2>
            <p className="mt-2">
              For internship, engineering, or project inquiries, contact{" "}
              <a
                href={`mailto:${identity.email}`}
                className="font-medium text-cobalt underline underline-offset-4"
              >
                {identity.email}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
