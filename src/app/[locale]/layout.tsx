import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Be_Vietnam_Pro, Noto_Sans_SC, JetBrains_Mono } from "next/font/google";
import {
  LOCALES,
  LOCALE_META,
  isValidLocale,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSansSc = Noto_Sans_SC({
  variable: "--font-noto-sc",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "vi";
  const dict = getDictionary(locale);
  const meta = LOCALE_META[locale];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://raynix.vn";
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return {
    metadataBase: new URL(siteUrl),
    title: dict.seo.title,
    description: dict.seo.description,
    keywords: dict.seo.keywords,
    icons: {
      icon: `${basePath}/brand/favicon_raynix.png`,
      apple: `${basePath}/brand/favicon_raynix.png`,
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        vi: "/vi",
        en: "/en",
        zh: "/zh",
        "x-default": "/vi",
      },
    },
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      url: `/${locale}`,
      siteName: "Raynix Dental Imaging",
      title: dict.seo.title,
      description: dict.seo.description,
      images: [
        {
          url: `${basePath}/brand/logo-raynix-dark.png`,
          width: 1200,
          height: 400,
          alt: "Raynix — Smart Dental X-Ray Imaging Workstation",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.seo.title,
      description: dict.seo.description,
      images: [`${basePath}/brand/logo-raynix-dark.png`],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const meta = LOCALE_META[locale];

  return (
    <html
      lang={meta.htmlLang}
      className={`${beVietnamPro.variable} ${notoSansSc.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-dvh bg-[#111215] text-[#E8EEF8] antialiased flex flex-col">
        <MotionProvider>
          <ScrollProgressBar />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50 ambient-grain opacity-[0.04]"
          />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
