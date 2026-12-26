import type { Metadata } from "next";
import { androidApps } from "@/lib/android-apps";

export const metadata: Metadata = {
  title: "Privacy Policy | HeyKakaa",
  description: "How the HeyKakaa website handles optional analytics and contact form messages.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const formConfigured = Boolean(process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim());

  return (
      <main className="hk-page hk-legal-page" id="main-content">
        <article>
          <p className="hk-eyebrow">HeyKakaa</p>
          <h1>Privacy policy</h1>
          <p className="hk-legal-updated">Last updated 26 December 2026</p>
          <p>
            This policy covers the heykakaa.com website. The Android apps have separate privacy policies linked below;
            those policies continue to govern data handled inside each app.
          </p>

          <h2>Who is responsible</h2>
          <p>
            HeyKakaa is run by Kaka, an independent Android app developer. For questions or requests about this website’s
            data, email <a href="mailto:omkarkubal@protonmail.com">omkarkubal@protonmail.com</a>.
          </p>

          <h2>Optional analytics</h2>
          <p>
            Google Analytics through Firebase is off until you choose “Accept cookies” in the site notice. If you reject
            or make no choice, this website does not initialize Firebase Analytics. You can change your choice from
            “Cookie settings” in the footer.
          </p>
          <p>
            If you accept, the website measures page views, Google Play link clicks, and successful contact form submissions.
            The events include the page path and, for a Play click, the app name and button placement. The contact form’s
            name, email address, and message are not sent as Analytics event parameters. Google may process technical and
            usage information under its own privacy terms. Google Analytics keeps event data for no longer than 14 months.
            Totals in its reports, which do not identify you, can be kept longer.
          </p>

          <h2>Contact messages</h2>
          <p>
            When you send the contact form, the name, email address, and message you enter are sent to Formspree so the
            message can be delivered to the Proton Mail address above. Formspree processes the submission and its related
            technical information under its own privacy terms and service settings. A copy may remain in the email inbox
            after delivery. Do not include passwords, payment details, or other sensitive information in a message.
          </p>
          <p>
            {formConfigured
              ? "You can also email Kaka directly at the address above."
              : "The contact form is switched off right now. Please email Kaka directly at the address above."}
          </p>

          <h2>Hosting</h2>
          <p>
            The website is hosted by Vercel. Like any web host, Vercel processes technical information such as your IP
            address, browser type, and the page requested in order to deliver the site and keep it secure.
          </p>

          <h2>Your requests</h2>
          <p>
            You can email the address above to ask what information this website holds about you, or to have it corrected or
            deleted.
          </p>

          <h2>Cookies and browser storage</h2>
          <p>
            This website stores your cookie choice in browser local storage so it can remember whether you accepted or
            rejected optional analytics cookies. Firebase Analytics may use cookies or similar storage after you accept. Rejecting analytics
            prevents Firebase Analytics from being initialized by this website.
          </p>

          <h2>Third-party links</h2>
          <p>
            The website links to Google Play, Instagram, Google Analytics, Formspree, and the separate app policies below.
            Those services handle information according to their own policies when you visit or use them.
          </p>
          <ul>
            {androidApps.map((app) => app.privacyUrl && <li key={app.id}><a href={app.privacyUrl} target="_blank" rel="noopener noreferrer">{app.name} app privacy policy</a></li>)}
          </ul>

          <h2>Changes</h2>
          <p>
            This policy may be updated when the website’s data practices change. The date at the top indicates the latest
            revision.
          </p>
        </article>
      </main>
  );
}
