export const identity = {
  name: "Aditya Kurella",
  initials: "AK",
  title: "AI Automation Developer",
  education: "B.Tech Electronics and Communication Engineering",
  college: "Sasi Institute of Technology & Engineering",
  location: "Andhra Pradesh, India",
  email: "shivaaditya227@gmail.com",
  github: "https://github.com/AdityaKurella",
  linkedin: "https://www.linkedin.com/in/aditya-kurella/",
};

export interface PipelineStage {
  id: string;
  step: string;
  label: string;
  sublabel: string;
  accent: "cobalt" | "sage" | "coral";
  guarantee: string;
  mechanism: string;
  exampleArtifact: string;
}

export const heroPipelineStages: PipelineStage[] = [
  {
    id: "trigger",
    step: "01",
    label: "Trigger",
    sublabel: "Webhook / Cron Intake",
    accent: "cobalt",
    guarantee: "Fail-closed intake & deduplication",
    mechanism:
      "Verify HMAC-SHA256 signatures on raw request bytes or validate RFC syntax before persisting events to PostgreSQL.",
    exampleArtifact: "POST /webhook/leads · X-Hub-Signature-256",
  },
  {
    id: "data",
    step: "02",
    label: "Data Processing",
    sublabel: "PostgreSQL State Machine",
    accent: "sage",
    guarantee: "Atomic state transitions & lock fencing",
    mechanism:
      "Claim tasks with FOR UPDATE SKIP LOCKED inside PL/pgSQL functions so concurrent workers never double-process a lead or order.",
    exampleArtifact: "fn_claim_pipeline_tasks() · 15 tables",
  },
  {
    id: "ai",
    step: "03",
    label: "AI Intelligence",
    sublabel: "Scoring & Draft Synthesis",
    accent: "cobalt",
    guarantee: "Explainable output with rule boundaries",
    mechanism:
      "Combine deterministic validation with LLM classification, six-dimension scoring, or context-aware response drafting.",
    exampleArtifact: "6-Dimension Rubric (0-100) · Gemini / Groq",
  },
  {
    id: "review",
    step: "04",
    label: "Human Review",
    sublabel: "Approval Gate",
    accent: "coral",
    guarantee: "No unreviewed external dispatch",
    mechanism:
      "Consequential actions pause behind single-use SHA-256 approval tokens (72h TTL) or explicit customer confirmation keys.",
    exampleArtifact: "SHA-256 token · CONFIRM:<cart_version>",
  },
  {
    id: "action",
    step: "05",
    label: "Automated Action",
    sublabel: "Outbox & Recovery",
    accent: "sage",
    guarantee: "At-least-once delivery & stale-lease recovery",
    mechanism:
      "Dispatch via a durable notification_outbox with retry backoff, credential-redacting error logs, and scheduled orphan recovery.",
    exampleArtifact: "notification_outbox · WF-10 reconciliation",
  },
];

export const scoringDimensions = [
  { name: "ICP Fit", max: 25, sample: 23, note: "Target industry & workflow match" },
  { name: "Company Size", max: 20, sample: 18, note: "Operational volume indicator" },
  { name: "Persona Seniority", max: 20, sample: 19, note: "Decision-maker authority" },
  { name: "Tech Stack Modernity", max: 15, sample: 14, note: "API & integration readiness" },
  { name: "Growth Signals", max: 10, sample: 10, note: "Hiring or expansion signals" },
  { name: "Strategic Need", max: 10, sample: 10, note: "Stated pain-point alignment" },
];

export const leadSuiteWorkflows = [
  { id: "WF-01", title: "Inbound Lead Intake", nodes: 6, role: "RFC syntax validation & advisory-locked ingestion" },
  { id: "WF-01-DISP", title: "Queue Claim Worker", nodes: 6, role: "1-min poller using FOR UPDATE SKIP LOCKED" },
  { id: "WF-02", title: "Account Enrichment", nodes: 4, role: "Firmographic & technographic signal synthesis" },
  { id: "WF-03", title: "AI Qualification", nodes: 6, role: "6-dimension scoring with ≥70 threshold gate" },
  { id: "WF-04", title: "Outreach Drafting", nodes: 5, role: "Copywriting + 64-char token minting (SHA-256)" },
  { id: "WF-05", title: "Approval & Delivery", nodes: 12, role: "HTML review portal, decision lock & dry-run send" },
  { id: "WF-06", title: "Replies & Bounces", nodes: 7, role: "Reply intent classifier & RFC 3464 bounce suppression" },
  { id: "WF-07", title: "Follow-up Engine", nodes: 4, role: "Hourly multi-touch sequence scheduler" },
  { id: "WF-08", title: "Error Handler", nodes: 3, role: "Dead-letter logging with credential redaction" },
  { id: "WF-09", title: "Weekly Analytics", nodes: 4, role: "Funnel metrics separating events vs unique leads" },
  { id: "WF-10", title: "Reconciliation", nodes: 7, role: "5-min stale worker lease & orphan recovery" },
];

export const bakeryWorkflows = [
  { code: "A", title: "Webhook Verification", method: "GET", nodes: 6, summary: "Meta challenge handshake via META_VERIFY_TOKEN" },
  { code: "B", title: "Incoming Intake", method: "POST", nodes: 11, summary: "Timing-safe HMAC-SHA256 raw-body check before 200 ACK" },
  { code: "C", title: "Conversation Engine", method: "SUB", nodes: 12, summary: "Rule-first parser + advisory LLM → fn_handle_inbound()" },
  { code: "D", title: "Outbox & Staff API", method: "DISPATCH", nodes: 16, summary: "SKIP LOCKED outbox sender, retry backoff & staff status updates" },
  { code: "E", title: "Maintenance Loop", method: "CRON 5m", nodes: 11, summary: "Expire carts, replay stale events & enforce retention" },
  { code: "F", title: "Error Handler", method: "ERROR", nodes: 6, summary: "Classify, redact secrets, write error_log & alert" },
];

export const lmsWorkflows = [
  {
    index: "01",
    file: "01-lead-capture-qualification-draft.json",
    title: "Lead Capture, Qualification & Draft",
    nodes: 33,
    summary: "Accepts and normalizes inbound leads, runs Gemini qualification, drafts outreach, and writes to Google Sheets.",
  },
  {
    index: "02",
    file: "02-human-approval-verified-send.json",
    title: "Human Approval & Verified Send",
    nodes: 12,
    summary: "Validates explicit reviewer approval action before sending the drafted message via Gmail.",
  },
  {
    index: "03",
    file: "03-automated-follow-up-engine.json",
    title: "Automated Follow-Up Engine",
    nodes: 12,
    summary: "Periodically queries eligible leads in Google Sheets, drafts follow-up copy, sends, and updates status.",
  },
  {
    index: "04",
    file: "04-reply-detection-status-management.json",
    title: "Reply Detection & Status Management",
    nodes: 12,
    summary: "Monitors Gmail replies and updates lead lifecycle statuses to stop further follow-ups.",
  },
];

export interface ExpertiseGroup {
  number: string;
  title: string;
  tagline: string;
  accent: "cobalt" | "coral" | "sage";
  items: { name: string; detail: string }[];
}

export const expertiseGroups: ExpertiseGroup[] = [
  {
    number: "01",
    title: "Workflow Engineering",
    tagline: "Deterministic orchestration built for retries, concurrency, and failure visibility.",
    accent: "cobalt",
    items: [
      { name: "n8n", detail: "Multi-workflow sub-executions, Code nodes, and isolated external runners" },
      { name: "Workflow orchestration", detail: "Modular intake, worker queues, and lifecycle state routing" },
      { name: "Webhooks", detail: "Raw-body HMAC verification, challenge handshakes, and durable acks" },
      { name: "Scheduled automations", detail: "Cron pollers for queue claiming, follow-ups, and maintenance" },
      { name: "Error handling", detail: "Global dead-letter triggers with credential and token redaction" },
      { name: "Retry mechanisms", detail: "Exponential backoff, stale-lease recovery, and replay functions" },
    ],
  },
  {
    number: "02",
    title: "AI Integration",
    tagline: "LLMs constrained inside structured boundaries with explicit verification.",
    accent: "coral",
    items: [
      { name: "Gemini API", detail: "Structured qualification, intent extraction, and personalized drafting" },
      { name: "Groq", detail: "Low-latency inference options for fast classification steps" },
      { name: "LLM-based classification", detail: "Reply sentiment routing and fallback intent parsing behind rules" },
      { name: "AI-assisted response generation", detail: "Context-grounded email and message drafting with strict formatting" },
      { name: "Human-in-the-loop systems", detail: "SHA-256 approval gates and confirmation guards before external action" },
    ],
  },
  {
    number: "03",
    title: "Backend & Data",
    tagline: "PostgreSQL serving as the single source of truth for state, pricing, and queues.",
    accent: "sage",
    items: [
      { name: "PostgreSQL", detail: "Normalized relational schemas, constraints, and pgcrypto hashing" },
      { name: "Database design", detail: "Compound keys, immutable terminal states, and audit tables" },
      { name: "SQL", detail: "Analytical funnel views, migrations, and smoke-tested schemas" },
      { name: "Transactional functions", detail: "PL/pgSQL procedures ensuring atomic cart and lead transitions" },
      { name: "Queue processing", detail: "FOR UPDATE SKIP LOCKED claiming and notification outbox tables" },
      { name: "Data validation", detail: "RFC email checks, integer minor-unit pricing, and payload guards" },
    ],
  },
  {
    number: "04",
    title: "Integrations",
    tagline: "Connecting messaging, mail, spreadsheets, and containerized runtimes.",
    accent: "cobalt",
    items: [
      { name: "REST APIs", detail: "Custom HTTP integrations, header auth, and error classification" },
      { name: "Google Sheets API", detail: "Operational lead state tracking and structured row updates" },
      { name: "Gmail API", detail: "Approved outbound sending and inbound reply/thread monitoring" },
      { name: "WhatsApp Cloud API", detail: "Webhook verification, interactive flows, and template rules" },
      { name: "Docker", detail: "Pinned multi-container stacks (n8n, runners, PostgreSQL 16)" },
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Understand the operational problem",
    description:
      "Start from the concrete operational bottleneck, such as dropped leads, manual order transcription, or uncoordinated follow-ups, and define business invariants before picking nodes.",
    artifact: "Operational Constraints & Invariants",
  },
  {
    step: "02",
    title: "Map the process and identify edge cases",
    description:
      "Trace duplicate webhooks, partial API failures, expired 24-hour messaging windows, stale approvals, and race conditions across concurrent triggers.",
    artifact: "State Diagram & Failure Matrix",
  },
  {
    step: "03",
    title: "Design the automation architecture",
    description:
      "Separate intake, state persistence, AI judgment, and outbound dispatch so a third-party outage preserves core records and prevents duplicate actions.",
    artifact: "Modular Workflow & Schema Blueprint",
  },
  {
    step: "04",
    title: "Implement integrations and business logic",
    description:
      "Build modular n8n workflows backed by PostgreSQL stored procedures, strict input validation, and explicit human-review gates for high-impact sends.",
    artifact: "n8n Exports + PL/pgSQL Procedures",
  },
  {
    step: "05",
    title: "Test failure scenarios and reliability",
    description:
      "Write unit assertions for Code nodes, SQL smoke tests, and dry-run end-to-end simulations covering invalid payloads, retries, and lease expirations.",
    artifact: "Unit Assertions, SQL Smoke & Dry-Run Logs",
  },
  {
    step: "06",
    title: "Document and hand over the system",
    description:
      "Deliver clear environment templates, credential setup guides, recovery runbooks, and explicit limitation notes so teams know what is live versus simulated.",
    artifact: "Architecture Docs & Recovery Runbook",
  },
];
