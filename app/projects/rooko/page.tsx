import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "../../components/site-header";
import { SiteFooter } from "../../components/site-footer";
import { rookoApp } from "@/lib/android-apps";

export const metadata: Metadata = {
  title: "Rooko | Count Reels and Shorts | HeyKakaa",
  description: rookoApp.description,
  alternates: { canonical: rookoApp.projectUrl },
  openGraph: {
    title: "Rooko counts the Reels and Shorts you watch",
    description: rookoApp.description,
    url: rookoApp.projectUrl,
    images: [{ url: rookoApp.image, alt: rookoApp.imageAlt }],
  },
};

export default function RookoPage() {
  return (
    <div className="relative min-h-svh">
      <SiteHeader active="projects" />
      <main className="hk-page hk-rooko-page" id="main-content">
        <Link className="hk-app-back" href="/projects"><ArrowLeft aria-hidden="true" size={16} /> All projects</Link>
        <section className="hk-rooko-hero" aria-labelledby="rooko-title">
          <div>
            <p className="hk-eyebrow">Coming soon · App #11</p>
            <h1 id="rooko-title">Rooko counts the Reels and Shorts you watch.</h1>
            <p>See your daily count and notice your scrolling without guilt.</p>
            <div className="hk-rooko-hero-actions">
              <a className="hk-primary-button" href={rookoApp.instagramUrl} target="_blank" rel="noopener noreferrer">Get it first: comment FIRST on Instagram <ArrowUpRight aria-hidden="true" size={16} /></a>
              <Link className="hk-outline-button" href="/build-log">Follow the build <ArrowUpRight aria-hidden="true" size={16} /></Link>
            </div>
            <p className="hk-rooko-price">Free counter. Pro focus tools.</p>
          </div>
          <Image src={rookoApp.image} alt={rookoApp.imageAlt} width={720} height={720} priority unoptimized sizes="(max-width: 767px) 70vw, 40vw" />
        </section>
        <section className="hk-rooko-facts" aria-label="How Rooko works">
          <article><h2>Your daily count</h2><p>See how many Instagram Reels and YouTube Shorts you watched today.</p></article>
          <article><h2>Rook reacts</h2><p>Rook changes expression as the count grows. The face reflects the number, without judging you.</p></article>
          <article><h2>What it can’t see</h2><p>Rooko uses Android Accessibility access to recognize a Reel or Short advancing. It does not record who you watch, what you watch, or your messages. Your count stays on your phone.</p></article>
        </section>
        <p className="hk-rooko-privacy">Rooko also uses analytics and crash reporting. <a href={rookoApp.privacyUrl} target="_blank" rel="noopener noreferrer">Read Rooko’s privacy policy <ArrowUpRight aria-hidden="true" size={14} /></a></p>
      </main>
      <SiteFooter />
    </div>
  );
}
