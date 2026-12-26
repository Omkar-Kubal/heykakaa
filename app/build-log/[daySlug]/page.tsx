import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { buildLogDirectory, findPublishedEntryBySlug, listPublishedEntries } from "@/lib/build-log";
import { getArticleSectionId, getArticleSections, type ArticleSection } from "@/lib/article-progress";
import { TransitionLink } from "../../components/transition-link";
import { seriesVideos, videoCover, videoSrc, type SeriesVideo } from "@/lib/series";
import { ArticleMotion } from "./article-motion";
import { JsonLd } from "../../components/json-ld";
import { CopyCodeBlock } from "../../components/copy-code-block";

const instagramProfile = "https://www.instagram.com/hey.kakaa/";

type Props = { params: Promise<{ daySlug: string }> };

function entryLabel(entry: NonNullable<ReturnType<typeof findPublishedEntryBySlug>>) {
  return entry.kind === "introduction" ? "Prologue" : `Day ${String(entry.day).padStart(2, "0")}`;
}

function createVideoSchema(video: SeriesVideo, slug: string) {
  const site = "https://www.heykakaa.com";
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.summary,
    thumbnailUrl: [`${site}${videoCover(slug)}`],
    uploadDate: `${video.date}T20:00:00+05:30`,
    duration: `PT${video.seconds}S`,
    contentUrl: `${site}${videoSrc(slug)}`,
    ...(video.transcript && { transcript: video.transcript }),
  };
}

function createMarkdownComponents(sections: ArticleSection[]): Components {
  let headingIndex = 0;
  return {
    h2: ({ children }) => {
      const id = getArticleSectionId(sections, headingIndex);
      headingIndex += 1;
      return <h2 id={id}>{children}</h2>;
    },
    a: ({ href = "", children }) => href.startsWith("/") ? <TransitionLink href={href}>{children}</TransitionLink> : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
    pre: ({ children }) => <CopyCodeBlock>{children}</CopyCodeBlock>,
  };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return listPublishedEntries().map((entry) => ({ daySlug: entry.slug }));
}

function getEntry(daySlug: string) {
  return findPublishedEntryBySlug(buildLogDirectory, daySlug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { daySlug } = await params;
  const entry = getEntry(daySlug);
  if (!entry) notFound();
  const path = `/build-log/${entry.slug}`;
  const title = entry.kind === "introduction" ? entry.title : `${entry.title} | Day ${entry.day}`;
  return {
    title: `${title} | HeyKakaa`,
    description: entry.summary,
    alternates: { canonical: path },
    authors: [{ name: "Kaka", url: "https://www.heykakaa.com/" }],
    openGraph: {
      type: "article",
      title,
      description: entry.summary,
      url: path,
      publishedTime: `${entry.date}T00:00:00+05:30`,
      authors: ["https://www.heykakaa.com/"],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function DayPage({ params }: Props) {
  const { daySlug } = await params;
  const entry = getEntry(daySlug);
  if (!entry) notFound();

  const entries = listPublishedEntries();
  const index = entries.findIndex((item) => item.slug === entry.slug);
  const relatedEntries = entries.filter((item) => item.slug !== entry.slug).slice(0, 3);
  const newer = entries[index - 1];
  const older = entries[index + 1];
  const dateLabel = new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${entry.date}T00:00:00Z`));
  const sections = getArticleSections(entry.body);
  const markdownComponents = createMarkdownComponents(sections);
  const video = seriesVideos.find((item) => item.slug === entry.slug);
  const hasReel = entry.reelUrl !== instagramProfile;
  const articleTitle = entry.kind === "introduction" ? entry.title : `${entryLabel(entry)}: ${entry.title}`;
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: articleTitle,
    description: entry.summary,
    image: [`https://www.heykakaa.com/build-log/${entry.slug}/opengraph-image`],
    datePublished: `${entry.date}T00:00:00+05:30`,
    author: {
      "@type": "Person",
      name: "Kaka",
      url: "https://www.heykakaa.com/",
    },
    mainEntityOfPage: `https://www.heykakaa.com/build-log/${entry.slug}`,
  };

  return (
      <main className="hk-article-page" id="main-content">
        <ArticleMotion />
        <TransitionLink className="hk-article-back" href="/build-log"><ArrowLeft aria-hidden="true" size={17} /> All days</TransitionLink>
        <article>
          <header className={`hk-article-header${video ? " hk-article-header-with-cover" : ""}`}>
            <div className="hk-article-header-content">
              <p className="hk-eyebrow">Rooko build series / {entryLabel(entry)}</p>
              <h1>{entry.title}</h1>
              <p className="hk-article-summary">{entry.summary}</p>
              <p className="hk-guide-byline">By Kaka · <time dateTime={entry.date}>{dateLabel}</time></p>
            </div>
            {video && (
              <figure className="hk-article-video">
                <video src={videoSrc(video.slug)} poster={entry.coverImage ?? videoCover(video.slug)} controls playsInline preload="none" aria-label={`${video.label}: ${video.title}`} />
              </figure>
            )}
          </header>
          {sections.length > 0 && (
            <nav className="hk-article-toc" aria-label="Article sections">
              <p>Jump to a section</p>
              <ul>
                {sections.map((section) => (
                  <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
                ))}
              </ul>
            </nav>
          )}
          <div className="hk-article-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{entry.body}</ReactMarkdown>
          </div>
          {video?.transcript && (
            <details className="hk-transcript">
              <summary>Read what I say in the video</summary>
              <p>{video.transcript}</p>
            </details>
          )}
        </article>
        <div className="hk-article-end">
          {hasReel && <a href={entry.reelUrl} target="_blank" rel="noopener noreferrer">Watch {entryLabel(entry)} on Instagram <ArrowUpRight aria-hidden="true" size={17} /></a>}
          <a href="https://www.instagram.com/hey.kakaa/" target="_blank" rel="noopener noreferrer">Follow @hey.kakaa <ArrowUpRight aria-hidden="true" size={17} /></a>
        </div>
        {relatedEntries.length > 0 && (
          <section className="hk-article-related" aria-labelledby="related-entries-title">
            <p className="hk-eyebrow">Keep reading</p>
            <h2 id="related-entries-title">More from the build.</h2>
            <div className="hk-article-related-grid">
              {relatedEntries.map((related) => (
                <TransitionLink href={`/build-log/${related.slug}`} key={related.slug}>
                  <span>{entryLabel(related)}</span>
                  <strong>{related.title}</strong>
                  <ArrowRight aria-hidden="true" size={16} />
                </TransitionLink>
              ))}
            </div>
          </section>
        )}
        <nav className="hk-article-nav" aria-label="Build Log days">
          {older ? <TransitionLink href={`/build-log/${older.slug}`}><ArrowLeft aria-hidden="true" size={17} /> {entryLabel(older)}</TransitionLink> : <span />}
          {newer ? <TransitionLink href={`/build-log/${newer.slug}`}>{entryLabel(newer)} <ArrowRight aria-hidden="true" size={17} /></TransitionLink> : <span />}
        </nav>
        <JsonLd data={articleStructuredData} />
        {video && <JsonLd data={createVideoSchema(video, entry.slug)} />}
      </main>
  );
}
