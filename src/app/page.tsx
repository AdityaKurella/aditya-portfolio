"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Workflow, Database, Bot, ShieldCheck, Terminal, ExternalLink } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "AI Lead Intelligence & Acquisition Suite",
    category: "AUTOMATION PLATFORM",
    status: "Prototype · dry-run integrations",
    description: "An n8n and PostgreSQL workflow suite for lead intake, enrichment, explainable qualification, human approval, outreach drafting, follow-ups, and lifecycle recovery.",
    details: ["11 n8n workflows", "PostgreSQL state machine", "6-dimension lead scoring", "Human approval with SHA-256 tokens"],
    stack: ["n8n", "PostgreSQL 16", "Docker", "JavaScript"],
    github: "https://github.com/AdityaKurella/ai-lead-intelligence-suite.",
    note: "AI inference and enrichment are mock/synthetic adapters; outbound email is configured for dry-run.",
  },
  {
    number: "02",
    title: "Bakery WhatsApp Ordering System",
    category: "CONVERSATIONAL AUTOMATION",
    status: "Local validation documented",
    description: "A modular ordering workflow using WhatsApp Cloud API, n8n and PostgreSQL to manage carts, order confirmation, notifications, retries and operational recovery.",
    details: ["6 n8n workflows", "Transactional order state", "Webhook signature verification", "179 JavaScript assertions"],
    stack: ["WhatsApp Cloud API", "n8n", "PostgreSQL", "Python"],
    github: "https://github.com/AdityaKurella/bakery-whatsapp-ordering-system",
    note: "The repository documents static validation and local tests; external production deployment is not claimed.",
  },
  {
    number: "03",
    title: "Lead Management System",
    category: "N8N WORKFLOW SUITE",
    status: "Workflow exports · configuration required",
    description: "Four modular workflows covering lead capture and qualification, human approval, verified sending, scheduled follow-up, and reply/status management.",
    details: ["Lead capture & qualification", "Human approval gate", "Follow-up engine", "Reply detection and status updates"],
    stack: ["n8n", "Google Sheets", "Gmail", "Gemini API"],
    github: "https://github.com/AdityaKurella/lead-management-system",
    note: "Requires the user's own credentials, sheet configuration and isolated end-to-end testing before live use.",
  },
  {
    number: "04",
    title: "WhatsApp AI Agent",
    category: "AI WORKFLOW",
    status: "Workflow repository",
    description: "An n8n-based WhatsApp assistant workflow. Review the repository documentation and setup requirements before treating it as a deployed integration.",
    details: ["WhatsApp message handling", "n8n workflow export", "Provider credentials configured separately"],
    stack: ["WhatsApp", "n8n", "JavaScript"],
    github: "https://github.com/AdityaKurella/whatsapp-ai-agent",
    note: "Repository-level project; live deployment status is not established here.",
  },
];

const capabilities = [
  { icon: Workflow, title: "Workflow Engineering", text: "n8n orchestration, webhooks, scheduled jobs, retries, idempotency and error handling." },
  { icon: Bot, title: "AI Integrations", text: "LLM-backed classification, drafting and assistant workflows with human review boundaries." },
  { icon: Database, title: "Data & Backend", text: "PostgreSQL schemas, transactional functions, queue processing and structured data pipelines." },
  { icon: ShieldCheck, title: "Operational Reliability", text: "Validation, audit trails, credential boundaries, deduplication and safe dry-run behavior." },
];

const tools = ["n8n", "JavaScript", "Node.js", "PostgreSQL", "Docker", "REST APIs", "Webhooks", "Google Sheets", "Gmail API", "Gemini", "Groq", "Git & GitHub"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0d0b] text-[#e8eee9] selection:bg-[#c6f36b] selection:text-[#10140d]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#top" className="font-mono text-sm font-bold tracking-wider text-[#c6f36b]">AK<span className="text-[#e8eee9]">/</span></a>
        <div className="hidden gap-8 text-xs uppercase tracking-[.18em] text-[#aab5ad] sm:flex">
          <a className="hover:text-[#c6f36b]" href="#work">Work</a>
          <a className="hover:text-[#c6f36b]" href="#capabilities">Capabilities</a>
          <a className="hover:text-[#c6f36b]" href="#about">About</a>
          <a className="hover:text-[#c6f36b]" href="#contact">Contact</a>
        </div>
        <a href="mailto:shivaaditya227@gmail.com" className="rounded-full border border-[#3a473d] px-4 py-2 text-xs text-[#c6f36b] transition hover:border-[#c6f36b]">LET'S TALK ↗</a>
      </nav>

      <section id="top" className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-28 pt-20 lg:grid-cols-[1.35fr_.65fr] lg:items-end lg:pt-32">
        <div className="pointer-events-none absolute left-6 top-10 -z-0 h-72 w-72 rounded-full bg-[#c6f36b]/[.07] blur-[110px]" />
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }} className="relative">
          <div className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.22em] text-[#c6f36b]">
            <span className="h-px w-10 bg-[#c6f36b]" /> AI AUTOMATION & SOFTWARE
          </div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-.055em] sm:text-7xl lg:text-[5.8rem]">
            I build systems<br />that <span className="font-serif italic font-normal text-[#c6f36b]">do the work.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-[#aab5ad] sm:text-lg">
            I’m Aditya Kurella, an ECE student and automation developer focused on practical AI workflows, business process automation, and reliable backend systems.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#work" className="inline-flex items-center gap-3 rounded-full bg-[#c6f36b] px-6 py-3.5 text-sm font-semibold text-[#11170d] transition hover:bg-[#d8ff87]">Explore my work <ArrowDownRight size={16} /></a>
            <a href="https://github.com/AdityaKurella" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#3a473d] px-6 py-3.5 text-sm text-[#e8eee9] transition hover:border-[#c6f36b]"><Github size={16}/> GitHub <ArrowUpRight size={14}/></a>
          </div>
        </motion.div>
        <div className="relative rounded-3xl border border-[#2c3930] bg-[#101612] p-6 font-mono text-xs shadow-2xl shadow-black/30">
          <div className="mb-8 flex items-center justify-between text-[#758279]"><span>aditya.config</span><span>● ● ●</span></div>
          <div className="space-y-4">
            <p><span className="text-[#c6f36b]">const</span> developer = {"{"}</p>
            <p className="pl-5 text-[#aab5ad]">focus: <span className="text-[#e7bc83]">"AI automation"</span>,</p>
            <p className="pl-5 text-[#aab5ad]">orchestration: <span className="text-[#e7bc83]">"n8n"</span>,</p>
            <p className="pl-5 text-[#aab5ad]">data: <span className="text-[#e7bc83]">"PostgreSQL"</span>,</p>
            <p className="pl-5 text-[#aab5ad]">runtime: <span className="text-[#e7bc83]">"Node.js · Docker"</span>,</p>
            <p className="pl-5 text-[#aab5ad]">principle: <span className="text-[#e7bc83]">"reliability first"</span></p>
            <p>{"}"}</p>
          </div>
          <div className="mt-10 border-t border-[#2c3930] pt-5 text-[#758279]"><span className="text-[#c6f36b]">→</span> Turning repetitive operations into traceable workflows.</div>
        </div>
      </section>

      <div className="border-y border-[#263229] bg-[#0e130f]">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-3 px-6 py-5 font-mono text-[11px] uppercase tracking-[.18em] text-[#829087]">
          {["n8n", "PostgreSQL", "JavaScript", "APIs & Webhooks", "Docker", "AI Workflows"].map((t) => <span key={t} className="flex items-center gap-2"><span className="text-[#c6f36b]">✳</span>{t}</span>)}
        </div>
      </div>

      <section id="work" className="mx-auto max-w-6xl px-6 py-28">
        <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="font-mono text-[11px] tracking-[.22em] text-[#c6f36b]">SELECTED WORK / 2026</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">Projects with a purpose.</h2></div>
          <a href="https://github.com/AdityaKurella?tab=repositories" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-[#aab5ad] hover:text-[#c6f36b]">All repositories <ArrowUpRight size={15}/></a>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.number} className="group flex flex-col rounded-3xl border border-[#2c3930] bg-[#101612] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#718c4a] sm:p-8">
              <div className="mb-8 flex items-center justify-between font-mono text-[10px] tracking-[.18em] text-[#829087]"><span>{project.category}</span><span>{project.number}</span></div>
              <h3 className="max-w-lg text-2xl font-semibold leading-tight tracking-[-.025em] sm:text-3xl">{project.title}</h3>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[.12em] text-[#c6f36b]">{project.status}</p>
              <p className="mt-5 text-sm leading-7 text-[#aab5ad]">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">{project.details.map(d => <span key={d} className="rounded-full border border-[#344238] px-3 py-1.5 text-[10px] text-[#c5d0c8]">{d}</span>)}</div>
              <div className="mt-6 flex flex-wrap gap-2">{project.stack.map(s => <span key={s} className="font-mono text-[10px] text-[#829087]">{s}</span>)}</div>
              <p className="mt-6 border-l-2 border-[#c6f36b]/60 pl-3 text-xs leading-6 text-[#89968d]">{project.note}</p>
              <a href={project.github} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 self-start text-sm font-medium text-[#c6f36b] transition group-hover:gap-3">View source repository <ExternalLink size={14}/></a>
            </article>
          ))}
        </div>
      </section>

      <section id="capabilities" className="border-y border-[#263229] bg-[#0e130f]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="font-mono text-[11px] tracking-[.22em] text-[#c6f36b]">WHAT I WORK ON</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-.04em] sm:text-5xl">From workflow logic to dependable operations.</h2>
          <div className="mt-14 grid gap-8 sm:grid-cols-2">
            {capabilities.map(({icon: Icon, title, text}) => <div key={title} className="border-t border-[#344238] pt-6"><Icon className="text-[#c6f36b]" size={22}/><h3 className="mt-5 text-xl font-semibold">{title}</h3><p className="mt-3 max-w-md text-sm leading-7 text-[#aab5ad]">{text}</p></div>)}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl gap-14 px-6 py-28 lg:grid-cols-[.8fr_1.2fr]">
        <div><p className="font-mono text-[11px] tracking-[.22em] text-[#c6f36b]">A LITTLE ABOUT ME</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">Curious by design.<br/><span className="font-serif italic font-normal text-[#c6f36b]">Practical by default.</span></h2></div>
        <div>
          <p className="text-lg leading-8 text-[#c1cbc4]">I’m pursuing a B.Tech in Electronics and Communication Engineering at Sasi Institute of Technology & Engineering. Alongside my studies, I build automation projects that connect APIs, data systems and AI tools to solve operational problems.</p>
          <p className="mt-5 text-sm leading-7 text-[#89968d]">My approach is to make the workflow understandable and testable: define the states, handle failures, keep a clear record, and leave sensitive or consequential actions behind an explicit review step.</p>
          <div className="mt-9 flex flex-wrap gap-2">{tools.map(t => <span key={t} className="rounded-full border border-[#344238] bg-[#101612] px-3.5 py-2 font-mono text-[11px] text-[#c5d0c8]">{t}</span>)}</div>
        </div>
      </section>

      <section id="contact" className="border-t border-[#263229] bg-[#101612]">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="font-mono text-[11px] tracking-[.22em] text-[#c6f36b]">HAVE A PROBLEM TO AUTOMATE?</p><h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-.045em] sm:text-6xl">Let’s make the busywork disappear.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-[#aab5ad]">Open to AI automation internships, practical engineering opportunities and carefully scoped automation projects.</p></div>
          <div className="flex flex-col gap-3 sm:min-w-56">
            <a href="mailto:shivaaditya227@gmail.com" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#c6f36b] px-6 py-4 text-sm font-semibold text-[#11170d] hover:bg-[#d8ff87]"><Mail size={16}/> Email me <ArrowUpRight size={15}/></a>
            <a href="https://www.linkedin.com/in/aditya-kurella/" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full border border-[#3a473d] px-6 py-4 text-sm hover:border-[#c6f36b]"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={15}/></a>
            <a href="https://github.com/AdityaKurella" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full border border-[#3a473d] px-6 py-4 text-sm hover:border-[#c6f36b]"><Github size={16}/> GitHub <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </section>
      <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-7 text-xs text-[#718077] sm:flex-row sm:justify-between"><span>© {new Date().getFullYear()} Aditya Kurella</span><span className="font-mono">Built around systems, not buzzwords.</span></footer>
    </main>
  );
}
