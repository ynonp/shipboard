import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RequestCard } from "@/app/components/request-card";
import { addComment } from "@/app/actions";
import { getComments, getRequest } from "@/db/queries";

async function RequestDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const request = await getRequest(Number(id));
  if (!request) notFound();
  const comments = await getComments(request.id);
  const field =
    "w-full rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20";
  return (
    <>
      <RequestCard request={request} />
      <section className="mt-8" aria-labelledby="comments-heading">
        <h2 id="comments-heading" className="mb-4 text-lg font-semibold">
          Comments ({comments.length})
        </h2>
        {comments.length === 0 ? (
          <p className="mb-6 text-sm opacity-70">No comments yet.</p>
        ) : (
          <ul className="mb-6 flex flex-col gap-3">
            {comments.map((c) => (
              <li
                key={c.id}
                className="rounded-lg border border-black/10 p-3 dark:border-white/15"
              >
                <p className="whitespace-pre-wrap text-sm">{c.body}</p>
                <p className="mt-2 text-xs opacity-70">
                  {c.author} · {c.createdAt.toLocaleDateString()}
                </p>
              </li>
            ))}
          </ul>
        )}
        <form action={addComment} className="flex flex-col gap-3">
          <input type="hidden" name="requestId" value={request.id} />
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Comment</span>
            <textarea name="body" rows={3} required className={field} />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Your name</span>
            <input name="author" className={field} />
          </label>
          <button
            type="submit"
            className="self-start rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background"
          >
            Add comment
          </button>
        </form>
      </section>
    </>
  );
}

export default function RequestPage(props: PageProps<"/requests/[id]">) {
  return (
    <>
      <Link href="/" className="mb-6 inline-block text-sm opacity-70 hover:underline">
        ← All requests
      </Link>
      <Suspense fallback={<p className="opacity-70">Loading…</p>}>
        <RequestDetail params={props.params} />
      </Suspense>
    </>
  );
}
