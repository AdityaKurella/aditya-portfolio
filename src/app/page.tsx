import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProcessSection from "@/components/ProcessSection";

const systemCapabilitiesStrip = [
  "n8n 2.22.6 Orchestration",
  "PostgreSQL 16 State Machines",
  "FOR UPDATE SKIP LOCKED Queues",
  "SHA-256 Human Approval Gates",
  "WhatsApp Cloud API + HMAC",
  "Gemini & Groq Workflows",
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-cobalt focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-paper"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />

        {/* Architectural Spec Strip */}
        <div className="border-b border-rule bg-linen/70">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-5 py-3.5 sm:px-8">
            {systemCapabilitiesStrip.map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <FeaturedProjects />
        <ExpertiseSection />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
