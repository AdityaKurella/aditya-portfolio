"use client";

import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Bot, Braces, Check,
  CircleDot, Database, GitBranch, Github, Layers3, Linkedin, Mail,
  MessageSquareText, ShieldCheck, Workflow, Zap
} from "lucide-react";

const projects = [
  {
    index: "01",
    name: "AI Lead Intelligence Suite",
    type: "LEAD OPERATIONS / N8N + POSTGRESQL",
    description: "A modular workflow platform for capturing leads, enriching account data, scoring fit, drafting outreach and routing consequential actions through human review.",
    stack: ["n8n 2.22.6", "PostgreSQL 16", "Docker", "JavaScript"],
    proof: ["11 workflow definitions", "6-dimension scoring model", "SHA-256 review tokens", "5 documented test suites"],
    status: "Prototype · dry-run integrations",
    caveat: "AI inference uses a deterministic mock adapter, enrichment signals are synthetic, and outbound email remains in dry-run mode.",
    href: "https://github.com/AdityaKurella/ai-lead-intelligence-suite.",
    accent: "blue"
  },
  {
    index: "02",
    name: "Bakery WhatsApp Ordering",
    type: "CONVERSATIONAL COMMERCE / WHATSAPP",
    description: "An order workflow that models the customer conversation, cart, confirmation and notification lifecycle with PostgreSQL as the source of truth.",
    stack: ["WhatsApp Cloud API", "n8n", "PostgreSQL", "Python"],
    proof: ["6 workflow exports", "Transactional order state", "Webhook signature verification", "179 JavaScript assertions"],
    status: "Local validation documented",
    caveat: "Repository tests and static validation are documented. A live customer deployment is not claimed.",
    href: "https://github.com/AdityaKurella/bakery-whatsapp-ordering-system",
    accent: "orange"
  },
  {
    index: "03",
    name: "Lead Management Workflow Suite",
    type: "SALES OPERATIONS / HUMAN-IN-THE-LOOP",
    description: "Four modular n8n workflows for lead capture, qualification, approval-gated sending, scheduled follow-ups and reply-driven status management.",
    stack: ["n8n", "Google Sheets", "Gmail", "Gemini API"],
    proof: ["Lead intake & qualification", "Approval and verified-send step", "Follow-up engine", "Reply detection"],
    status: "Workflow exports · setup required",
    caveat: "Credentials, sheet configuration and isolated end-to-end testing are required before live use.",
    href: "https://github.com/AdityaKurella/lead-management-system",
    accent: "green"
  }
];

const capabilities = [
  { icon: Workflow, title: "Workflow orchestration", detail: "Multi-step n8n flows, webhooks, schedules, retries, state transitions and error paths." },
  { icon: Bot, title: "Applied AI", detail: "LLM-assisted classification, extraction and drafting, with human approval where it matters." },
  { icon: Database, title: "Backend & data", detail: "PostgreSQL schemas, transactional functions, queue processing and durable records." },
  { icon: ShieldCheck, title: "Reliability by design", detail: "Validation, idempotency, audit trails, credential boundaries and safe dry-run defaults." }
];

const stack = [
  "n8n", "JavaScript", "Node.js", "PostgreSQL", "Docker", "REST APIs",
  "Webhooks", "Google Sheets", "Gmail API", "Gemini", "Groq", "GitHub"
];

const process = [
  { number: "01", title: "Map the work", text: "Understand the trigger, actors, data and real-world edge cases." },
  { number: "02", title: "Design the flow", text: "Define states, integrations, ownership and failure paths before building." },
  { number: "03", title: "Build & test", text: "Implement the workflow, validate each branch and test with safe sample data." },
  { number: "04", title: "Hand it over", text: "Document the setup, limits, alerts and the steps needed to operate it." }
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label"><span />{children}</p>;
}

export default function Home() {
  return (
    <main id="top" className="site-shell">
      <nav className="nav-wrap">
        <a className="wordmark" href="#top" aria-label="Aditya Kurella home">
          <span className="wordmark-icon">a<span>.</span></span>
          <span>ADITYA KURELLA</span>
        </a>
        <div className="nav-links">
          <a href="#work">Selected work</a>
          <a href="#capabilities">What I build</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-contact" href="mailto:shivaaditya227@gmail.com">Let’s talk <ArrowUpRight size={15} /></a>
      </nav>

      <header className="hero-section">
        <div className="hero-copy">
          <SectionLabel>AI AUTOMATION DEVELOPER · INDIA</SectionLabel>
          <h1>Make work<br /><em>flow better.</em></h1>
          <p className="hero-intro">
            I design and build practical automation systems that connect business tools, data and AI — so repetitive work becomes a reliable process.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#work">Explore selected work <ArrowDownRight size={17} /></a>
            <a className="text-link" href="https://github.com/AdityaKurella" target="_blank" rel="noreferrer"><Github size={17} /> GitHub profile <ArrowUpRight size={14} /></a>
          </div>
          <div className="hero-footnote"><span className="availability-dot" /> Open to AI automation internships & scoped projects</div>
        </div>

        <div className="hero-visual" aria-label="Illustrative automation workflow diagram">
          <div className="visual-topline"><span>WORKFLOW / 001</span><span>CONCEPT MAP <CircleDot size={11} /></span></div>
          <div className="visual-heading">From incoming signal<br />to completed action.</div>
          <div className="flow-board">
            <div className="flow-node trigger">
              <span className="node-icon"><Zap size={17} /></span>
              <span><b>TRIGGER</b><small>New enquiry</small></span>
              <span className="node-index">01</span>
            </div>
            <div className="flow-line"><i /></div>
            <div className="flow-node ai-node">
              <span className="node-icon"><Bot size={17} /></span>
              <span><b>AI PROCESS</b><small>Extract · classify</small></span>
              <span className="node-index">02</span>
            </div>
            <div className="flow-line"><i /></div>
            <div className="flow-node review-node">
              <span className="node-icon"><ShieldCheck size={17} /></span>
              <span><b>HUMAN REVIEW</b><small>Approve next step</small></span>
              <span className="node-index">03</span>
            </div>
            <div className="flow-line"><i /></div>
            <div className="flow-node action-node">
              <span className="node-icon"><Workflow size={17} /></span>
              <span><b>ACTION</b><small>Update · notify · log</small></span>
              <span className="node-index">04</span>
            </div>
          </div>
          <div className="visual-bottom"><span><Check size={13} /> EXPLICIT STATES</span><span><Check size={13} /> TRACEABLE ACTIONS</span><span><Check size={13} /> SAFE FAILURES</span></div>
          <div className="visual-sticker">LESS<br /><strong>BUSY</strong><br />WORK.</div>
        </div>
        <div className="hero-side-note">SYSTEMS THINKING / HUMAN-CENTRED AUTOMATION</div>
      </header>

      <div className="ticker">
        <div className="ticker-track">
          {["n8n", "POSTGRESQL", "JAVASCRIPT", "APIs & WEBHOOKS", "DOCKER", "AI INTEGRATIONS", "N8N", "POSTGRESQL", "JAVASCRIPT", "APIs & WEBHOOKS", "DOCKER", "AI INTEGRATIONS"].map((item, i) => <span key={i}>{item}<i>✳</i></span>)}
        </div>
      </div>

      <section id="work" className="work-section section-pad">
        <div className="section-heading">
          <div><SectionLabel>SELECTED PROJECTS / 2026</SectionLabel><h2>Built to solve<br /><em>actual problems.</em></h2></div>
          <p>Not concept slides. These are repository-backed builds, with their current implementation status and limitations stated clearly.</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article key={project.index} className={"project-card " + project.accent}>
              <div className="project-number">{project.index}</div>
              <div className="project-main">
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="proof-list">{project.proof.map((item) => <span key={item}><Check size={13} />{item}</span>)}</div>
                <div className="project-meta"><span className="status-pill">{project.status}</span><div className="stack-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
                <p className="project-caveat">{project.caveat}</p>
                <a className="project-link" href={project.href} target="_blank" rel="noreferrer">Explore repository <ArrowUpRight size={16} /></a>
              </div>
              <div className="project-art" aria-hidden="true">
                {project.accent === "blue" ? <div className="art-terminal"><div className="terminal-head"><i /><i /><i /><span>lead-pipeline.js</span></div><p><b>01</b> intakeLead(payload)</p><p><b>02</b> enrichCompany()</p><p><b>03</b> scoreFit(lead)</p><p><b>04</b> requestApproval()</p><p className="terminal-result">→ awaiting human decision_</p></div> :
                 project.accent === "orange" ? <div className="art-chat"><div className="chat-top"><MessageSquareText size={16}/> ORDER CONVERSATION</div><div className="chat-bubble">Hi! I’d like to place an order.</div><div className="chat-bubble reply">Sure — choose an item to begin.</div><div className="chat-order"><span>ORDER STATE</span><b>AWAITING CONFIRMATION</b></div></div> :
                 <div className="art-flow"><div className="mini-step">LEAD INTAKE</div><ArrowDownRight/><div className="mini-step">QUALIFY + DRAFT</div><ArrowDownRight/><div className="mini-step">HUMAN APPROVAL</div><ArrowDownRight/><div className="mini-step final-step">SEND + FOLLOW UP</div></div>}
              </div>
            </article>
          ))}
        </div>
        <div className="work-footer"><span>MORE CODE, WORKFLOWS & EXPERIMENTS</span><a href="https://github.com/AdityaKurella?tab=repositories" target="_blank" rel="noreferrer">Browse all repositories <ArrowUpRight size={15}/></a></div>
      </section>

      <section id="capabilities" className="capabilities-section section-pad">
        <div className="capabilities-intro">
          <SectionLabel>CAPABILITIES</SectionLabel>
          <h2>Automation is more<br />than connecting <em>nodes.</em></h2>
          <p>A useful system needs a clear purpose, predictable states, safe integrations and a way to recover when something goes wrong.</p>
          <div className="capability-mark"><Braces size={23}/><span>DESIGN<br/>FOR REAL<br/>OPERATIONS</span></div>
        </div>
        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, title, detail }, i) => (
            <div className="capability-item" key={title}><span className="capability-index">0{i + 1}</span><Icon size={24} strokeWidth={1.7}/><h3>{title}</h3><p>{detail}</p></div>
          ))}
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="section-heading process-heading"><div><SectionLabel>HOW I APPROACH A BUILD</SectionLabel><h2>Clear steps.<br /><em>Less guesswork.</em></h2></div><Layers3 size={48} strokeWidth={1} /></div>
        <div className="process-grid">
          {process.map((step) => <div className="process-item" key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></div>)}
        </div>
      </section>

      <section id="about" className="about-section section-pad">
        <div className="about-left"><SectionLabel>THE PERSON BEHIND THE WORK</SectionLabel><h2>Curious mind.<br /><em>Builder’s mindset.</em></h2><div className="about-orbit"><span>ECE</span><span>+</span><span>AUTOMATION</span></div></div>
        <div className="about-right">
          <p className="about-lead">I’m Aditya Kurella, a B.Tech Electronics and Communication Engineering student at Sasi Institute of Technology & Engineering.</p>
          <p>I spend my time building systems with n8n, APIs, JavaScript and PostgreSQL. I’m interested in the space where software meets real business operations: messy inputs, repeatable processes, human decisions and the details that keep a workflow dependable.</p>
          <p>I’m currently looking for opportunities to work with teams building automation products and internal tools, where I can contribute, learn from production systems and improve my engineering depth.</p>
          <div className="skill-cloud">{stack.map((item) => <span key={item}>{item}</span>)}</div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-inner">
          <div><SectionLabel>HAVE A PROCESS IN MIND?</SectionLabel><h2>Let’s turn the<br /><em>repetitive into reliable.</em></h2><p>Open to AI automation developer internships, collaborative builds and well-scoped projects.</p></div>
          <div className="contact-actions">
            <a href="mailto:shivaaditya227@gmail.com" className="contact-button">Start a conversation <ArrowUpRight size={18}/></a>
            <a href="https://www.linkedin.com/in/aditya-kurella/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a>
            <a href="https://github.com/AdityaKurella" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a className="wordmark" href="#top"><span className="wordmark-icon">a<span>.</span></span><span>ADITYA KURELLA</span></a>
        <span>AI AUTOMATION DEVELOPER</span>
        <span>© {new Date().getFullYear()} · BUILT WITH INTENTION</span>
      </footer>
    </main>
  );
}
