"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { LanguageSwitcher } from "./LanguageSwitcher";
import logoDark from "../../public/brand/logo-raynix-dark.png";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

export function Header({ locale, dict }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 36;
    if (next !== scrolled) {
      setScrolled(next);
    }
  });

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const navItems = [
    { href: "#imaging-lab", label: dict.nav.imagingLab },
    { href: "#workflow", label: dict.nav.workflow },
    { href: "#sensors", label: dict.nav.sensors },
    { href: "#integration", label: dict.nav.integration },
    { href: "#faq", label: dict.nav.faq },
  ];

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-6xl mx-auto rounded-full bg-[#0A1128]/84 backdrop-blur-xl border border-[#4262B8]/35 shadow-[0_14px_40px_rgba(8,9,11,0.58),inset_0_1px_0_rgba(255,255,255,0.1)] transition-[padding,background-color,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] flex items-center justify-between gap-3 ${
            scrolled
              ? "px-4 sm:px-5 py-1.5 bg-[#0A1128]/92 border-[#4262B8]/50"
              : "px-4 sm:px-6 py-2.5"
          }`}
        >
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2.5 shrink-0 pl-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C9CE6]"
          >
            <Image
              src={logoDark}
              alt="Raynix"
              width={132}
              height={36}
              priority
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-0.5 rounded-full bg-[#08090B]/55 border border-white/[0.06] px-1.5 py-1"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#9AA5B8] hover:text-[#E8EEF8] hover:bg-white/[0.06] transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher currentLocale={locale} />
            <a
              href="#consultation"
              className="group inline-flex items-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full bg-[#122252] hover:bg-[#1A306E] active:scale-[0.97] border border-[#4262B8] text-sm font-semibold text-[#E8EEF8] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
            >
              <span>{dict.nav.cta}</span>
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowUpRight size={15} weight="bold" />
              </span>
            </a>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <LanguageSwitcher currentLocale={locale} compact />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={dict.nav.menuLabel}
              className="relative w-10 h-10 rounded-full bg-[#141B30] border border-[#31394D] flex items-center justify-center text-[#E8EEF8] active:scale-[0.96] transition-transform duration-150"
            >
              <span
                className={`absolute w-4 h-[1.5px] bg-[#E8EEF8] rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? "rotate-45 translate-y-0" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute w-4 h-[1.5px] bg-[#E8EEF8] rounded-full transition-opacity duration-200 ${
                  mobileOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute w-4 h-[1.5px] bg-[#E8EEF8] rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? "-rotate-45 translate-y-0" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_DRAWER }}
            className="fixed inset-0 z-30 md:hidden bg-[#08090B]/95 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col justify-between"
          >
            <nav className="space-y-2.5">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.04,
                    ease: EASE_DRAWER,
                  }}
                  className="block px-5 py-3.5 rounded-2xl bg-[#14161B] border border-[#252A36] text-base font-semibold text-[#E8EEF8]"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <motion.a
              href="#consultation"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2, ease: EASE_DRAWER }}
              className="flex items-center justify-between pl-6 pr-2 py-2.5 rounded-full bg-[#122252] border border-[#4262B8] text-base font-semibold text-[#E8EEF8]"
            >
              <span>{dict.nav.cta}</span>
              <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <ArrowUpRight size={18} weight="bold" />
              </span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
