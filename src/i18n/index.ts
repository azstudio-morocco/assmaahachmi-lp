import type { Locale } from "./types";
import { ar } from "./locales/ar";
import { fr, type Dictionary } from "./locales/fr";

const dictionaries: Record<Locale, Dictionary> = {
  fr,
  ar,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export * from "./types";
export * from "./detect-locale";
export { LocaleProvider, useLocale } from "./locale-context";
