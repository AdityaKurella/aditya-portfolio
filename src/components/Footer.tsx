import Link from "next/link";
import { identity } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-paper py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-ink-subtle sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3">
          <span className="font-mono font-semibold text-ink">
            {identity.initials}
          </span>
          <span>·</span>
          <span>
            © {new Date().getFullYear()} {identity.name}. {identity.title}.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.12em]">
          <a href="#home" className="transition-colors hover:text-cobalt">
            Top
          </a>
          <a href="#projects" className="transition-colors hover:text-cobalt">
            Projects
          </a>
          <a href="#expertise" className="transition-colors hover:text-cobalt">
            Expertise
          </a>
          <a href="#about" className="transition-colors hover:text-cobalt">
            About
          </a>
          <a href="#contact" className="transition-colors hover:text-cobalt">
            Contact
          </a>
          <span className="text-rule-strong" aria-hidden="true">
            |
          </span>
          <Link href="/privacy" className="transition-colors hover:text-cobalt">
            Privacy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-cobalt">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
