import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeTag, normalizeTags } from "./tags.ts";

test("normalizeTag trims, lowercases and hyphenates", () => {
  assert.equal(normalizeTag("  Dark Mode "), "dark-mode");
  assert.equal(normalizeTag("   "), "");
});

test("normalizeTags drops empties and duplicates", () => {
  assert.deepEqual(normalizeTags(["API", "api", " ", "ui"]), ["api", "ui"]);
});
