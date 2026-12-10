"use client";

interface MarqueeStripProps {
  items: Array<{ value: string; label: string }>;
}

export function MarqueeStrip({ items }: MarqueeStripProps) {
  const extended = [...items, ...items, ...items, ...items];

  return (
    <div className="relative w-full overflow-hidden border-t border-b border-[#252A36] bg-[#0B0D11] py-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-24 z-10 bg-gradient-to-r from-[#0B0D11] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-24 z-10 bg-gradient-to-l from-[#0B0D11] to-transparent"
      />

      <div className="flex w-max animate-marquee">
        {extended.map((item, idx) => (
          <div
            key={`${item.value}-${idx}`}
            className="flex items-center gap-3 px-6 sm:px-8 border-r border-[#252A36] shrink-0"
          >
            <span className="font-mono text-sm font-semibold text-[#88A8F2]">
              {item.value}
            </span>
            <span className="text-sm text-[#9AA5B8] whitespace-nowrap">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
