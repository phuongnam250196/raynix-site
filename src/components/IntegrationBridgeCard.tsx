"use client";

import { useState } from "react";
import { Check, Copy, TerminalWindow } from "@phosphor-icons/react";

interface IntegrationBridgeCardProps {
  uriLabel: string;
  copyLabel: string;
  copiedLabel: string;
}

const SAMPLE_URI =
  "raynix://open?patientId=BN-2048&lastName=Nguyen&firstName=Khoa&tooth=46&acquire=1";

export function IntegrationBridgeCard({
  uriLabel,
  copyLabel,
  copiedLabel,
}: IntegrationBridgeCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_URI);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="double-bezel-outer">
      <div className="double-bezel-inner p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-sm font-mono text-[#9AA5B8]">
            <TerminalWindow size={16} className="text-[#7C9CE6]" />
            <span>{uriLabel}</span>
          </span>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#141B30] hover:bg-[#1C2747] active:scale-[0.97] border border-[#31394D] font-mono text-sm text-[#E8EEF8] transition-[transform,background-color,border-color] duration-200"
          >
            {copied ? (
              <>
                <Check size={14} className="text-[#10B981]" />
                <span className="text-[#10B981]">{copiedLabel}</span>
              </>
            ) : (
              <>
                <Copy size={14} className="text-[#7C9CE6]" />
                <span>{copyLabel}</span>
              </>
            )}
          </button>
        </div>

        <div className="rounded-2xl bg-[#08090B] border border-[#252A36] p-4 space-y-3">
          <code className="block font-mono text-sm text-[#88A8F2] break-all leading-relaxed">
            {SAMPLE_URI}
          </code>

          <div className="pt-3 border-t border-[#252A36] grid grid-cols-3 gap-2 font-mono text-sm">
            <div className="rounded-xl bg-[#111215] px-3 py-2 border border-[#252A36]">
              <div className="text-sm text-[#6A758A]">ID</div>
              <div className="text-[#E8EEF8]">BN-2048</div>
            </div>
            <div className="rounded-xl bg-[#111215] px-3 py-2 border border-[#252A36]">
              <div className="text-sm text-[#6A758A]">FDI</div>
              <div className="text-[#E8EEF8]">#46</div>
            </div>
            <div className="rounded-xl bg-[#111215] px-3 py-2 border border-[#252A36]">
              <div className="text-sm text-[#6A758A]">IPC</div>
              <div className="text-[#10B981]">NamedPipe</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
