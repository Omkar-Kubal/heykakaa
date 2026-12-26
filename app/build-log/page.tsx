import type { Metadata } from "next";
import { seriesVideos } from "@/lib/series";
import { JsonLd } from "../components/json-ld";
import { SeriesGrid } from "../components/reels";
import { TransitionLink } from "../components/transition-link";

const title = "How to Make an Android App with AI, Day by Day | HeyKakaa";
const description = "Watch an Android app get made with AI in fifteen short videos: the idea, the PRD, the wireframes, the build and the Google Play launch of Rooko.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/build-log" },
  openGraph: { type: "website", siteName: "HeyKakaa", title, description, url: "/build-log" },
  twitter: { card: "summary_large_image" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "The Rooko build series",
  itemListElement: seriesVideos.map((video, index) => ({ "@type": "ListItem", position: index + 1, name: video.title, url: `https://www.heykakaa.com/build-log/${video.slug}` })),
};

export default function BuildLogPage() {
  return (
    <main className="wrap page" id="main-content">
      <h1 className="big page-title up">Watch me build an Android app, <span className="mark">day by day.</span></h1>
      <p className="page-lead soft up d1">Fifteen short videos, from “not day 1 yet” to a Reels counter on Google Play. The app is Rooko, and the series is complete.</p>
      <SeriesGrid />
      <section className="phase phase-last">
        <h2>Day 15</h2>
        <div><p>How much should an app like this cost? The last one is a post, not a video.</p><TransitionLink className="btn" href="/build-log/day-15">Read Day 15</TransitionLink></div>
      </section>
      <section className="phase phase-last">
        <h2>Guide</h2>
        <div><p>Want a process you can repeat? Use my PRD and SRS outline for your own app.</p><TransitionLink className="btn" href="/guides/app-prd-srs">Read the guide</TransitionLink></div>
      </section>
      <JsonLd data={structuredData} />
    </main>
  );
}
