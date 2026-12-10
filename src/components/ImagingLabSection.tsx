"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowsLeftRight,
  Eye,
  SlidersHorizontal,
  Sparkle,
} from "@phosphor-icons/react";
import type { Dictionary, PresetKey, ResolutionKey } from "@/i18n/types";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./motion/Reveal";

interface ImagingLabSectionProps {
  dict: Dictionary["imagingLab"];
}

/**
 * Optional real anonymized radiograph image mapping.
 * To use real PNGs from `public/samples/`, set `rawImage` and `enhancedImages`.
 */
const SAMPLE_RADIOGRAPH_ASSETS: {
  rawImage?: string;
  enhancedImages?: Partial<Record<PresetKey, string>>;
} = {};

function DentalRadiographSvg({
  filterId,
  mode,
  inverted,
}: {
  filterId: string;
  mode: "raw" | PresetKey;
  inverted: boolean;
}) {
  const isEndo = mode === "endo";
  const isPerio = mode === "perio";
  const isCaries = mode === "caries";
  const isRaw = mode === "raw";

  return (
    <svg
      viewBox="0 0 800 450"
      className="w-full h-full select-none block"
      style={{
        filter: inverted ? `url(#${filterId}) invert(1)` : `url(#${filterId})`,
      }}
      role="img"
      aria-label="16-bit intraoral periapical radiograph comparison"
    >
      <defs>
        <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
          {isRaw && (
            <feColorMatrix
              type="matrix"
              values="
                0.76 0 0 0 0.08
                0 0.76 0 0 0.08
                0 0 0.76 0 0.08
                0 0 0 1 0"
            />
          )}
          {mode === "standard" && (
            <>
              <feComponentTransfer>
                <feFuncR type="gamma" amplitude="1.08" exponent="0.92" offset="0" />
                <feFuncG type="gamma" amplitude="1.08" exponent="0.92" offset="0" />
                <feFuncB type="gamma" amplitude="1.08" exponent="0.92" offset="0" />
              </feComponentTransfer>
              <feConvolveMatrix
                order="3"
                kernelMatrix="0 -0.45 0 -0.45 2.8 -0.45 0 -0.45 0"
                preserveAlpha="true"
              />
            </>
          )}
          {isEndo && (
            <>
              <feComponentTransfer>
                <feFuncR type="linear" slope="1.36" intercept="-0.15" />
                <feFuncG type="linear" slope="1.36" intercept="-0.15" />
                <feFuncB type="linear" slope="1.36" intercept="-0.15" />
              </feComponentTransfer>
              <feConvolveMatrix
                order="3"
                kernelMatrix="0 -0.8 0 -0.8 4.2 -0.8 0 -0.8 0"
                preserveAlpha="true"
              />
            </>
          )}
          {isPerio && (
            <>
              <feComponentTransfer>
                <feFuncR type="gamma" amplitude="1.15" exponent="0.82" offset="0.02" />
                <feFuncG type="gamma" amplitude="1.15" exponent="0.82" offset="0.02" />
                <feFuncB type="gamma" amplitude="1.15" exponent="0.82" offset="0.02" />
              </feComponentTransfer>
              <feConvolveMatrix
                order="3"
                kernelMatrix="-0.2 -0.5 -0.2 -0.5 3.8 -0.5 -0.2 -0.5 -0.2"
                preserveAlpha="true"
              />
            </>
          )}
          {isCaries && (
            <>
              <feComponentTransfer>
                <feFuncR type="linear" slope="1.48" intercept="-0.21" />
                <feFuncG type="linear" slope="1.48" intercept="-0.21" />
                <feFuncB type="linear" slope="1.48" intercept="-0.21" />
              </feComponentTransfer>
              <feConvolveMatrix
                order="3"
                kernelMatrix="0 -0.65 0 -0.65 3.6 -0.65 0 -0.65 0"
                preserveAlpha="true"
              />
            </>
          )}
        </filter>

        <radialGradient id={`bg-${filterId}`} cx="50%" cy="46%" r="68%">
          <stop offset="0%" stopColor="#2E3542" />
          <stop offset="65%" stopColor="#161A22" />
          <stop offset="100%" stopColor="#090B0E" />
        </radialGradient>

        <linearGradient id={`enamel-${filterId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F1F5FC" />
          <stop offset="70%" stopColor="#C4CEDE" />
          <stop offset="100%" stopColor="#8590A3" />
        </linearGradient>

        <linearGradient id={`dentin-${filterId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#AEBACD" />
          <stop offset="60%" stopColor="#7C879B" />
          <stop offset="100%" stopColor="#525B6C" />
        </linearGradient>

        <pattern
          id={`trabeculae-${filterId}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 12 Q6 7 12 12 T24 12 M12 0 Q17 6 12 12 T12 24"
            fill="none"
            stroke="#596478"
            strokeWidth="0.7"
            opacity="0.35"
          />
        </pattern>
      </defs>

      <rect width="800" height="450" fill={`url(#bg-${filterId})`} />

      <path
        d="M0 226 Q150 210 310 220 T610 218 T800 224 L800 450 L0 450 Z"
        fill="#242B37"
      />
      <path
        d="M0 226 Q150 210 310 220 T610 218 T800 224 L800 450 L0 450 Z"
        fill={`url(#trabeculae-${filterId})`}
      />
      <path
        d="M0 227 Q150 211 310 221 T610 219 T800 225"
        fill="none"
        stroke={isPerio ? "#D8E2F2" : "#7E899E"}
        strokeWidth={isPerio ? "2.8" : "1.5"}
        opacity={isPerio ? "0.95" : "0.65"}
      />

      {/* Left Premolar #45 */}
      <g opacity="0.88" transform="translate(65, 16)">
        <path
          d="M78 104 C82 64, 140 64, 146 104 L148 182 C148 202, 134 218, 129 246 L120 344 C118 358, 104 358, 102 344 L93 246 C88 218, 75 202, 76 180 Z"
          fill={`url(#dentin-${filterId})`}
        />
        <path
          d="M78 106 C82 64, 140 64, 146 106 L147 148 C124 156, 100 156, 77 148 Z"
          fill={`url(#enamel-${filterId})`}
        />
        <path
          d="M111 142 L111 338"
          stroke={isEndo ? "#0B0D11" : "#242A36"}
          strokeWidth={isEndo ? "4.4" : "3.2"}
          strokeLinecap="round"
        />
      </g>

      {/* Center First Molar #46 */}
      <g transform="translate(86, 14)">
        <path
          d="M204 188 C206 208, 220 226, 224 252 L231 356 C234 372, 250 372, 255 356 L278 262 C282 246, 294 246, 298 262 L322 356 C327 372, 344 372, 346 355 L354 252 C358 224, 372 208, 374 188"
          fill="none"
          stroke={isPerio ? "#0A0C10" : "#151921"}
          strokeWidth={isPerio ? "7.5" : "4"}
        />

        <path
          d="M205 94 C210 58, 260 60, 288 72 C316 60, 366 58, 372 94 L376 180 C376 202, 358 218, 353 246 L345 352 C343 367, 328 367, 323 351 L299 258 C294 242, 282 242, 277 258 L254 352 C249 367, 234 367, 232 352 L224 246 C219 218, 202 202, 203 180 Z"
          fill={`url(#dentin-${filterId})`}
        />

        <path
          d="M205 96 C210 58, 260 60, 288 72 C316 60, 366 58, 372 96 L374 148 C330 162, 246 162, 203 148 Z"
          fill={`url(#enamel-${filterId})`}
        />

        <path
          d="M204 126 C218 124, 228 132, 224 144 C218 148, 206 146, 203 138 Z"
          fill={isCaries ? "#080A0E" : "#353C49"}
          opacity={isCaries ? "0.96" : "0.6"}
        />

        <path
          d="M254 140 C276 134, 300 134, 322 140 L330 184 C304 192, 272 192, 246 184 Z"
          fill={isEndo ? "#0B0D12" : "#1B202A"}
        />
        <path
          d="M254 184 Q244 260 239 348"
          fill="none"
          stroke={isEndo ? "#090B0E" : "#181C25"}
          strokeWidth={isEndo ? "5.2" : "3.6"}
          strokeLinecap="round"
        />
        <path
          d="M270 186 Q256 262 248 342"
          fill="none"
          stroke={isEndo ? "#11141B" : "#242A36"}
          strokeWidth={isEndo ? "3.4" : "2.2"}
          strokeLinecap="round"
        />
        <path
          d="M322 184 Q332 260 335 346"
          fill="none"
          stroke={isEndo ? "#090B0E" : "#181C25"}
          strokeWidth={isEndo ? "5.2" : "3.6"}
          strokeLinecap="round"
        />

        <ellipse
          cx="239"
          cy="364"
          rx={isEndo ? "18" : "14"}
          ry={isEndo ? "12" : "9"}
          fill={isEndo ? "#0B0D12" : "#1B2029"}
          opacity={isEndo ? "0.92" : "0.55"}
        />
      </g>

      {/* Right Second Molar #47 */}
      <g opacity="0.9" transform="translate(105, 16)">
        <path
          d="M424 100 C430 64, 532 64, 540 100 L542 182 C542 202, 528 218, 524 246 L516 346 C514 360, 498 360, 494 344 L482 258 L468 346 C464 360, 448 360, 446 346 L440 246 C436 218, 422 202, 422 182 Z"
          fill={`url(#dentin-${filterId})`}
        />
        <path
          d="M424 102 C430 64, 532 64, 540 102 L541 150 C504 162, 460 162, 422 150 Z"
          fill={`url(#enamel-${filterId})`}
        />
        <path
          d="M460 144 C478 138, 496 138, 510 144 L514 184 C494 190, 472 190, 456 184 Z"
          fill="#1D222D"
        />
        <path
          d="M460 184 Q455 262 454 338 M506 184 Q510 262 508 338"
          fill="none"
          stroke={isEndo ? "#0E1117" : "#212733"}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function ImagingLabSection({ dict }: ImagingLabSectionProps) {
  const [preset, setPreset] = useState<PresetKey>("endo");
  const [resolution, setResolution] = useState<ResolutionKey>("2k");
  const [inverted, setInverted] = useState(false);
  const [holdRaw, setHoldRaw] = useState(false);
  const [isAutoSweeping, setIsAutoSweeping] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rawLayerRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const splitValueRef = useRef<HTMLSpanElement>(null);
  const splitRef = useRef(50);
  const draggingRef = useRef(false);

  const isInView = useInView(sectionRef, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  const stopAutoSweep = useCallback(() => {
    setIsAutoSweeping(false);
  }, []);

  const applySplitToDom = useCallback((pct: number, persistRef = true) => {
    if (persistRef) {
      splitRef.current = pct;
    }
    const rounded = Math.round(pct);
    if (rawLayerRef.current) {
      rawLayerRef.current.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    }
    if (dividerRef.current) {
      dividerRef.current.style.left = `${pct}%`;
    }
    if (containerRef.current) {
      containerRef.current.setAttribute("aria-valuenow", String(rounded));
    }
    if (splitValueRef.current) {
      splitValueRef.current.textContent = String(rounded);
    }
  }, []);

  useEffect(() => {
    if (holdRaw) {
      applySplitToDom(100, false);
    } else {
      applySplitToDom(splitRef.current, false);
    }
  }, [holdRaw, applySplitToDom]);

  useEffect(() => {
    if (!isAutoSweeping || !isInView || holdRaw || prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;
    const startOffset = splitRef.current;

    const tick = (now: number) => {
      if (startTime === null) {
        startTime = now;
      }
      const elapsed = now - startTime;
      const baseAngle = Math.asin(
        Math.max(-1, Math.min(1, (startOffset - 50) / 30))
      );
      const next = 50 + Math.sin(baseAngle + elapsed * 0.00115) * 30;
      applySplitToDom(Math.round(next * 10) / 10, true);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isAutoSweeping, isInView, holdRaw, prefersReducedMotion, applySplitToDom]);

  const presetKeys: PresetKey[] = ["standard", "endo", "perio", "caries"];
  const resolutionKeys: ResolutionKey[] = ["1x", "2k", "3k", "4k"];
  const activePreset = dict.presets[preset];
  const activeResolution = dict.resolutions[resolution];

  const updateSplitFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(6, Math.min(94, Math.round(rawPct)));
    applySplitToDom(clamped, true);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    stopAutoSweep();
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleSliderKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stopAutoSweep();
      applySplitToDom(Math.max(6, Math.round(splitRef.current) - 4), true);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stopAutoSweep();
      applySplitToDom(Math.min(94, Math.round(splitRef.current) + 4), true);
    }
  };

  const autoSweepActive = isAutoSweeping && !prefersReducedMotion;
  const customRawSrc = SAMPLE_RADIOGRAPH_ASSETS.rawImage;
  const customEnhancedSrc = SAMPLE_RADIOGRAPH_ASSETS.enhancedImages?.[preset];

  return (
    <section
      ref={sectionRef}
      id="imaging-lab"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#08090B] border-b border-[#252A36]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Centered Unified Section Header */}
        <SectionHeader
          index="01"
          eyebrow={dict.eyebrow}
          title={dict.title}
          titleAccent={dict.titleAccent}
          subtitle={dict.subtitle}
        />

        {/* Full-Width Cinema Radiograph Viewport */}
        <Reveal delay={0.08}>
          <div className="double-bezel-outer">
            <div className="double-bezel-inner p-3 sm:p-4 space-y-3 sm:space-y-4">
              {/* Compact 4-Column Telemetry Strip inside Frame */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl bg-[#0B0D11] border border-[#252A36] p-2.5">
                <div className="px-2.5 py-1.5 rounded-lg bg-[#111215]/70">
                  <div className="text-sm text-[#6A758A]">
                    {dict.specs.focusLabel}
                  </div>
                  <div className="text-sm font-semibold text-[#E8EEF8] mt-0.5 truncate">
                    {activePreset.focus}
                  </div>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#111215]/70">
                  <div className="text-sm text-[#6A758A]">
                    {dict.specs.sharpenLabel}
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#88A8F2] mt-0.5">
                    {activePreset.sharpen}
                  </div>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#111215]/70">
                  <div className="text-sm text-[#6A758A]">
                    {dict.specs.contrastLabel}
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#E8EEF8] mt-0.5 truncate">
                    {activePreset.contrast}
                  </div>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#111215]/70">
                  <div className="text-sm text-[#6A758A]">
                    {dict.specs.pitchLabel}
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#E8EEF8] mt-0.5 truncate">
                    {activeResolution.dimensions}
                  </div>
                </div>
              </div>
              <div
                ref={containerRef}
                role="slider"
                tabIndex={0}
                aria-label={dict.sliderAriaLabel}
                aria-valuemin={6}
                aria-valuemax={94}
                aria-valuenow={50}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onKeyDown={handleSliderKeyDown}
                className="relative w-full aspect-[4/3] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-[#31394D] bg-[#0B0D11] cursor-ew-resize touch-none select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C9CE6]"
              >
                {/* Enhanced Layer */}
                <div className="absolute inset-0">
                  {customEnhancedSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={customEnhancedSrc}
                      alt={dict.enhancedBadge}
                      className={`w-full h-full object-cover ${inverted ? "invert" : ""}`}
                    />
                  ) : (
                    <DentalRadiographSvg
                      filterId="raynix-enhanced-filter"
                      mode={preset}
                      inverted={inverted}
                    />
                  )}
                </div>

                {/* Raw Layer */}
                <div
                  ref={rawLayerRef}
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    clipPath: "inset(0 50% 0 0)",
                  }}
                >
                  {customRawSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={customRawSrc}
                      alt={dict.rawBadge}
                      className={`w-full h-full object-cover ${inverted ? "invert" : ""}`}
                    />
                  ) : (
                    <DentalRadiographSvg
                      filterId="raynix-raw-filter"
                      mode="raw"
                      inverted={inverted}
                    />
                  )}
                </div>

                <div className="pointer-events-none absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full bg-[#111215]/90 border border-[#31394D] font-mono text-sm text-[#9AA5B8]">
                  {dict.rawBadge}
                </div>
                <div className="pointer-events-none absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full navy-glass-surface font-mono text-sm text-[#E8EEF8]">
                  <Sparkle size={14} className="text-[#88A8F2]" />
                  <span>
                    {dict.enhancedBadge} · {activePreset.name}
                  </span>
                </div>

                <div className="pointer-events-none absolute bottom-3.5 left-3.5 max-w-lg hidden sm:block px-4 py-2 rounded-xl bg-[#111215]/90 border border-[#252A36] text-sm text-[#9AA5B8]">
                  {activePreset.description}
                </div>

                <div className="pointer-events-none absolute bottom-3.5 right-3.5 px-3.5 py-1 rounded-full bg-[#111215]/90 border border-[#252A36] font-mono text-sm text-[#88A8F2]">
                  {activeResolution.label} ({activeResolution.dimensions})
                </div>

                {/* Divider Hairline & Tactile Handle */}
                <div
                  ref={dividerRef}
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#88A8F2]"
                  style={{ left: "50%" }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0A1128] border border-[#7C9CE6] flex items-center justify-center text-[#E8EEF8] shadow-lg">
                    <ArrowsLeftRight size={17} weight="bold" />
                  </div>
                </div>
              </div>

              {/* Mobile Preset Description */}
              <div className="sm:hidden rounded-xl bg-[#0B0D11] border border-[#252A36] px-3.5 py-2.5 text-sm text-[#9AA5B8] leading-relaxed">
                {activePreset.description}
              </div>

              {/* Oxford Navy Control Dock */}
              <div className="navy-glass-surface rounded-2xl p-3 sm:p-3.5 flex flex-col gap-3">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {presetKeys.map((key) => {
                    const selected = preset === key;
                    const item = dict.presets[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setPreset(key)}
                        className={`relative px-3.5 py-2.5 rounded-xl text-left transition-colors active:scale-[0.98] ${
                          selected
                            ? "text-[#E8EEF8]"
                            : "text-[#9AA5B8] hover:text-[#E8EEF8]"
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="imagingPresetPill"
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 28,
                            }}
                            className="absolute inset-0 rounded-xl bg-[#122252] border border-[#4262B8] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                          />
                        )}
                        <div className="relative z-10 space-y-0.5">
                          <div className="text-sm font-semibold leading-snug">
                            {item.name}
                          </div>
                          <div className="text-sm font-mono text-[#88A8F2] leading-snug">
                            {item.shortTag}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Upscale + Invert + Hold Raw */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-[#252A36]/80">
                  <div className="inline-flex flex-wrap rounded-xl bg-[#08090B]/80 border border-[#252A36] p-1 gap-1">
                    {resolutionKeys.map((resKey) => {
                      const selected = resolution === resKey;
                      return (
                        <button
                          key={resKey}
                          type="button"
                          onClick={() => setResolution(resKey)}
                          className={`px-2.5 py-1.5 rounded-lg font-mono text-sm font-medium transition-colors ${
                            selected
                              ? "bg-[#122252] border border-[#4262B8] text-[#9BB5F5]"
                              : "text-[#9AA5B8] hover:text-[#E8EEF8] border border-transparent"
                          }`}
                        >
                          {dict.resolutions[resKey].label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setInverted((prev) => !prev)}
                      aria-pressed={inverted}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-semibold transition-colors active:scale-[0.97] ${
                        inverted
                          ? "bg-[#122252] border-[#4262B8] text-[#E8EEF8]"
                          : "bg-[#16181C] border-[#31394D] text-[#9AA5B8] hover:text-[#E8EEF8]"
                      }`}
                    >
                      <SlidersHorizontal size={15} />
                      <span>{dict.invertLabel}</span>
                    </button>

                    <button
                      type="button"
                      onPointerDown={() => {
                        stopAutoSweep();
                        setHoldRaw(true);
                      }}
                      onPointerUp={() => setHoldRaw(false)}
                      onPointerLeave={() => setHoldRaw(false)}
                      onPointerCancel={() => setHoldRaw(false)}
                      onKeyDown={(e) => {
                        if (e.key === " " || e.key === "Enter") {
                          stopAutoSweep();
                          setHoldRaw(true);
                        }
                      }}
                      onKeyUp={() => setHoldRaw(false)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-semibold transition-colors active:scale-[0.97] ${
                        holdRaw
                          ? "bg-[#0A1128] border-[#7C9CE6] text-[#88A8F2]"
                          : "bg-[#16181C] border-[#31394D] text-[#9AA5B8] hover:text-[#E8EEF8]"
                      }`}
                    >
                      <Eye size={15} />
                      <span>{holdRaw ? dict.holdRawActive : dict.holdRawLabel}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#9AA5B8]">
          <span>{dict.sampleNote}</span>
          <div className="flex items-center gap-3 font-mono text-sm">
            <span>
              <span ref={splitValueRef}>50</span>%
            </span>
            <span
              className={`px-3 py-0.5 rounded-full border text-sm ${
                autoSweepActive
                  ? "bg-[#122252] border-[#4262B8] text-[#88A8F2]"
                  : "bg-[#16181C] border-[#252A36] text-[#9AA5B8]"
              }`}
            >
              {autoSweepActive ? dict.autoLabel : dict.manualLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
