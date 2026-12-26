import test from "node:test";
import assert from "node:assert/strict";
import { createSitemap } from "../lib/sitemap.ts";

test("the sitemap includes app detail pages and the practical guide", () => {
  const entries = createSitemap([{ slug: "day-3" }]);
  const urls = entries.map((entry) => entry.url);

  assert.ok(urls.includes("https://www.heykakaa.com/projects/syncspend"));
  assert.ok(urls.includes("https://www.heykakaa.com/projects/synctasks"));
  assert.ok(urls.includes("https://www.heykakaa.com/projects/dog-on-couch"));
  assert.ok(urls.includes("https://www.heykakaa.com/guides/app-prd-srs"));
  assert.ok(urls.includes("https://www.heykakaa.com/build-log/day-3"));
  assert.equal(entries.every((entry) => entry.lastModified === undefined), true);
});

test("site policy pages are in the sitemap and removed pages are not", () => {
  const urls = createSitemap().map((entry) => entry.url);

  assert.ok(!urls.includes("https://www.heykakaa.com/roadmap"));
  assert.ok(!urls.includes("https://www.heykakaa.com/projects/syncfocus"));
  assert.ok(urls.includes("https://www.heykakaa.com/privacy"));
  assert.ok(urls.includes("https://www.heykakaa.com/terms"));
});
