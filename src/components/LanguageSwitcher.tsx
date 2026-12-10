"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LOCALES, LOCALE_META, type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  compact?: boolean;
}

export function LanguageSwitcher({
  currentLocale,
  compact = false,
}: LanguageSwitcherProps) {
  const router = useRouter();

  const handleLocaleSwitch = (
    e: MouseEvent<HTMLAnchorElement>,
    loc: Locale
  ) => {
    if (loc === currentLocale) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    if (hash) {
      e.preventDefault();
      router.push(`/${loc}${hash}`);
    }
  };

  return (
    <div
      className="inline-flex items-center rounded-full bg-[#0E1015] border border-[#252A36] p-0.5"
      role="group"
      aria-label="Language switcher"
    >
      {LOCALES.map((loc) => {
        const active = loc === currentLocale;
        return (
          <Link
            key={loc}
            href={`/${loc}`}
            prefetch={false}
            onClick={(e) => handleLocaleSwitch(e, loc)}
            aria-current={active ? "page" : undefined}
            title={LOCALE_META[loc].nativeLabel}
            className={`rounded-full font-mono text-sm font-medium transition-colors ${
              compact ? "px-2.5 py-1" : "px-3 py-1"
            } ${
              active
                ? "bg-[#122252] text-[#9BB5F5] border border-[#4262B8]/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                : "text-[#9AA5B8] hover:text-[#E8EEF8] border border-transparent"
            }`}
          >
            {LOCALE_META[loc].shortLabel}
          </Link>
        );
      })}
    </div>
  );
}
