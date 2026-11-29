import en from "@/messages/en.json";
import he from "@/messages/he.json";
import fr from "@/messages/fr.json";
import ru from "@/messages/ru.json";
import ar from "@/messages/ar.json";
import de from "@/messages/de.json";
import es from "@/messages/es.json";

export const LOCALES = ["en", "he", "fr", "ru", "ar", "de", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const RTL_LOCALES: readonly Locale[] = ["he", "ar"];
export const LOCALE_COOKIE = "locale";

export type Messages = typeof en;

const dictionaries: Record<Locale, Messages> = { en, he, fr, ru, ar, de, es };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): "rtl" | "ltr" {
  return RTL_LOCALES.includes(locale) ? "rtl" : "ltr";
}

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale];
}

export function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
}

export function pickLocale(acceptLanguage: string | null | undefined): Locale {
  for (const part of (acceptLanguage ?? "").split(",")) {
    const tag = part.split(";")[0].trim().toLowerCase().split("-")[0];
    if (tag === "iw") return "he";
    if (isLocale(tag)) return tag;
  }
  return DEFAULT_LOCALE;
}
