import { defaultLocale, type Locale } from "./types";

const STORAGE_KEY = "assmaa-locale";

export function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return defaultLocale;
  const lang = navigator.language.toLowerCase();
  return lang.startsWith("ar") ? "ar" : defaultLocale;
}

export function getSavedLocale(): Locale | null {
  if (typeof localStorage === "undefined") return null;
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "fr" || saved === "ar" ? saved : null;
}

export function saveLocale(locale: Locale) {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(STORAGE_KEY, locale);
  }
}

export function resolveLocale(acceptLanguage?: string | null): Locale {
  const saved = getSavedLocale();
  if (saved) return saved;

  if (acceptLanguage) {
    const first = acceptLanguage.split(",")[0]?.trim().toLowerCase() ?? "";
    if (first.startsWith("ar")) return "ar";
    return defaultLocale;
  }

  return detectBrowserLocale();
}
