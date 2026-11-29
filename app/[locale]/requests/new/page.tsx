import { notFound } from "next/navigation";
import { createRequest } from "@/app/actions";
import { getMessages, isLocale } from "@/lib/i18n";

const field =
  "w-full rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20";

export default async function NewRequestPage({
  params,
}: PageProps<"/[locale]/requests/new">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale);
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">{t.newFeatureRequest}</h1>
      <form action={createRequest} className="flex flex-col gap-4">
        <input type="hidden" name="locale" value={locale} />
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">{t.title}</span>
          <input name="title" required className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">{t.description}</span>
          <textarea name="description" rows={4} className={field} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">{t.yourName}</span>
          <input name="author" className={field} />
        </label>
        <button
          type="submit"
          className="self-start rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background"
        >
          {t.submit}
        </button>
      </form>
    </>
  );
}
