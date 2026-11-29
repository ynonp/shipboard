"use client";

import { useState } from "react";
import { normalizeTag } from "@/db/tags";

export function TagInput({ className }: { className?: string }) {
  const [tags, setTags] = useState<string[]>([]);
  const [draft, setDraft] = useState("");

  function commit() {
    const tag = normalizeTag(draft);
    if (tag && !tags.includes(tag)) setTags([...tags, tag]);
    setDraft("");
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Tags</span>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commit();
            }
          }}
          placeholder="Type a tag and press Enter"
          className={className}
        />
      </label>
      {tags.length > 0 && (
        <ul className="flex flex-wrap gap-1" aria-label="Selected tags">
          {tags.map((tag) => (
            <li
              key={tag}
              className="flex items-center gap-1 rounded-full bg-black/5 px-2 py-0.5 text-xs dark:bg-white/10"
            >
              <input type="hidden" name="tags" value={tag} />
              {tag}
              <button
                type="button"
                aria-label={`Remove tag ${tag}`}
                onClick={() => setTags(tags.filter((t) => t !== tag))}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
