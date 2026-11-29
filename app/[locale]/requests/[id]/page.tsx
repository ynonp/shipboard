import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RequestCard } from "@/app/components/request-card";
import { getRequest } from "@/db/queries";
import { getMessages, isLocale, type Locale } from "@/lib/i18n";

async function RequestDetail({
  id,
  locale,
}: {
  id: string;
  locale: Locale;
}) {
  const request = await getRequest(Number(id));
  if (!request) notFound();
  return <RequestCard request={request} locale={locale} />;
}

async function Detail({ params }: { params: Promise<{ id: string; locale: string }> }) {
  const { id, locale } = await params;
  if (!isLocale(locale)) notFound();
  return <RequestDetail id={id} locale={locale} />;
}

export default async function RequestPage(props: PageProps<"/[locale]/requests/[id]">) {
  const { locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale);
  return (
    <>
      <Link href={`/${locale}`} className="mb-6 inline-block text-sm opacity-70 hover:underline">
        {t.allRequests}
      </Link>
      <Suspense fallback={<p className="opacity-70">{t.loading}</p>}>
        <Detail params={props.params} />
      </Suspense>
    </>
  );
}
