import { Reveal } from "@/components/motion/Reveal";

export interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  titleAccent?: string;
  subtitle: string;
}

/** Centered section header shared across landing sections. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  titleAccent,
  subtitle,
}: SectionHeaderProps) {
  return (
    <Reveal>
      <div className="max-w-4xl mx-auto text-center space-y-3.5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111215] border border-[#252A36] text-sm">
          <span className="font-mono font-semibold text-[#88A8F2]">{index}</span>
          <span className="text-[#252A36]">·</span>
          <span className="text-[#9AA5B8]">{eyebrow}</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#E8EEF8] leading-[1.15] text-balance">
          {title}
          {titleAccent ? (
            <>
              {" "}
              <span className="text-[#88A8F2]">{titleAccent}</span>
            </>
          ) : null}
        </h2>

        <p className="text-base text-[#9AA5B8] leading-relaxed max-w-3xl mx-auto text-pretty">
          {subtitle}
        </p>
      </div>
    </Reveal>
  );
}
