import Image from "next/image";
import { androidApps, playDeveloperUrl } from "@/lib/android-apps";
import { CookieSettingsButton } from "./cookie-settings-button";
import { TransitionLink } from "./transition-link";

const instagram = "https://www.instagram.com/hey.kakaa/";

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <p className="big h2">New app soon.<br />Come watch.</p>
            <div className="row">
              <a className="btn lime" href={instagram} target="_blank" rel="noopener noreferrer">Follow @hey.kakaa</a>
              <a className="btn ghost" href={playDeveloperUrl} target="_blank" rel="noopener noreferrer">All apps on Google Play</a>
            </div>
          </div>
          <Image className="foot-kaka" src="/assets/kaka-phone.svg" alt="" width={110} height={330} unoptimized />
        </div>
        <nav className="cols" aria-label="Footer">
          <div>
            <strong>Apps</strong>
            {androidApps.map((app) => <TransitionLink key={app.id} href={`/projects/${app.slug}`} app={app}>{app.name}</TransitionLink>)}
          </div>
          <div>
            <strong>Site</strong>
            <TransitionLink href="/">Home</TransitionLink>
            <TransitionLink href="/projects">Apps</TransitionLink>
            <TransitionLink href="/build-log">Build series</TransitionLink>
            <TransitionLink href="/guides/app-prd-srs">PRD and SRS guide</TransitionLink>
            <TransitionLink href="/about">About</TransitionLink>
            <TransitionLink href="/contact">Contact</TransitionLink>
          </div>
          <div>
            <strong>Elsewhere</strong>
            <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://x.com/hey_kakaa" target="_blank" rel="noopener noreferrer">X</a>
            <a href={playDeveloperUrl} target="_blank" rel="noopener noreferrer">Google Play</a>
          </div>
          <div>
            <strong>Small print</strong>
            <TransitionLink href="/privacy">Privacy</TransitionLink>
            <TransitionLink href="/terms">Terms</TransitionLink>
            <CookieSettingsButton />
          </div>
        </nav>
        <p className="foot-note">Optional analytics cookies are used only if you accept.</p>
      </div>
    </footer>
  );
}
