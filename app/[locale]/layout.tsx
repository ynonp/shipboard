import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageSwitcher } from "@/app/components/language-switcher";
import { LOCALES, getDirection, getMessages, isLocale, type Locale } from "@/lib/i18n";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getMessages(locale);
  return { title: t.brand, description: t.desc };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale);
  const names = Object.fromEntries(
    LOCALES.map((l) => [l, getMessages(l).languageName]),
  ) as Record<Locale, string>;
  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-black/10 dark:border-white/15">
          <nav className="mx-auto flex max-w-3xl items-center gap-6 px-4 py-4">
            <Link href={`/${locale}`} className="text-lg font-bold">
              🚢 {t.brand}
            </Link>
            <Link href={`/${locale}`} className="text-sm opacity-80 hover:opacity-100">
              {t.requests}
            </Link>
            <Link href={`/${locale}/roadmap`} className="text-sm opacity-80 hover:opacity-100">
              {t.roadmap}
            </Link>
            <LanguageSwitcher locale={locale} label={t.language} names={names} />
          </nav>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
