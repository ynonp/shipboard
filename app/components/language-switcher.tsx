"use client";

import { usePathname, useRouter } from "next/navigation";
import { LOCALES, LOCALE_COOKIE, isLocale, type Locale } from "@/lib/i18n";

export function LanguageSwitcher({
  locale,
  label,
  names,
}: {
  locale: Locale;
  label: string;
  names: Record<Locale, string>;
}) {
  const pathname = usePathname();
  const router = useRouter();

  function change(next: string) {
    if (!isLocale(next)) return;
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    const segments = pathname.split("/");
    segments[1] = next;
    router.push(segments.join("/"));
  }

  return (
    <select
      aria-label={label}
      value={locale}
      onChange={(e) => change(e.target.value)}
      className="ms-auto rounded-md border border-black/15 bg-transparent px-2 py-1 text-sm dark:border-white/20"
    >
      {LOCALES.map((l) => (
        <option key={l} value={l} lang={l} className="text-black">
          {names[l]}
        </option>
      ))}
    </select>
  );
}
