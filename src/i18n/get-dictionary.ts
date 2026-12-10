import type { Locale } from "./config";
import type { Dictionary } from "./types";
import { viDictionary } from "./dictionaries/vi";
import { enDictionary } from "./dictionaries/en";
import { zhDictionary } from "./dictionaries/zh";

const dictionaries: Record<Locale, Dictionary> = {
  vi: viDictionary,
  en: enDictionary,
  zh: zhDictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.vi;
}
