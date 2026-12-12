"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { identity } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import HeroPortraitFrame from "./HeroPortraitFrame";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="home" className="relative border-b border-rule bg-ivory">
      {/* Full-screen width layered PORTFOLIO + cutout frame */}
      <HeroPortraitFrame />

      {/* Editorial Positioning & Actions Strip below the full-width cover */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-12 lg:items-end"
      >
        <div className="lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-xs border border-cobalt/35 bg-cobalt-soft px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cobalt">
              <span className="h-1.5 w-1.5 bg-cobalt" aria-hidden="true" />
              {identity.title}
            </span>
            <span className="font-mono text-[11px] text-ink-subtle">
              n8n · PostgreSQL · Webhooks · Gemini &amp; Groq
            </span>
          </div>

          <h1 className="max-w-2xl text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl">
            Turning repetitive operations into{" "}
            <span className="font-serif font-normal italic text-cobalt">
              intelligent
            </span>{" "}
            systems.
          </h1>
        </div>

        <div className="lg:col-span-5">
          <p className="text-sm leading-6 text-ink-muted sm:text-[15px] sm:leading-7">
            I build AI-powered automation workflows, n8n orchestrations,
            WhatsApp ordering flows, and PostgreSQL-backed integrations around
            state integrity, human review, and failure recovery.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xs bg-cobalt px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-cobalt-dark"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xs border border-ink bg-paper px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              Contact Me
            </a>
            <a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Aditya Kurella GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xs border border-rule-strong bg-paper text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Aditya Kurella LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xs border border-rule-strong bg-paper text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${identity.email}`}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-subtle transition-colors hover:text-cobalt sm:hidden"
            >
              Email
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
