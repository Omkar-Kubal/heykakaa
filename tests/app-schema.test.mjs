import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { createAppSchema } from "../lib/app-schema.ts";
import { androidApps, findApp, withPlayStoreAttribution } from "../lib/android-apps.ts";

test("app structured data describes the real app without invented ratings", () => {
  const app = findApp("syncspend");
  const [schema, faq] = createAppSchema(app)["@graph"];

  assert.equal(schema["@type"], "MobileApplication");
  assert.equal(schema.name, "Sync Spend");
  assert.equal(schema.operatingSystem, "Android");
  assert.equal(schema.applicationCategory, "FinanceApplication");
  assert.equal(schema.downloadUrl, app.playUrl);
  assert.equal(schema.softwareVersion, app.releases[0].version);
  assert.equal(faq.mainEntity.length, app.faq.length);
  assert.equal("aggregateRating" in schema, false);
  assert.equal("review" in schema, false);
});

test("an app that is not live has no store link, version or offer", () => {
  const [schema] = createAppSchema({ ...findApp("hard-as-rock"), playUrl: null })["@graph"];

  for (const key of ["downloadUrl", "installUrl", "softwareVersion", "offers"]) assert.equal(key in schema, false);
});

test("every app picture exists and every slug is unique", () => {
  for (const app of androidApps) {
    for (const src of [app.icon, ...app.fan, ...app.shots]) assert.ok(existsSync(join("public", src)), src);
  }
  assert.equal(new Set(androidApps.map((app) => app.slug)).size, androidApps.length);
});

test("Play Store links preserve existing parameters and add encoded attribution", () => {
  const url = new URL(withPlayStoreAttribution(
    "https://play.google.com/store/apps/details?id=com.example&pcampaignid=web_share",
    "home_hero",
  ));

  assert.equal(url.searchParams.get("pcampaignid"), "web_share");
  assert.equal(url.searchParams.get("id"), "com.example");
  assert.equal(url.searchParams.get("referrer"),
    "utm_source=heykakaa&utm_medium=website&utm_campaign=android_apps&utm_content=home_hero");
});
