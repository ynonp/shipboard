import assert from "node:assert/strict";
import { test } from "node:test";
import Database from "better-sqlite3";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { comments, requests } from "./schema";

function setup() {
  const sqlite = new Database(":memory:");
  sqlite.pragma("foreign_keys = ON");
  sqlite.exec(`
    CREATE TABLE requests (id integer PRIMARY KEY AUTOINCREMENT, title text NOT NULL, description text NOT NULL DEFAULT '', author text NOT NULL, status text NOT NULL DEFAULT 'open', votes integer NOT NULL DEFAULT 0, created_at integer NOT NULL DEFAULT (unixepoch()));
    CREATE TABLE comments (id integer PRIMARY KEY AUTOINCREMENT, request_id integer NOT NULL REFERENCES requests(id) ON DELETE CASCADE, author text NOT NULL, body text NOT NULL, created_at integer NOT NULL DEFAULT (unixepoch()));
  `);
  return drizzle({ client: sqlite });
}

test("comments are stored per request", () => {
  const db = setup();
  const a = db.insert(requests).values({ title: "A", author: "x" }).returning().get();
  const b = db.insert(requests).values({ title: "B", author: "x" }).returning().get();
  db.insert(comments).values({ requestId: a.id, author: "Zed", body: "hi" }).run();
  db.insert(comments).values({ requestId: b.id, author: "Amy", body: "yo" }).run();
  const rows = db.select().from(comments).where(eq(comments.requestId, a.id)).all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].body, "hi");
  assert.ok(rows[0].createdAt instanceof Date);
});

test("comments require an existing request", () => {
  const db = setup();
  assert.throws(() =>
    db.insert(comments).values({ requestId: 99, author: "a", body: "b" }).run(),
  );
});
