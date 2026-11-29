"use client";

import { useSyncExternalStore } from "react";
import { upvote } from "@/app/actions";

const STORAGE_KEY = "shipboard:voted";
const listeners = new Set<() => void>();

function readVoted(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function parseVoted(raw: string): number[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function markVoted(id: number) {
  const voted = parseVoted(readVoted());
  if (!voted.includes(id)) voted.push(id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(voted));
  } catch {}
  listeners.forEach((l) => l());
}

export function UpvoteButton({
  id,
  title,
  votes,
}: {
  id: number;
  title: string;
  votes: number;
}) {
  const raw = useSyncExternalStore(subscribe, readVoted, () => "[]");
  const hasVoted = parseVoted(raw).includes(id);

  async function action(formData: FormData) {
    if (parseVoted(readVoted()).includes(id)) return;
    markVoted(id);
    await upvote(formData);
  }

  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={hasVoted}
        className="flex w-14 flex-col items-center rounded-md border border-black/10 py-2 hover:bg-black/5 disabled:cursor-not-allowed disabled:bg-black/5 disabled:opacity-60 dark:border-white/15 dark:hover:bg-white/10 dark:disabled:bg-white/10"
        aria-label={hasVoted ? `Already upvoted ${title}` : `Upvote ${title}`}
      >
        <span aria-hidden>▲</span>
        <span className="font-semibold">{votes}</span>
      </button>
    </form>
  );
}
