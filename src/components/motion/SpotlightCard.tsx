"use client";

import type { MouseEvent, ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

export function SpotlightCard({
  children,
  className = "",
  innerClassName = "",
}: SpotlightCardProps) {
  const mouseX = useMotionValue(-320);
  const mouseY = useMotionValue(-320);

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(124, 156, 230, 0.085), transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-320);
    mouseY.set(-320);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative double-bezel-outer transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-white/[0.14] ${className}`}
    >
      <div
        className={`relative double-bezel-inner overflow-hidden h-full ${innerClassName}`}
      >
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
