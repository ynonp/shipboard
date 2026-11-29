import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getRequests } from "@/db/queries";
import { RequestCard } from "@/app/components/request-card";
import { getMessages, isLocale, type Locale } from "@/lib/i18n";

async function RequestList({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const requests = await getRequests();
  if (requests.length === 0) {
    return <p className="opacity-70">{t.noRequests}</p>;
  }
  return (
    <div className="flex flex-col gap-3">
      {requests.map((r) => (
        <RequestCard key={r.id} request={r} locale={locale} />
      ))}
    </div>
  );
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale);
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t.featureRequests}</h1>
        <Link
          href={`/${locale}/requests/new`}
          className="rounded-md bg-foreground px-3 py-2 text-sm font-medium text-background"
        >
          {t.newRequest}
        </Link>
      </div>
      <Suspense fallback={<p className="opacity-70">{t.loadingRequests}</p>}>
        <RequestList locale={locale} />
      </Suspense>
    </>
  );
}
