"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { identity } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import HeroPipelineDiagram from "./HeroPipelineDiagram";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative border-b border-rule bg-ivory pb-20 pt-10 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Editorial Left Column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/30 bg-cobalt-soft px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cobalt">
              <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden="true" />
              {identity.title}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-subtle">
              <MapPin className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
              {identity.location}
            </span>
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[4.1rem]">
            Turning repetitive operations into{" "}
            <span className="font-serif font-normal italic text-cobalt">
              intelligent
            </span>{" "}
            systems.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-ink-muted sm:text-lg sm:leading-8">
            I&apos;m <strong className="font-semibold text-ink">{identity.name}</strong>. I build
            AI-powered automation workflows, n8n orchestrations, WhatsApp ordering flows, and
            PostgreSQL-backed backend integrations designed around state integrity, human review,
            and failure recovery.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-md bg-cobalt px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-cobalt-dark"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-ink bg-paper px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              Contact Me
            </a>
          </div>

          {/* Direct Links & Factual Context */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-rule pt-6">
            <a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-cobalt"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-cobalt"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
            </a>
            <span className="hidden h-3.5 w-px bg-rule-strong sm:inline-block" aria-hidden="true" />
            <span className="font-mono text-[11px] text-ink-subtle">
              n8n · PostgreSQL · Webhooks · Gemini &amp; Groq · Docker
            </span>
          </div>
        </motion.div>

        {/* Designed Interactive Pipeline Diagram */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <HeroPipelineDiagram />
        </motion.div>
      </div>
    </section>
  );
}
