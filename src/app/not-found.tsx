import Link from "next/link";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function NotFoundPage() {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-dvh bg-[#111215] text-[#E8EEF8] flex items-center justify-center px-6">
        <div className="glass-panel max-w-md w-full rounded-2xl p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#7C9CE6] mb-3">
            404 · RAYNIX
          </p>
          <h1 className="text-2xl font-semibold tracking-tight mb-2">
            Page not found
          </h1>
          <p className="text-sm text-[#9AA5B8] mb-6 leading-relaxed">
            The page you requested does not exist or has moved to a localized route.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/vi"
              className="px-4 py-2 rounded-lg bg-[#122252] hover:bg-[#1A306E] border border-[#4262B8] text-sm font-medium text-[#E8EEF8] transition-colors"
            >
              Tiếng Việt
            </Link>
            <Link
              href="/en"
              className="px-4 py-2 rounded-lg bg-[#1D2025] hover:bg-[#22262E] border border-[#31394D] text-sm font-medium text-[#E8EEF8] transition-colors"
            >
              English
            </Link>
            <Link
              href="/zh"
              className="px-4 py-2 rounded-lg bg-[#1D2025] hover:bg-[#22262E] border border-[#31394D] text-sm font-medium text-[#E8EEF8] transition-colors"
            >
              中文
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
