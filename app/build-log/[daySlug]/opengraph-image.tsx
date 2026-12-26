import { buildLogDirectory, findPublishedEntryBySlug, listPublishedEntries } from "@/lib/build-log";
import { seriesVideos, videoCover } from "@/lib/series";
import { ogSize, shareImage } from "../../og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Rooko build series";

export function generateStaticParams() {
  return listPublishedEntries().map((entry) => ({ daySlug: entry.slug }));
}

export default async function Image({ params }: { params: Promise<{ daySlug: string }> }) {
  const entry = findPublishedEntryBySlug(buildLogDirectory, (await params).daySlug)!;
  const hasVideo = seriesVideos.some((video) => video.slug === entry.slug);
  return shareImage({ title: entry.title, label: entry.day ? `Day ${String(entry.day).padStart(2, "0")}` : "Prologue", images: hasVideo ? [videoCover(entry.slug)] : [] });
}
