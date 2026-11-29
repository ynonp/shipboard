import Link from "next/link";
import { Suspense } from "react";
import { getAllTags, getRequests } from "@/db/queries";
import { normalizeTag } from "@/db/tags";
import { RequestCard } from "./components/request-card";

async function RequestList({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string | string[] }>;
}) {
  const raw = (await searchParams).tag;
  const tag = normalizeTag(Array.isArray(raw) ? raw[0] : (raw ?? ""));
  const [requests, allTags] = await Promise.all([getRequests(tag || undefined), getAllTags()]);
  const chip =
    "rounded-full border border-black/10 px-2 py-0.5 text-xs dark:border-white/15";
  return (
    <div className="flex flex-col gap-3">
      {allTags.length > 0 && (
        <nav aria-label="Filter by tag" className="flex flex-wrap gap-1">
          <Link
            href="/"
            className={`${chip} ${!tag ? "bg-foreground text-background" : ""}`}
          >
            All
          </Link>
          {allTags.map((t) => (
            <Link
              key={t}
              href={`/?tag=${encodeURIComponent(t)}`}
              className={`${chip} ${t === tag ? "bg-foreground text-background" : ""}`}
            >
              {t}
            </Link>
          ))}
        </nav>
      )}
      {requests.length === 0 && (
        <p className="opacity-70">
          {tag ? `No requests tagged “${tag}”.` : "No requests yet. Be the first!"}
        </p>
      )}
      {requests.map((r) => (
        <RequestCard key={r.id} request={r} />
      ))}
    </div>
  );
}

export default function Home(props: PageProps<"/">) {
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Feature requests</h1>
        <Link
          href="/requests/new"
          className="rounded-md bg-foreground px-3 py-2 text-sm font-medium text-background"
        >
          New request
        </Link>
      </div>
      <Suspense fallback={<p className="opacity-70">Loading requests…</p>}>
        <RequestList searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}
