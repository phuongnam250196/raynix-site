export const LOCALES = ["vi", "en", "zh"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "vi";

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export const LOCALE_META: Record<
  Locale,
  {
    shortLabel: string;
    nativeLabel: string;
    htmlLang: string;
    ogLocale: string;
  }
> = {
  vi: {
    shortLabel: "VI",
    nativeLabel: "Tiếng Việt",
    htmlLang: "vi",
    ogLocale: "vi_VN",
  },
  en: {
    shortLabel: "EN",
    nativeLabel: "English",
    htmlLang: "en",
    ogLocale: "en_US",
  },
  zh: {
    shortLabel: "中文",
    nativeLabel: "中文 (简体)",
    htmlLang: "zh-Hans",
    ogLocale: "zh_CN",
  },
};
