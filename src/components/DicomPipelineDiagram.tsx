"use client";

import { motion } from "framer-motion";
import { Database, HardDrives } from "@phosphor-icons/react";

interface DicomPipelineDiagramProps {
  aeTitleLabel: string;
  aeStatus: string;
}

export function DicomPipelineDiagram({
  aeTitleLabel,
  aeStatus,
}: DicomPipelineDiagramProps) {
  return (
    <div className="double-bezel-outer">
      <div className="double-bezel-inner p-6 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-sm text-[#9AA5B8]">
            {aeTitleLabel}
          </span>
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 font-mono text-sm text-[#10B981]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            {aeStatus}
          </span>
        </div>

        {/* Animated Signal Pipeline */}
        <div className="relative rounded-2xl bg-[#08090B] border border-[#252A36] p-5">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div className="rounded-xl bg-[#141B30] border border-[#31394D] p-3.5 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-sm text-[#88A8F2]">
                <Database size={16} />
                <span>RAYNIX_WS</span>
              </div>
              <div className="font-mono text-sm text-[#9AA5B8]">
                16-bit Little-Endian
              </div>
            </div>

            <div className="relative w-14 sm:w-20 h-6 flex items-center justify-center overflow-hidden">
              <div className="w-full h-[1.5px] bg-[#31394D]" />
              <motion.div
                aria-hidden="true"
                initial={{ x: -32, opacity: 0 }}
                animate={{ x: 32, opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 2.1,
                  repeat: Infinity,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="absolute w-5 h-1.5 rounded-full bg-[#7C9CE6]"
              />
            </div>

            <div className="rounded-xl bg-[#111215] border border-[#31394D] p-3.5 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-sm text-[#10B981]">
                <HardDrives size={16} />
                <span>PACS_ARCHIVE</span>
              </div>
              <div className="font-mono text-sm text-[#9AA5B8]">
                Port 104 · C-STORE
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#252A36] flex flex-wrap items-center justify-between gap-2 font-mono text-sm text-[#6A758A]">
            <span>UID: 1.2.840.10008.5.1.4.1.1.1.3</span>
            <span className="text-[#88A8F2]">Lossless 16-bit</span>
          </div>
        </div>
      </div>
    </div>
  );
}
