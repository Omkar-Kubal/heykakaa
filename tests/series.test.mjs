import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { buildLogDirectory, findPublishedEntryBySlug } from "../lib/build-log.ts";
import { seriesVideos, videoCover, videoSrc } from "../lib/series.ts";

test("every series video has its file, cover and published page with the same date", () => {
  for (const video of seriesVideos) {
    assert.ok(existsSync(`public${videoSrc(video.slug)}`), videoSrc(video.slug));
    assert.ok(existsSync(`public${videoCover(video.slug)}`), videoCover(video.slug));
    assert.equal(findPublishedEntryBySlug(buildLogDirectory, video.slug)?.date, video.date, video.slug);
  }
});
