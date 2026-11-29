"use server";

import { and, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { requests, requestTags, STATUSES, type Status } from "@/db/schema";
import { normalizeTag, normalizeTags } from "@/db/tags";

export async function createRequest(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim() || "Anonymous";
  if (!title) throw new Error("Title is required");

  const tags = normalizeTags(formData.getAll("tags").map(String));

  const created = db.transaction((tx) => {
    const row = tx
      .insert(requests)
      .values({ title, description, author })
      .returning({ id: requests.id })
      .get();
    if (tags.length) {
      tx.insert(requestTags)
        .values(tags.map((tag) => ({ requestId: row.id, tag })))
        .run();
    }
    return row;
  });

  revalidatePath("/", "layout");
  redirect(`/requests/${created.id}`);
}

export async function upvote(formData: FormData) {
  const id = Number(formData.get("id"));
  db.update(requests)
    .set({ votes: sql`${requests.votes} + 1` })
    .where(eq(requests.id, id))
    .run();
  revalidatePath("/", "layout");
}

export async function setStatus(formData: FormData) {
  const id = Number(formData.get("id"));
  const status = String(formData.get("status")) as Status;
  if (!STATUSES.includes(status)) throw new Error(`Invalid status: ${status}`);
  db.update(requests).set({ status }).where(eq(requests.id, id)).run();
  revalidatePath("/", "layout");
}

export async function addTag(formData: FormData) {
  const id = Number(formData.get("id"));
  const tag = normalizeTag(String(formData.get("tag") ?? ""));
  if (!tag) return;
  db.insert(requestTags)
    .values({ requestId: id, tag })
    .onConflictDoNothing()
    .run();
  revalidatePath("/", "layout");
}

export async function removeTag(formData: FormData) {
  const id = Number(formData.get("id"));
  const tag = String(formData.get("tag") ?? "");
  db.delete(requestTags)
    .where(and(eq(requestTags.requestId, id), eq(requestTags.tag, tag)))
    .run();
  revalidatePath("/", "layout");
}
