import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { identity } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Privacy Policy | Aditya Kurella",
  description:
    "Privacy policy for Aditya Kurella's AI Automation Developer portfolio website.",
};

export default function PrivacyPage() {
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
          Legal / Privacy Policy
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-muted sm:text-base">
          This personal portfolio website for {identity.name} is designed to
          share engineering case studies and contact details with minimal data
          exposure.
        </p>

        <div className="mt-10 space-y-8 border-t border-rule pt-8 text-sm leading-7 text-ink-muted">
          <section>
            <h2 className="text-base font-bold text-ink">
              1. Information Collected
            </h2>
            <p className="mt-2">
              This site does not include account sign-ups, user tracking
              profiles, advertising pixels, or embedded contact form backends.
              Browsing the portfolio does not require submitting personal
              information.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">
              2. Cookies &amp; Analytics
            </h2>
            <p className="mt-2">
              No third-party marketing cookies or behavioral tracking scripts are
              loaded by the application. Standard web server or hosting provider
              logs (such as IP address, request timestamp, and HTTP status code)
              may be recorded temporarily by the hosting infrastructure for
              security and uptime monitoring.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">
              3. Direct Communication &amp; External Links
            </h2>
            <p className="mt-2">
              If you choose to initiate contact via email (
              <a
                href={`mailto:${identity.email}`}
                className="font-medium text-cobalt underline underline-offset-4"
              >
                {identity.email}
              </a>
              ) or visit external platforms linked here (GitHub and LinkedIn),
              any information you provide is governed by your email client or
              those respective platforms&apos; privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">4. Contact</h2>
            <p className="mt-2">
              Questions regarding this policy can be directed to{" "}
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
