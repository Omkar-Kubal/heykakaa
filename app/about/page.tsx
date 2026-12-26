import type { Metadata } from "next";
import Image from "next/image";
import { TransitionLink } from "../components/transition-link";

const title = "About Kaka, Indie Android Developer | HeyKakaa";
const description = "Kaka is an independent Android developer who makes small apps that each do one thing, and shows the plan, the wireframes and the launch.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "profile", siteName: "HeyKakaa", title, description, url: "/about" },
  twitter: { card: "summary_large_image" },
};

export default function AboutPage() {
  return (
    <main className="wrap page about" id="main-content">
      <div>
        <h1 className="big page-title up">Hey, I’m <span className="mark">Kaka.</span></h1>
        <p className="about-lead up d1">I’m an independent Android developer. I make small apps that each do one thing, and I show the work: the plan, the wireframes, the screens I threw out, the launch.</p>
        <p className="about-more soft up d2">Got an idea, a bug, or an app you wish existed? Message me. One person reads everything.</p>
        <div className="row up d3">
          <a className="btn" href="https://www.instagram.com/hey.kakaa/" target="_blank" rel="noopener noreferrer">Message @hey.kakaa</a>
          <TransitionLink className="btn ghost" href="/contact">Send an email</TransitionLink>
          <a className="btn ghost" href="https://x.com/hey_kakaa" target="_blank" rel="noopener noreferrer">Find me on X</a>
        </div>
      </div>
      <Image className="about-kaka up d2" src="/assets/kaka-laptop.svg" alt="Kaka working on a laptop" width={400} height={560} priority unoptimized />
    </main>
  );
}
