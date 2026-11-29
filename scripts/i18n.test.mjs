import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const locales = ["en", "he", "fr", "ru", "ar", "de", "es"];
const load = (l) =>
  JSON.parse(readFileSync(new URL(`../messages/${l}.json`, import.meta.url), "utf8"));
const en = load("en");

for (const locale of locales) {
  test(`${locale} has the same keys as en and no empty values`, () => {
    const messages = load(locale);
    assert.deepEqual(Object.keys(messages).sort(), Object.keys(en).sort());
    for (const [key, value] of Object.entries(messages)) {
      assert.ok(value.trim(), `${locale}.${key} is empty`);
    }
  });

  test(`${locale} keeps placeholders`, () => {
    const messages = load(locale);
    for (const key of ["upvote", "by", "markAs"]) {
      const placeholder = en[key].match(/\{\w+\}/)[0];
      assert.ok(messages[key].includes(placeholder), `${locale}.${key}`);
    }
  });
}
