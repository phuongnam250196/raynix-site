import {
  ArrowUpRight,
  ShieldCheck,
  SlidersHorizontal,
} from "@phosphor-icons/react/ssr";
import type { Dictionary } from "@/i18n/types";
import { Reveal } from "./motion/Reveal";
import { MagneticButton } from "./motion/MagneticButton";
import { HeroWorkstationPreview } from "./HeroWorkstationPreview";
import { MarqueeStrip } from "./MarqueeStrip";

interface HeroSectionProps {
  dict: Dictionary;
}

export function HeroSection({ dict }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#252A36] bg-[#111215] pt-28 sm:pt-36">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full bg-[#122252]/32 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
        {/* Centered Wide Editorial Header */}
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <Reveal delay={0.04} y={14}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#141B30] border border-[#31394D] text-sm font-medium text-[#88A8F2]">
              <ShieldCheck size={16} weight="duotone" className="text-[#7C9CE6]" />
              <span>{dict.hero.badge}</span>
            </div>
          </Reveal>

          <Reveal delay={0.09} y={18}>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.65rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#E8EEF8]">
              {dict.hero.title}
            </h1>
          </Reveal>

          <Reveal delay={0.14} y={16}>
            <p className="text-base sm:text-lg text-[#9AA5B8] leading-relaxed max-w-[64ch] mx-auto">
              {dict.hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.2} y={14}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-1">
              <MagneticButton>
                <a
                  href="#consultation"
                  className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#122252] hover:bg-[#1A306E] active:scale-[0.97] border border-[#4262B8] text-sm sm:text-[15px] font-semibold text-[#E8EEF8] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
                >
                  <span>{dict.hero.primaryCta}</span>
                  <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                    <ArrowUpRight size={16} weight="bold" />
                  </span>
                </a>
              </MagneticButton>

              <a
                href="#imaging-lab"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#16181C]/90 hover:bg-[#1D2025] active:scale-[0.98] border border-[#31394D] text-sm sm:text-[15px] font-medium text-[#E8EEF8] transition-[transform,background-color,border-color] duration-200"
              >
                <SlidersHorizontal size={17} className="text-[#7C9CE6]" />
                <span>{dict.hero.secondaryCta}</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Full-Width Scroll-Tilting Workstation Stage */}
        <div className="mt-12 sm:mt-16">
          <HeroWorkstationPreview
            preview={dict.hero.preview}
            patientRows={dict.workflow.patientMock.rows}
            reportMock={dict.workflow.reportMock}
          />
        </div>
      </div>

      <MarqueeStrip items={dict.hero.metrics} />
    </section>
  );
}
