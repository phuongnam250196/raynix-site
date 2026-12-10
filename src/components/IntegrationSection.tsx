import type { Dictionary } from "@/i18n/types";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./motion/Reveal";
import { DicomPipelineDiagram } from "./DicomPipelineDiagram";
import { IntegrationBridgeCard } from "./IntegrationBridgeCard";

interface IntegrationSectionProps {
  dict: Dictionary["integration"];
}

export function IntegrationSection({ dict }: IntegrationSectionProps) {
  return (
    <section
      id="integration"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#111215] border-b border-[#252A36]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        <SectionHeader
          index="04"
          eyebrow={dict.eyebrow}
          title={dict.title}
          titleAccent={dict.titleAccent}
          subtitle={dict.subtitle}
        />

        {/* Band 1: Visual Left + Editorial Spec Sheet Right (DICOM & PACS) */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12 items-center">
            <DicomPipelineDiagram
              aeTitleLabel={dict.dicom.aeTitleLabel}
              aeStatus={dict.dicom.aeStatus}
            />

            <div className="space-y-5">
              <div className="font-mono text-sm text-[#7C9CE6]">
                {dict.dicom.badge}
              </div>

              <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-[#E8EEF8]">
                {dict.dicom.title}
              </h3>

              <p className="text-base text-[#9AA5B8] leading-relaxed">
                {dict.dicom.description}
              </p>

              <ol className="divide-y divide-[#252A36] border-t border-b border-[#252A36]">
                {dict.dicom.points.map((pt, idx) => (
                  <li
                    key={pt}
                    className="py-3.5 flex items-baseline gap-4 text-[15px] text-[#E8EEF8]"
                  >
                    <span className="font-mono text-sm font-semibold text-[#88A8F2] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>

        <div
          aria-hidden="true"
          className="h-px bg-gradient-to-r from-transparent via-[#31394D] to-transparent"
        />

        {/* Band 2 (Reversed): Editorial Spec Sheet Left + Visual Right (raynix:// PMS Bridge) */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-12 items-center">
            <div className="space-y-5 order-2 lg:order-1">
              <div className="font-mono text-sm text-[#7C9CE6]">
                {dict.bridge.badge}
              </div>

              <h3 className="text-xl sm:text-3xl font-bold tracking-tight text-[#E8EEF8]">
                {dict.bridge.title}
              </h3>

              <p className="text-base text-[#9AA5B8] leading-relaxed">
                {dict.bridge.description}
              </p>

              <ol className="divide-y divide-[#252A36] border-t border-b border-[#252A36]">
                {dict.bridge.points.map((pt, idx) => (
                  <li
                    key={pt}
                    className="py-3.5 flex items-baseline gap-4 text-[15px] text-[#E8EEF8]"
                  >
                    <span className="font-mono text-sm font-semibold text-[#88A8F2] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="order-1 lg:order-2">
              <IntegrationBridgeCard
                uriLabel={dict.bridge.uriLabel}
                copyLabel={dict.bridge.copyLabel}
                copiedLabel={dict.bridge.copiedLabel}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
