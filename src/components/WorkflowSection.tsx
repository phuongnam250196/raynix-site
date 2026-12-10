"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  CheckCircle,
  FilePdf,
  MagnifyingGlass,
  Tooth,
  Users,
} from "@phosphor-icons/react";
import type { Dictionary } from "@/i18n/types";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./motion/SpotlightCard";

interface WorkflowSectionProps {
  dict: Dictionary["workflow"];
}

const ADULT_UPPER = [
  "18", "17", "16", "15", "14", "13", "12", "11",
  "21", "22", "23", "24", "25", "26", "27", "28",
];
const ADULT_LOWER = [
  "48", "47", "46", "45", "44", "43", "42", "41",
  "31", "32", "33", "34", "35", "36", "37", "38",
];
const CHILD_UPPER = ["55", "54", "53", "52", "51", "61", "62", "63", "64", "65"];
const CHILD_LOWER = ["85", "84", "83", "82", "81", "71", "72", "73", "74", "75"];

export function WorkflowSection({ dict }: WorkflowSectionProps) {
  const [dentition, setDentition] = useState<"adult" | "child" | "fms">("adult");
  const [selectedTooth, setSelectedTooth] = useState("46");

  const upperTeeth = dentition === "child" ? CHILD_UPPER : ADULT_UPPER;
  const lowerTeeth = dentition === "child" ? CHILD_LOWER : ADULT_LOWER;

  return (
    <section
      id="workflow"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#111215] border-b border-[#252A36]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          index="02"
          eyebrow={dict.eyebrow}
          title={dict.title}
          titleAccent={dict.titleAccent}
          subtitle={dict.subtitle}
        />

        {/* Gapless 12-Column Asymmetric Bento Grid (7+5, 5+7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 grid-flow-dense gap-5">
          {/* Card 1 (7 cols): Module 02 Acquisition + Interactive FDI Tooth Chart */}
          <SpotlightCard
            className="lg:col-span-7"
            innerClassName="p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-sm font-mono text-[#88A8F2]">
                  <Camera size={16} />
                  <span>{dict.tabs.acquisition.label}</span>
                  <span className="text-[#6A758A]">·</span>
                  <span>{dict.tabs.acquisition.badge}</span>
                </div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 font-mono text-sm text-[#10B981]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  {dict.acquisitionMock.triggerValue}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#E8EEF8]">
                  {dict.tabs.acquisition.headline}
                </h3>
                <p className="text-[15px] text-[#9AA5B8] leading-relaxed">
                  {dict.tabs.acquisition.description}
                </p>
              </div>
            </div>

            {/* Interactive FDI Chart */}
            <div className="rounded-2xl bg-[#0B0D11] border border-[#252A36] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-xl bg-[#111215] border border-[#252A36] p-0.5">
                  {(
                    [
                      { id: "adult", label: dict.acquisitionMock.adultLabel },
                      { id: "child", label: dict.acquisitionMock.childLabel },
                      { id: "fms", label: dict.acquisitionMock.fmsLabel },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setDentition(opt.id);
                        setSelectedTooth(opt.id === "child" ? "85" : "46");
                      }}
                      className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                        dentition === opt.id
                          ? "bg-[#122252] text-[#E8EEF8] border border-[#4262B8]"
                          : "text-[#9AA5B8] hover:text-[#E8EEF8] border border-transparent"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <span className="font-mono text-sm text-[#88A8F2] font-semibold">
                  {dict.acquisitionMock.selectedToothPrefix}: #{selectedTooth}
                </span>
              </div>

              <div className="grid grid-cols-8 sm:grid-cols-[repeat(16,minmax(0,1fr))] gap-1">
                {upperTeeth.map((tooth) => {
                  const active = selectedTooth === tooth;
                  return (
                    <button
                      key={tooth}
                      type="button"
                      onClick={() => setSelectedTooth(tooth)}
                      className={`py-1.5 rounded text-xs font-mono font-semibold border transition-colors ${
                        active
                          ? "bg-[#122252] border-[#7C9CE6] text-[#E8EEF8]"
                          : "bg-[#16181C] border-[#252A36] text-[#9AA5B8] hover:border-[#445170] hover:text-[#E8EEF8]"
                      }`}
                    >
                      {tooth}
                    </button>
                  );
                })}
              </div>

              <div className="h-px bg-[#252A36]" />

              <div className="grid grid-cols-8 sm:grid-cols-[repeat(16,minmax(0,1fr))] gap-1">
                {lowerTeeth.map((tooth) => {
                  const active = selectedTooth === tooth;
                  return (
                    <button
                      key={tooth}
                      type="button"
                      onClick={() => setSelectedTooth(tooth)}
                      className={`py-1.5 rounded text-xs font-mono font-semibold border transition-colors ${
                        active
                          ? "bg-[#122252] border-[#7C9CE6] text-[#E8EEF8]"
                          : "bg-[#16181C] border-[#252A36] text-[#9AA5B8] hover:border-[#445170] hover:text-[#E8EEF8]"
                      }`}
                    >
                      {tooth}
                    </button>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2 (5 cols): Module 01 Patient & Archives */}
          <SpotlightCard
            className="lg:col-span-5"
            innerClassName="p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-sm font-mono text-[#88A8F2]">
                  <Users size={16} />
                  <span>{dict.tabs.patient.label}</span>
                </div>
                <span className="px-3 py-0.5 rounded-full bg-[#141B30] border border-[#31394D] font-mono text-sm text-[#88A8F2]">
                  {dict.patientMock.importBadge}
                </span>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-[#E8EEF8]">
                {dict.tabs.patient.headline}
              </h3>
              <p className="text-[15px] text-[#9AA5B8] leading-relaxed">
                {dict.tabs.patient.description}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0B0D11] border border-[#252A36] text-sm text-[#9AA5B8] min-w-0">
                  <MagnifyingGlass size={15} className="text-[#7C9CE6] shrink-0" />
                  <span className="truncate">
                    {dict.patientMock.searchPlaceholder}
                  </span>
                </div>
                <span className="px-3.5 py-2 rounded-xl bg-[#122252] border border-[#4262B8] text-sm font-medium text-[#9BB5F5] shrink-0">
                  {dict.patientMock.recentFilter}
                </span>
              </div>

              <div className="rounded-2xl border border-[#252A36] overflow-hidden bg-[#0B0D11] divide-y divide-[#252A36]">
                {dict.patientMock.rows.map((row, idx) => (
                  <div
                    key={row.id}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm ${
                      idx === 0 ? "bg-[#101B3B]/65" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-[#88A8F2] font-semibold shrink-0">
                        {row.id}
                      </span>
                      <span className="text-[#E8EEF8] font-medium truncate">
                        {row.name}
                      </span>
                    </div>
                    <span className="font-mono text-sm text-[#9AA5B8] shrink-0">
                      {row.films}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3 (5 cols): Module 04 PDF Consultation Report */}
          <SpotlightCard
            className="lg:col-span-5"
            innerClassName="p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-sm font-mono text-[#88A8F2]">
                  <FilePdf size={16} />
                  <span>{dict.tabs.report.label}</span>
                </div>
                <span className="px-3 py-0.5 rounded-full bg-[#122252] border border-[#4262B8] font-mono text-sm text-[#E8EEF8]">
                  {dict.reportMock.exportPdfLabel}
                </span>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-[#E8EEF8]">
                {dict.tabs.report.headline}
              </h3>
              <p className="text-[15px] text-[#9AA5B8] leading-relaxed">
                {dict.tabs.report.description}
              </p>
            </div>

            <div className="rounded-2xl bg-[#0B0D11] border border-[#31394D] p-4 space-y-3 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] md:-rotate-[0.75deg] group-hover:rotate-0">
              <div className="flex items-center justify-between border-b border-[#252A36] pb-2.5 gap-2">
                <div>
                  <div className="font-mono text-sm text-[#7C9CE6]">
                    {dict.reportMock.clinicHeader}
                  </div>
                  <div className="text-sm font-bold text-[#E8EEF8]">
                    {dict.reportMock.reportTitle}
                  </div>
                </div>
                <span className="font-mono text-sm text-[#10B981] shrink-0">
                  A4 PDF
                </span>
              </div>
              <div className="font-mono text-sm text-[#9AA5B8]">
                {dict.reportMock.patientRow}
              </div>
              <p className="text-sm text-[#E8EEF8] leading-relaxed bg-[#16181C] rounded-md p-3 border border-[#252A36]">
                {dict.reportMock.doctorNoteText}
              </p>
            </div>
          </SpotlightCard>

          {/* Card 4 (7 cols): Module 03 Diagnostic Viewer + Animated Density Curve */}
          <SpotlightCard
            className="lg:col-span-7"
            innerClassName="p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-sm font-mono text-[#88A8F2]">
                  <Tooth size={16} />
                  <span>{dict.tabs.viewer.label}</span>
                  <span className="text-[#6A758A]">·</span>
                  <span>{dict.tabs.viewer.badge}</span>
                </div>
                <span className="px-3 py-0.5 rounded-full bg-[#141B30] border border-[#31394D] font-mono text-sm text-[#9BB5F5]">
                  {dict.viewerMock.layoutLabel}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#E8EEF8]">
                  {dict.tabs.viewer.headline}
                </h3>
                <p className="text-[15px] text-[#9AA5B8] leading-relaxed">
                  {dict.tabs.viewer.description}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {dict.viewerMock.tools.map((tool) => (
                  <div
                    key={tool}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0B0D11] border border-[#252A36] text-sm font-medium text-[#E8EEF8]"
                  >
                    <CheckCircle
                      size={15}
                      weight="duotone"
                      className="text-[#10B981] shrink-0"
                    />
                    <span className="truncate">{tool}</span>
                  </div>
                ))}
              </div>

              {/* Scroll-Animated 16-bit Density Profile SVG */}
              <div className="rounded-2xl bg-[#0B0D11] border border-[#252A36] p-4 space-y-2">
                <div className="flex items-center justify-between font-mono text-sm text-[#9AA5B8]">
                  <span>{dict.viewerMock.densityTitle}</span>
                  <span className="text-[#88A8F2]">0 .. 65535</span>
                </div>
                <svg viewBox="0 0 440 84" className="w-full h-20">
                  <path
                    d="M0 72 C42 68, 66 52, 102 48 C134 44, 156 14, 190 16 C224 18, 246 58, 284 56 C322 54, 348 24, 382 32 C408 38, 424 62, 440 66 L440 84 L0 84 Z"
                    fill="#4262B8"
                    fillOpacity="0.16"
                  />
                  <motion.path
                    d="M0 72 C42 68, 66 52, 102 48 C134 44, 156 14, 190 16 C224 18, 246 58, 284 56 C322 54, 348 24, 382 32 C408 38, 424 62, 440 66"
                    fill="none"
                    stroke="#88A8F2"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.35 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 1.15,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                  />
                </svg>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
