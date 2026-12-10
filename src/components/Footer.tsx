import Image from "next/image";
import Link from "next/link";
import { LOCALES, LOCALE_META, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import logoDark from "../../public/brand/logo-raynix-dark.png";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
  contactInfo: {
    hotline: string;
    email: string;
  };
}

export function Footer({ locale, dict, contactInfo }: FooterProps) {
  const navLinks = [
    { href: "#imaging-lab", label: dict.nav.imagingLab },
    { href: "#workflow", label: dict.nav.workflow },
    { href: "#sensors", label: dict.nav.sensors },
    { href: "#integration", label: dict.nav.integration },
    { href: "#faq", label: dict.nav.faq },
    { href: "#consultation", label: dict.nav.cta },
  ];

  return (
    <footer className="bg-[#08090B] border-t border-[#252A36] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.9fr_1fr] gap-8">
          <div className="space-y-4">
            <Image
              src={logoDark}
              alt="Raynix"
              width={132}
              height={36}
              className="h-7 w-auto object-contain"
            />
            <p className="text-[15px] text-[#9AA5B8] max-w-xs leading-relaxed">
              {dict.footer.tagline}
            </p>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-sm text-[#6A758A]">
              {dict.footer.navigationTitle}
            </div>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#9AA5B8] hover:text-[#E8EEF8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-sm text-[#6A758A]">
              {dict.footer.languagesTitle}
            </div>
            <ul className="space-y-2 text-sm">
              {LOCALES.map((loc) => (
                <li key={loc}>
                  <Link
                    href={`/${loc}`}
                    className={`transition-colors ${
                      loc === locale
                        ? "text-[#88A8F2] font-semibold"
                        : "text-[#9AA5B8] hover:text-[#E8EEF8]"
                    }`}
                  >
                    {LOCALE_META[loc].nativeLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-mono text-sm text-[#6A758A]">
              {dict.footer.contactTitle}
            </div>
            <div className="space-y-2 text-sm text-[#9AA5B8] font-mono">
              <div>{contactInfo.hotline}</div>
              <div>{contactInfo.email}</div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#252A36] flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#6A758A]">
          <span>{dict.footer.copyright}</span>
          <span className="font-mono">{dict.footer.platformNote}</span>
        </div>
      </div>
    </footer>
  );
}
