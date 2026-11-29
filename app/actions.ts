"use server";

import { eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { requests, STATUSES, type Status } from "@/db/schema";
import { DEFAULT_LOCALE, getMessages, isLocale } from "@/lib/i18n";

function localeOf(formData: FormData) {
  const value = formData.get("locale");
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export async function createRequest(formData: FormData) {
  const locale = localeOf(formData);
  const t = getMessages(locale);
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim() || t.anonymous;
  if (!title) throw new Error(t.titleRequired);

  const created = db
    .insert(requests)
    .values({ title, description, author })
    .returning({ id: requests.id })
    .get();

  revalidatePath("/", "layout");
  redirect(`/${locale}/requests/${created.id}`);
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
  if (!STATUSES.includes(status)) throw new Error(`${getMessages(localeOf(formData)).invalidStatus}: ${status}`);
  db.update(requests).set({ status }).where(eq(requests.id, id)).run();
  revalidatePath("/", "layout");
}
