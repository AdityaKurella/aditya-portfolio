import Image from "next/image";
import { identity } from "@/data/portfolio";

export default function HeroPortraitFrame() {
  return (
    <div
      className="relative w-full overflow-hidden border-b border-rule-strong bg-linen"
      aria-label="Aditya Kurella full-width editorial portfolio cover"
    >
      {/* Top edge micro-header across full width */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted sm:px-8 sm:text-[11px]">
        <span>{identity.name}</span>
        <span className="hidden text-cobalt sm:inline">&amp;</span>
        <span>{identity.title}</span>
        <span className="hidden text-ink-subtle md:inline">
          {identity.location}
        </span>
      </div>

      {/* Full-width layered cover canvas */}
      <div className="relative flex h-[44vh] min-h-[300px] max-h-[520px] w-full items-end justify-center overflow-hidden border-t border-rule bg-linen sm:h-[54vh] sm:min-h-[380px] lg:h-[60vh] lg:min-h-[440px]">
        {/* Full-bleed edge-to-edge PORTFOLIO typography behind cutout */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-[54%] select-none items-center justify-center px-2 sm:px-4"
        >
          <span className="block w-full text-center font-sans text-[17.2vw] font-black leading-[0.82] tracking-[-0.06em] text-cobalt 2xl:text-[240px]">
            PORTFOLIO
          </span>
        </div>

        {/* Right-side factual engineering tag echoing Image 2's right badge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-[54%] z-0 hidden border border-ink/25 bg-ivory/95 px-3 py-2 font-mono text-[11px] font-semibold uppercase leading-tight tracking-[0.14em] text-ink sm:right-8 sm:block lg:right-14"
        >
          <span className="block text-base font-bold tracking-tight text-cobalt">
            n8n · PG16
          </span>
          <span className="block text-[10px] text-ink-subtle">
            AI Workflow Systems
          </span>
        </div>

        {/* Foreground portrait cutout overlapping giant PORTFOLIO lettering */}
        <div className="relative z-10 h-[94%] w-[82vw] max-w-[460px] sm:w-[56vw] sm:max-w-[500px] lg:max-w-[520px]">
          <Image
            src="/images/aditya-cutout.png"
            alt="Aditya Kurella, AI Automation Developer"
            fill
            priority
            sizes="(max-width: 640px) 85vw, 520px"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </div>
  );
}
