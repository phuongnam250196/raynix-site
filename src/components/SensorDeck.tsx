"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CaretDown, Cpu } from "@phosphor-icons/react";
import type { Dictionary } from "@/i18n/types";

interface SensorDeckProps {
  dict: Dictionary["sensors"];
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];

function SensorSilhouetteSvg({
  sensorId,
  active,
}: {
  sensorId: string;
  active: boolean;
}) {
  const isCompact = sensorId === "raynix-1";
  const isWide = sensorId === "raynix-2";
  const isUltraFine = sensorId === "raynix-e13";

  const width = isWide ? 116 : isCompact ? 84 : 98;
  const height = isWide ? 142 : isCompact ? 116 : 128;

  return (
    <svg
      viewBox="0 0 160 180"
      className="w-24 xl:w-32 h-auto shrink-0"
      aria-hidden="true"
    >
      <path
        d="M80 154 L80 176"
        stroke={active ? "#7C9CE6" : "#445170"}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect
        x="71"
        y="138"
        width="18"
        height="18"
        rx="4"
        fill="#1D2025"
        stroke="#31394D"
        strokeWidth="1.2"
      />
      <rect
        x={(160 - width) / 2}
        y={(150 - height) / 2}
        width={width}
        height={height}
        rx="18"
        fill={active ? "#122252" : "#16181C"}
        stroke={active ? "#7C9CE6" : "#31394D"}
        strokeWidth="1.6"
      />
      <rect
        x={(160 - width) / 2 + 11}
        y={(150 - height) / 2 + 11}
        width={width - 22}
        height={height - 22}
        rx="10"
        fill="#08090B"
        stroke={isUltraFine && active ? "#10B981" : "#252A36"}
        strokeWidth="1"
        strokeDasharray={isUltraFine ? "3 2" : undefined}
      />
      <circle
        cx="80"
        cy="75"
        r="5"
        fill={active ? "#88A8F2" : "#445170"}
        opacity="0.7"
      />
    </svg>
  );
}

export function SensorDeck({ dict }: SensorDeckProps) {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <>
      {/* Desktop Horizontal Expanding Machined Hardware Blades */}
      <div className="hidden lg:flex h-[420px] gap-3">
        {dict.items.map((sensor, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={sensor.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              aria-expanded={isActive}
              className={`group relative min-w-0 text-left rounded-[1.5rem] p-1.5 border transition-[flex-grow,background-color,border-color] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C9CE6] ${
                isActive
                  ? "flex-[2.45] bg-white/[0.04] border-[#4262B8]/70"
                  : "flex-[0.95] bg-white/[0.02] border-[#252A36] hover:border-[#31394D]"
              }`}
            >
              <div
                className={`h-full rounded-[calc(1.5rem-6px)] p-5 flex flex-col justify-between transition-colors duration-300 ${
                  isActive
                    ? "bg-[#111522] border border-[#31394D] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    : "bg-[#14161B] border border-[#252A36]"
                }`}
              >
                <div className="flex items-start justify-between gap-2 min-w-0">
                  <div className="space-y-1 min-w-0">
                    <span className="font-mono text-sm text-[#7C9CE6] block truncate">
                      0{idx + 1} · {sensor.size}
                    </span>
                    <div className="flex items-center gap-2 min-w-0">
                      <h3 className="text-lg font-bold text-[#E8EEF8] truncate">
                        {sensor.name}
                      </h3>
                      {sensor.badge && isActive && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#122252] border border-[#4262B8] font-mono text-sm text-[#9BB5F5] shrink-0">
                          {sensor.badge}
                        </span>
                      )}
                    </div>
                  </div>
                  <Cpu
                    size={18}
                    className={`shrink-0 ${
                      isActive ? "text-[#88A8F2]" : "text-[#6A758A]"
                    }`}
                  />
                </div>

                {isActive ? (
                  <motion.div
                    key={`${sensor.id}-expanded`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    className="flex items-center justify-between gap-5 py-2 min-w-0"
                  >
                    <SensorSilhouetteSvg sensorId={sensor.id} active />
                    <div className="flex-1 space-y-3 min-w-0">
                      <p className="text-[15px] text-[#E8EEF8] leading-relaxed">
                        {sensor.application}
                      </p>
                      <div className="grid grid-cols-2 gap-3 pt-2.5 border-t border-[#252A36] font-mono text-sm">
                        <div className="min-w-0">
                          <div className="text-sm text-[#6A758A] truncate">
                            {dict.tableHeaders.pixelPitch}
                          </div>
                          <div className="text-[#88A8F2] font-semibold mt-0.5 truncate">
                            {sensor.pixelPitch}
                          </div>
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm text-[#6A758A] truncate">
                            {dict.tableHeaders.transport}
                          </div>
                          <div className="text-[#E8EEF8] mt-0.5 truncate">
                            {sensor.transport}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${sensor.id}-collapsed`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.72 }}
                    transition={{ duration: 0.2 }}
                    className="my-auto flex flex-col items-center justify-center group-hover:opacity-100"
                  >
                    <SensorSilhouetteSvg sensorId={sensor.id} active={false} />
                  </motion.div>
                )}

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#252A36] font-mono text-sm min-w-0">
                  <span className="text-[#9AA5B8] shrink-0">
                    {sensor.pixelPitch}
                  </span>
                  <span className="text-[#6A758A] truncate">
                    {sensor.transport}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile Clean Expandable Sensor Cards */}
      <div className="lg:hidden space-y-3">
        {dict.items.map((sensor, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div key={sensor.id} className="double-bezel-outer">
              <div className="double-bezel-inner p-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev === idx ? -1 : idx))
                  }
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-[#7C9CE6]">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="text-base font-bold text-[#E8EEF8]">
                        {sensor.name}
                      </div>
                      <div className="font-mono text-sm text-[#9AA5B8]">
                        {sensor.size} · {sensor.pixelPitch}
                      </div>
                    </div>
                  </div>
                  <CaretDown
                    size={16}
                    className={`text-[#9AA5B8] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#88A8F2]" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-4 pt-3 border-t border-[#252A36] space-y-2 text-sm text-[#9AA5B8]">
                      <p className="text-[#E8EEF8] leading-relaxed text-[15px]">
                        {sensor.application}
                      </p>
                      <div className="font-mono text-sm text-[#88A8F2]">
                        {dict.tableHeaders.transport}: {sensor.transport}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
