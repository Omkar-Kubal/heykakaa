import type { Metadata } from "next";
import Image from "next/image";
import { androidApps } from "@/lib/android-apps";
import { JsonLd } from "../components/json-ld";
import { TransitionLink } from "../components/transition-link";

const title = "Android Apps by Kaka: Expenses, Tasks, Focus | HeyKakaa";
const description = "Six useful Android apps by one indie developer: an expense tracker, a to do list, a Reels counter, a nagging reminder, a Pomodoro timer and a slingshot game. A day planner is coming soon.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { type: "website", siteName: "HeyKakaa", title, description, url: "/projects" },
  twitter: { card: "summary_large_image" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Android apps by Kaka",
  itemListElement: androidApps.map((app, index) => ({ "@type": "ListItem", position: index + 1, name: app.playUrl ? app.name : `${app.name} (coming soon)`, url: `https://www.heykakaa.com/projects/${app.slug}` })),
};

export default function ProjectsPage() {
  return (
    <main className="wrap page" id="main-content">
      <h1 className="big page-title up">Six apps live, one coming. <span className="mark">One job each.</span></h1>
      <p className="page-lead soft up d1">Find the sentence that sounds like you.</p>
      <div className="rows">
        {androidApps.map((app) => (
          <TransitionLink className={`need t-${app.id}`} href={`/projects/${app.slug}`} app={app} key={app.id} data-rv>
            <Image className="icon" data-icon src={app.icon} alt="" width={84} height={84} />
            <span className="q">{app.need}</span>
            <span className="m"><b>{app.name}</b> {app.tag}{!app.playUrl && ", coming soon"}</span>
            <Image className="peek" src={app.fan[0]} alt="" width={540} height={960} sizes="150px" />
          </TransitionLink>
        ))}
      </div>
      <JsonLd data={structuredData} />
    </main>
  );
}
