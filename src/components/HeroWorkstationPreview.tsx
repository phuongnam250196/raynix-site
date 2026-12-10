"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  Camera,
  FilePdf,
  GridFour,
  Ruler,
  SlidersHorizontal,
  Users,
  Waveform,
} from "@phosphor-icons/react";
import type { Dictionary } from "@/i18n/types";

interface HeroWorkstationPreviewProps {
  preview: Dictionary["hero"]["preview"];
  patientRows: Dictionary["workflow"]["patientMock"]["rows"];
  reportMock: Dictionary["workflow"]["reportMock"];
}

type PresetItem = {
  id: string;
  label: string;
  wl: string;
  histogram: number[];
  svgFilterStyle: string;
};

const PRESETS: PresetItem[] = [
  {
    id: "endo",
    label: "Endo",
    wl: "WL 28400 / WW 36200",
    histogram: [
      14, 22, 34, 48, 66, 78, 92, 95, 81, 68, 54, 46, 58, 72, 85, 70, 52, 36,
      26, 18, 28, 42, 54, 38,
    ],
    svgFilterStyle: "contrast(1.18) brightness(1.03)",
  },
  {
    id: "perio",
    label: "Perio",
    wl: "WL 30120 / WW 41800",
    histogram: [
      18, 26, 44, 62, 74, 82, 76, 68, 62, 58, 64, 72, 80, 74, 60, 48, 38, 30,
      24, 20, 26, 36, 44, 32,
    ],
    svgFilterStyle: "contrast(1.08) brightness(1.1)",
  },
  {
    id: "caries",
    label: "Caries",
    wl: "WL 25900 / WW 29400",
    histogram: [
      10, 16, 24, 38, 52, 70, 88, 96, 89, 76, 58, 42, 38, 50, 78, 90, 68, 44,
      28, 16, 20, 32, 46, 28,
    ],
    svgFilterStyle: "contrast(1.32) brightness(0.98)",
  },
  {
    id: "standard",
    label: "Standard",
    wl: "WL 32768 / WW 48000",
    histogram: [
      22, 30, 42, 54, 64, 72, 78, 80, 74, 66, 60, 56, 62, 68, 72, 64, 54, 44,
      34, 26, 30, 38, 44, 34,
    ],
    svgFilterStyle: "contrast(1.02) brightness(1.0)",
  },
];

const QUICK_TEETH = ["#16", "#21", "#36", "#46"];
const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function HeroWorkstationPreview({
  preview,
  patientRows,
  reportMock,
}: HeroWorkstationPreviewProps) {
  const [activeTab, setActiveTab] = useState(2);
  const [activePreset, setActivePreset] = useState(0);
  const [showGrid, setShowGrid] = useState(true);
  const [acqTooth, setAcqTooth] = useState("#46");
  const [selectedPatient, setSelectedPatient] = useState(
    patientRows[0]?.id ?? "BN-2048"
  );
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [5, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0.8, 1]);

  const currentPreset = PRESETS[activePreset] ?? PRESETS[0];

  return (
    <div ref={stageRef} className="[perspective:1400px]">
      <motion.div
        style={{ scale, rotateX, opacity }}
        className="double-bezel-outer will-change-transform"
      >
        <div className="double-bezel-inner overflow-hidden">
          {/* Workstation Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#111215] border-b border-[#252A36]">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#31394D]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#252A36]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#252A36]" />
              </div>
              <span className="font-mono text-xs sm:text-sm text-[#9AA5B8]">
                {preview.windowTitle}
              </span>
            </div>

            <div
              role="tablist"
              aria-label={preview.windowTitle}
              className="flex items-center gap-0.5 rounded-full bg-[#0E1015] border border-[#252A36] p-1"
            >
              {preview.tabs.map((label, index) => {
                const selected = activeTab === index;
                return (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(index)}
                    className={`relative px-3 py-1 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-colors ${
                      selected
                        ? "text-[#9BB5F5]"
                        : "text-[#9AA5B8] hover:text-[#E8EEF8]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="heroWorkstationTab"
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#0E1838] border border-[#4262B8]/75"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Single Live Hardware Status Dot on Entire Page */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1D2025] border border-[#31394D]">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="font-mono text-xs sm:text-sm text-[#E8EEF8]">
                {preview.sensorReady}
              </span>
            </div>
          </div>

          {/* Wide Radiograph Stage + Interactive Telemetry Side Rail */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_272px] bg-[#08090B]">
            <div className="relative p-4 sm:p-6 flex flex-col justify-between min-h-[340px] sm:min-h-[400px]">
              <AnimatePresence mode="wait">
                {activeTab === 2 && (
                  <motion.div
                    key="tab-viewer"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="flex flex-col justify-between h-full gap-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 z-10">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full navy-glass-surface font-mono text-sm text-[#E8EEF8]">
                        {preview.toothLabel} · {currentPreset.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowGrid((prev) => !prev)}
                        aria-pressed={showGrid}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-sm font-mono transition-colors ${
                          showGrid
                            ? "bg-[#122252] border-[#4262B8] text-[#9BB5F5]"
                            : "bg-[#16181C] border-[#31394D] text-[#9AA5B8] hover:text-[#E8EEF8]"
                        }`}
                      >
                        <GridFour size={14} />
                        <span>
                          {showGrid
                            ? preview.gridToggleOn
                            : preview.gridToggleOff}
                        </span>
                      </button>
                    </div>

                    <div className="relative overflow-hidden rounded-2xl border border-[#252A36] bg-[#0B0D11]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden z-10"
                      >
                        <div className="w-full h-full animate-scanline flex justify-center">
                          <div className="w-24 sm:w-32 h-full bg-gradient-to-r from-transparent via-[#7C9CE6]/20 to-transparent" />
                        </div>
                      </div>

                      <svg
                        viewBox="0 0 640 260"
                        className="w-full h-auto block transition-[filter] duration-300"
                        style={{ filter: currentPreset.svgFilterStyle }}
                        role="img"
                        aria-label={preview.toothLabel}
                      >
                        <defs>
                          <radialGradient id="heroWideGlow" cx="50%" cy="48%" r="60%">
                            <stop offset="0%" stopColor="#2A313D" stopOpacity="0.95" />
                            <stop offset="65%" stopColor="#141820" stopOpacity="0.95" />
                            <stop offset="100%" stopColor="#090B0E" stopOpacity="1" />
                          </radialGradient>
                          <linearGradient id="heroWideEnamel" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#EDF2FA" />
                            <stop offset="65%" stopColor="#BAC5D6" />
                            <stop offset="100%" stopColor="#7C8799" />
                          </linearGradient>
                          <linearGradient id="heroWideDentin" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#A9B4C7" />
                            <stop offset="100%" stopColor="#5D6677" />
                          </linearGradient>
                        </defs>

                        <rect width="640" height="260" fill="url(#heroWideGlow)" />

                        <path
                          d="M0 132 Q160 120 320 128 T640 124 L640 260 L0 260 Z"
                          fill="#1D222B"
                          opacity="0.82"
                        />
                        <path
                          d="M0 134 Q160 122 320 130 T640 126"
                          fill="none"
                          stroke="#647084"
                          strokeWidth="1.5"
                          strokeDasharray="4 2"
                          opacity="0.65"
                        />

                        {/* Premolar #45 */}
                        <g opacity="0.8">
                          <path
                            d="M118 68 C122 44, 164 44, 168 68 L170 118 C170 130, 159 140, 156 156 L149 216 C147 224, 137 224, 135 216 L128 156 C125 140, 115 130, 116 116 Z"
                            fill="url(#heroWideDentin)"
                          />
                          <path
                            d="M118 70 C122 44, 164 44, 168 70 L169 94 C150 99, 134 99, 117 94 Z"
                            fill="url(#heroWideEnamel)"
                          />
                          <path
                            d="M142 94 L141 210"
                            stroke="#1B1F27"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                        </g>

                        {/* Target First Molar #46 */}
                        <g>
                          <path
                            d="M236 58 C242 36, 278 38, 296 46 C314 38, 350 36, 356 58 L360 114 C360 128, 346 138, 343 156 L336 224 C334 234, 322 234, 318 223 L302 162 C298 152, 290 152, 286 162 L270 225 C266 234, 254 234, 252 224 L246 156 C243 138, 232 128, 233 114 Z"
                            fill="url(#heroWideDentin)"
                          />
                          <path
                            d="M236 60 C242 36, 278 38, 296 46 C314 38, 350 36, 356 60 L358 92 C325 101, 267 101, 234 92 Z"
                            fill="url(#heroWideEnamel)"
                          />
                          <path
                            d="M270 88 C286 84, 306 84, 322 88 L328 116 C310 121, 282 121, 264 116 Z"
                            fill="#171A21"
                          />
                          <path
                            d="M270 116 Q261 164 257 220"
                            fill="none"
                            stroke="#13161D"
                            strokeWidth="3.6"
                            strokeLinecap="round"
                          />
                          <path
                            d="M322 116 Q330 164 331 218"
                            fill="none"
                            stroke="#13161D"
                            strokeWidth="3.4"
                            strokeLinecap="round"
                          />
                        </g>

                        {/* Second Molar #47 */}
                        <g opacity="0.85">
                          <path
                            d="M402 64 C408 42, 480 42, 488 64 L490 116 C490 128, 480 138, 476 156 L470 218 C468 228, 456 228, 454 217 L444 160 L432 218 C430 228, 418 228, 416 218 L410 156 C406 138, 400 128, 401 114 Z"
                            fill="url(#heroWideDentin)"
                          />
                          <path
                            d="M402 66 C408 42, 480 42, 488 66 L489 96 C460 103, 430 103, 401 96 Z"
                            fill="url(#heroWideEnamel)"
                          />
                        </g>

                        {showGrid && (
                          <g stroke="#7C9CE6" strokeWidth="0.65" opacity="0.22">
                            <line x1="80" y1="0" x2="80" y2="260" />
                            <line x1="160" y1="0" x2="160" y2="260" />
                            <line x1="240" y1="0" x2="240" y2="260" />
                            <line x1="320" y1="0" x2="320" y2="260" />
                            <line x1="400" y1="0" x2="400" y2="260" />
                            <line x1="480" y1="0" x2="480" y2="260" />
                            <line x1="560" y1="0" x2="560" y2="260" />
                            <line x1="0" y1="65" x2="640" y2="65" />
                            <line x1="0" y1="130" x2="640" y2="130" />
                            <line x1="0" y1="195" x2="640" y2="195" />
                          </g>
                        )}

                        <g>
                          <line
                            x1="272"
                            y1="88"
                            x2="257"
                            y2="220"
                            stroke="#88A8F2"
                            strokeWidth="1.8"
                            strokeDasharray="4 2"
                          />
                          <circle cx="272" cy="88" r="3.5" fill="#88A8F2" />
                          <circle cx="257" cy="220" r="3.5" fill="#10B981" />
                          <rect
                            x="280"
                            y="174"
                            width="74"
                            height="22"
                            rx="5"
                            fill="#0A1128"
                            fillOpacity="0.92"
                            stroke="#4262B8"
                            strokeWidth="1"
                          />
                          <text
                            x="317"
                            y="189"
                            textAnchor="middle"
                            fill="#E8EEF8"
                            fontSize="11"
                            fontFamily="monospace"
                            fontWeight="bold"
                          >
                            {preview.measurementValue}
                          </text>
                        </g>
                      </svg>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-mono text-[#9AA5B8]">
                      <span className="inline-flex items-center gap-1.5">
                        <Ruler size={15} className="text-[#7C9CE6]" />
                        {preview.measurementLabel}:{" "}
                        <strong className="text-[#E8EEF8]">
                          {preview.measurementValue}
                        </strong>
                      </span>
                      <span>{currentPreset.wl}</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 0 && (
                  <motion.div
                    key="tab-patient"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="flex flex-col justify-between h-full gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md navy-glass-surface font-mono text-sm text-[#E8EEF8]">
                        <Users size={14} className="text-[#7C9CE6]" />
                        <span>{preview.tabs[0]} · SQLite</span>
                      </span>
                      <span className="font-mono text-sm text-[#10B981]">
                        {preview.recordsLabel}
                      </span>
                    </div>

                    <div className="rounded-lg border border-[#252A36] bg-[#111215] divide-y divide-[#252A36] overflow-hidden">
                      {patientRows.map((row) => {
                        const isSelected = selectedPatient === row.id;
                        return (
                          <button
                            key={row.id}
                            type="button"
                            onClick={() => setSelectedPatient(row.id)}
                            className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 transition-colors ${
                              isSelected
                                ? "bg-[#122252]/70 text-[#E8EEF8]"
                                : "hover:bg-[#16181C] text-[#9AA5B8]"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="font-mono text-sm font-semibold text-[#88A8F2]">
                                {row.id}
                              </span>
                              <span className="text-sm sm:text-[15px] font-medium text-[#E8EEF8] truncate">
                                {row.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 font-mono text-sm shrink-0">
                              <span className="text-[#7C9CE6]">{row.tooth}</span>
                              <span className="px-2.5 py-0.5 rounded bg-[#08090B] border border-[#252A36]">
                                {row.films}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between font-mono text-sm text-[#9AA5B8]">
                      <span>ID: {selectedPatient}</span>
                      <span>DICOM 16-bit</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 1 && (
                  <motion.div
                    key="tab-acquisition"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="flex flex-col justify-between h-full gap-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md navy-glass-surface font-mono text-sm text-[#E8EEF8]">
                        <Camera size={14} className="text-[#7C9CE6]" />
                        <span>{preview.tabs[1]} · FDI {acqTooth}</span>
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-[#10B981]/10 border border-[#10B981]/30 font-mono text-sm text-[#10B981]">
                        AED DC · 1000 ms
                      </span>
                    </div>

                    <div className="rounded-lg border border-[#252A36] bg-[#0B0D11] p-5 flex flex-col items-center justify-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-lg bg-[#122252] border border-[#4262B8] flex items-center justify-center text-[#88A8F2]">
                        <Camera size={24} weight="duotone" />
                      </div>
                      <div className="text-center space-y-1">
                        <div className="font-mono text-sm font-semibold text-[#E8EEF8]">
                          {preview.sensorReady}
                        </div>
                        <div className="font-mono text-sm text-[#9AA5B8]">
                          FDI {acqTooth} · 16-bit Raw
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        {QUICK_TEETH.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setAcqTooth(t)}
                            className={`px-3.5 py-1.5 rounded-md font-mono text-sm border transition-colors ${
                              acqTooth === t
                                ? "bg-[#122252] border-[#7C9CE6] text-[#E8EEF8]"
                                : "bg-[#16181C] border-[#252A36] text-[#9AA5B8] hover:text-[#E8EEF8]"
                            }`}
                          >
                            FDI {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between font-mono text-sm text-[#9AA5B8]">
                      <span>USB · FpdSys / CyUSB</span>
                      <span className="text-[#10B981]">{preview.armedLabel}</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 3 && (
                  <motion.div
                    key="tab-report"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="flex flex-col justify-between h-full gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md navy-glass-surface font-mono text-sm text-[#E8EEF8]">
                        <FilePdf size={14} className="text-[#7C9CE6]" />
                        <span>{preview.tabs[3]} · A4 PDF</span>
                      </span>
                      <span className="font-mono text-sm text-[#88A8F2]">
                        {preview.measurementValue}
                      </span>
                    </div>

                    <div className="rounded-lg border border-[#31394D] bg-[#111215] p-5 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="flex items-center justify-between border-b border-[#252A36] pb-3 font-mono text-sm">
                        <span className="text-[#E8EEF8] font-semibold">
                          {reportMock.reportTitle}
                        </span>
                        <span className="text-[#10B981]">
                          {preview.printReadyLabel}
                        </span>
                      </div>
                      <div className="grid grid-cols-[96px_1fr] gap-4 items-center">
                        <div className="h-20 rounded-md bg-[#08090B] border border-[#252A36] flex items-center justify-center font-mono text-sm text-[#88A8F2]">
                          FDI #46
                        </div>
                        <div className="space-y-1.5 text-sm">
                          <div className="font-mono text-[#9AA5B8]">
                            {reportMock.patientRow}
                          </div>
                          <div className="text-[#E8EEF8] font-medium">
                            {preview.measurementLabel}:{" "}
                            <span className="font-mono text-[#10B981]">
                              {preview.measurementValue}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-[#9AA5B8]">
                        {reportMock.doctorNoteText}
                      </div>
                    </div>

                    <div className="flex items-center justify-between font-mono text-sm text-[#9AA5B8]">
                      <span>PDF / PNG / DICOM 16-bit</span>
                      <span>PACS C-STORE</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Interactive Telemetry Rail */}
            <div className="border-t lg:border-t-0 lg:border-l border-[#252A36] bg-[#16181C] p-4 sm:p-5 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#9AA5B8]">
                  <SlidersHorizontal size={15} className="text-[#7C9CE6]" />
                  <span>{preview.engineLabel}</span>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {PRESETS.map((presetItem, idx) => {
                    const selected = activePreset === idx;
                    return (
                      <button
                        key={presetItem.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setActivePreset(idx);
                          setActiveTab(2);
                        }}
                        className={`px-2.5 py-2 rounded-xl text-center text-sm font-medium border transition-colors active:scale-[0.97] ${
                          selected
                            ? "bg-[#122252] border-[#4262B8] text-[#E8EEF8]"
                            : "bg-[#1D2025] border-[#252A36] text-[#9AA5B8] hover:text-[#E8EEF8] hover:border-[#31394D]"
                        }`}
                      >
                        {presetItem.label}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-[#252A36] space-y-2.5">
                  <div className="text-sm text-[#9AA5B8] flex items-center gap-1.5">
                    <Waveform size={14} className="text-[#7C9CE6] shrink-0" />
                    <span className="truncate">{preview.histogramLabel}</span>
                  </div>
                  <div
                    className="h-16 flex items-end gap-[2px] px-2 pt-2 pb-1 rounded-xl bg-[#111215] border border-[#252A36]"
                    aria-hidden="true"
                  >
                    {currentPreset.histogram.map((height, idx) => (
                      <div
                        key={idx}
                        style={{ height: `${height}%` }}
                        className="flex-1 rounded-t-[1px] bg-[#7C9CE6]/75 transition-[height] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#111215] border border-[#252A36] p-3 font-mono text-sm space-y-1.5 text-[#9AA5B8]">
                <div className="flex justify-between">
                  <span>PRESET</span>
                  <span className="text-[#E8EEF8]">{currentPreset.label}</span>
                </div>
                <div className="flex justify-between">
                  <span>PITCH</span>
                  <span className="text-[#E8EEF8]">0.020 mm</span>
                </div>
                <div className="flex justify-between">
                  <span>SCALE</span>
                  <span className="text-[#88A8F2]">2K Lanczos3</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
