import type { Metadata } from "next";
import Image from "next/image";
import { androidApps, playDeveloperUrl } from "@/lib/android-apps";
import { HomeStage } from "./components/home-stage";
import { ArrowRight } from "./components/icons";
import { JsonLd } from "./components/json-ld";
import { ReelStrip } from "./components/reels";
import { TransitionLink } from "./components/transition-link";

const title = "Indie Android Developer, Apps and Build Series | HeyKakaa";
const description = "Kaka is an indie Android developer. Try the apps: expenses, to do lists, Reels, reminders and focus. Then watch one get built, day by day.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "HeyKakaa", title, description, url: "/" },
  twitter: { card: "summary_large_image" },
};

const site = "https://www.heykakaa.com";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site}/#website`, name: "HeyKakaa", url: site, publisher: { "@id": `${site}/#kaka` } },
    {
      "@type": "Person",
      "@id": `${site}/#kaka`,
      name: "Kaka",
      alternateName: "HeyKakaa",
      jobTitle: "Independent Android developer",
      url: site,
      image: `${site}/assets/heykaka-avatar.png`,
      sameAs: ["https://www.instagram.com/hey.kakaa/", "https://x.com/hey_kakaa", playDeveloperUrl],
    },
  ],
};

export default function Home() {
  return (
    <main id="main-content">
      <section className="wrap hero">
        <div>
          <h1 className="big up">I build Android apps and film the <span className="mark">whole thing.</span></h1>
          <p className="lead up d1">Hey, I’m Kaka. All six of my apps are live on Google Play, a seventh is on its way, and you can watch how one of them got made.</p>
          <div className="row up d2">
            <TransitionLink className="btn" href="/projects">Find an app for you <ArrowRight /></TransitionLink>
            <TransitionLink className="btn ghost" href="/build-log">Watch the build</TransitionLink>
          </div>
        </div>
        <HomeStage />
      </section>

      <section className="wrap deck" aria-label="My Android apps">
        {androidApps.map((app) => (
          <article className={`dcard themed t-${app.id}`} data-card key={app.id}>
            <div className="dtext">
              <div className="dname"><Image className="icon" data-icon src={app.icon} alt="" width={60} height={60} /><div>{app.name}<small>{app.status}</small></div></div>
              <h2 className="big dline"><span className="face">{app.lineA}</span> <span className="face alt">{app.lineB}</span></h2>
              <div className="dmore"><p>{app.short}</p><TransitionLink className="btn" href={`/projects/${app.slug}`} app={app}>Open {app.name} <ArrowRight /></TransitionLink></div>
            </div>
            <div className="fan" aria-hidden="true">
              {app.fan.map((src, index) => <Image className={`f${index}`} key={src} src={src} alt="" width={540} height={960} sizes="276px" />)}
            </div>
          </article>
        ))}
      </section>

      <section className="sec">
        <div className="wrap series-head">
          <h2 className="big h2" data-rv>One app, from an idea to the <span className="mark">Play Store.</span></h2>
          <div data-rv><p className="soft">I filmed Rooko getting built, day by day. The series is finished, so you can watch it start to end.</p><TransitionLink className="btn" href="/build-log">See the full series</TransitionLink></div>
        </div>
        <ReelStrip />
      </section>

      <section className="wrap sec">
        <h2 className="big h2 quotes-title" data-rv>Two people who <span className="mark">wrote in.</span></h2>
        <div className="quotes">
          <figure className="quote" data-rv><blockquote>“I have been using the Sync Spend app and really find it useful.”</blockquote><figcaption><b>Arjun</b><br /><span className="soft">Uses Sync Spend</span></figcaption></figure>
          <figure className="quote" data-rv><blockquote>“Hey, your product is very nice!”</blockquote><figcaption><b>Rohith</b><br /><span className="soft">Uses Sync Spend</span></figcaption></figure>
        </div>
      </section>
      <JsonLd data={structuredData} />
    </main>
  );
}
