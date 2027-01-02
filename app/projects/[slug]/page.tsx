import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { androidApps, findApp } from "@/lib/android-apps";
import { createAppSchema } from "@/lib/app-schema";
import { AppDemo } from "../../components/app-demo";
import { Check, Play, Plus } from "../../components/icons";
import { JsonLd } from "../../components/json-ld";
import { PlayStoreLink } from "../../components/play-store-link";
import { Screenshots } from "../../components/screenshots";
import { TransitionLink } from "../../components/transition-link";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return androidApps.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const app = findApp((await params).slug);
  if (!app) notFound();
  const path = `/projects/${app.slug}`;
  return {
    title: app.seoTitle,
    description: app.seoDescription,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "HeyKakaa", title: app.seoTitle, description: app.seoDescription, url: path },
    twitter: { card: "summary_large_image" },
  };
}

export default async function AppPage({ params }: Props) {
  const app = findApp((await params).slug);
  if (!app) notFound();
  const next = androidApps[(androidApps.indexOf(app) + 1) % androidApps.length];

  return (
    <main id="main-content">
      <section className={`ahero themed t-${app.id}`}>
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb"><TransitionLink href="/projects">Apps</TransitionLink><span aria-hidden="true">/</span><span>{app.name}</span></nav>
          <div className="acols">
            <div>
              <div className="ahead">
                <Image className="icon" data-hero-icon src={app.icon} alt={`${app.name} app icon`} width={104} height={104} priority />
                <div><b>{app.name}</b><span>{app.price}</span></div>
              </div>
              <h1 className="big up"><span className="face">{app.heading}</span></h1>
              <p className="lead up d1">{app.short}</p>
              <div className="row up d2">
                {app.playUrl
                  ? <PlayStoreLink className="btn" appName={app.name} placement="app_hero" href={app.playUrl}><Play size={18} />Get it on Google Play</PlayStoreLink>
                  : <span className="soonchip">Coming soon to Google Play</span>}
                <a className="btn ghost" href="#screens">See the screens</a>
              </div>
            </div>
            <div className="up d2"><AppDemo id={app.id} /></div>
          </div>
          <dl className="facts">{app.facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
        </div>
      </section>

      <Screenshots name={app.name} shots={app.shots} />

      {app.tablets && (
        <section className="wrap sec">
          <h2 className="big h2" data-rv>On a tablet</h2>
          <div className="tablets">{app.tablets.map((src, index) => <Image key={src} src={src} alt={`${app.name} tablet screenshot ${index + 1}`} width={960} height={540} sizes="(max-width: 700px) 100vw, 600px" data-rv />)}</div>
        </section>
      )}

      <section className="wrap highlights" aria-label={`Why ${app.name}`}>
        <div className="his">{app.highlights.map(([title, text]) => <div className="hi" key={title} data-rv><h2>{title}</h2><p className="soft">{text}</p></div>)}</div>
      </section>

      <section className="wrap sec two">
        <div><h2 className="big h2" data-rv>What it costs</h2><p className="soft price-note">{app.priceNote}</p></div>
        <div className="plans">
          {app.free.length > 0 && (
            <div className="plan" data-rv>
              <h3>Free</h3><p className="pr">₹0</p>
              <ul>{app.free.map((item) => <li key={item}><Check /><span>{item}</span></li>)}</ul>
            </div>
          )}
          {app.pro.length > 0 && (
            <div className={`plan themed t-${app.id}`} data-rv>
              <h3>{app.proName}</h3><p className="pr">{app.proPrice}</p>
              <ul>{app.pro.map((item) => <li key={item}><Plus /><span>{item}</span></li>)}</ul>
            </div>
          )}
        </div>
      </section>

      {app.releases.length > 0 && (
        <section className="wrap sec two">
          <h2 className="big h2" data-rv>What’s new</h2>
          <div>
            {app.releases.map((release) => (
              <div className="rel" key={release.version} data-rv>
                <div><h3>{release.version}</h3><span className="soft">{release.date}</span></div>
                <ul>{release.notes.map((note) => <li key={note}>{note}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="wrap sec two">
        <h2 className="big h2" data-rv>Good questions</h2>
        <div className="faq">{app.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p className="soft">{answer}</p></details>)}</div>
      </section>

      <section className="wrap sec">
        <h2 className="big h2" data-rv>The full description</h2>
        <div className="full">
          {app.description.map((block, index) => (
            <section key={block.heading || index}>
              {block.heading && <h3>{block.heading}</h3>}
              {block.text && <p className="soft">{block.text}</p>}
              {block.items.length > 0 && <ul className="soft">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
        </div>
        {app.privacyUrl && <p className="policy"><a href={app.privacyUrl} target="_blank" rel="noopener noreferrer">Read the {app.name} privacy policy</a></p>}
      </section>

      <TransitionLink className={`next themed t-${next.id}`} href={`/projects/${next.slug}`} app={next}>
        <span className="wrap">
          <span className="next-label">Next app</span>
          <span className="in"><span className="big face">{next.name}</span><Image className="icon" data-icon src={next.icon} alt="" width={96} height={96} /></span>
        </span>
      </TransitionLink>
      <JsonLd data={createAppSchema(app)} />
    </main>
  );
}
