import { ShieldCheck, Sliders, Usb } from "@phosphor-icons/react/ssr";
import type { Dictionary } from "@/i18n/types";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./motion/Reveal";
import { SensorDeck } from "./SensorDeck";

interface SensorsSectionProps {
  dict: Dictionary["sensors"];
}

export function SensorsSection({ dict }: SensorsSectionProps) {
  const capabilityIcons = [
    <Usb key="usb" size={20} weight="duotone" className="text-[#7C9CE6]" />,
    <ShieldCheck key="shield" size={20} weight="duotone" className="text-[#10B981]" />,
    <Sliders key="sliders" size={20} weight="duotone" className="text-[#7C9CE6]" />,
  ];

  return (
    <section
      id="sensors"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#08090B] border-b border-[#252A36]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          index="03"
          eyebrow={dict.eyebrow}
          title={dict.title}
          titleAccent={dict.titleAccent}
          subtitle={dict.subtitle}
        />

        <Reveal delay={0.08}>
          <SensorDeck dict={dict} />
        </Reveal>

        <Reveal delay={0.12}>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#252A36] border-t border-b border-[#252A36] bg-[#111215]/70 rounded-2xl overflow-hidden">
            {dict.capabilities.map((cap, index) => (
              <div key={cap.title} className="p-6 space-y-2">
                <div className="flex items-center gap-2.5">
                  {capabilityIcons[index]}
                  <h3 className="text-base font-semibold text-[#E8EEF8]">
                    {cap.title}
                  </h3>
                </div>
                <p className="text-[15px] text-[#9AA5B8] leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
