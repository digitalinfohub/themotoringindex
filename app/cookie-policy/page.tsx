import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/site/legal-layout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cookie policy",
  description:
    "What cookies and browser storage The Motoring Index uses, why this build sets no analytics or advertising cookies, and how to control storage.",
  path: "/cookie-policy",
});

const sections = [
  { id: "what-are-cookies", label: "What cookies are" },
  { id: "our-position", label: "Our position in this build" },
  { id: "essential", label: "Strictly necessary storage" },
  { id: "analytics", label: "Analytics" },
  { id: "advertising", label: "Advertising and tracking" },
  { id: "local-storage", label: "Local storage" },
  { id: "managing", label: "Managing cookies" },
  { id: "future", label: "If this changes" },
  { id: "contact", label: "Contact" },
];

export default function CookiePolicyPage() {
  return (
    <LegalLayout
      title="Cookie policy"
      eyebrow="Legal"
      intro="This build of The Motoring Index uses no analytics or advertising cookies. This page explains what is stored, why, and what would change if tracking were introduced."
      updated="7 December 2026"
      path="/cookie-policy"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Cookie policy", path: "/cookie-policy" },
      ]}
      sections={sections}
    >
      <p className="lead">
        No advertising cookies, no analytics scripts, no cross-site tracking pixels. The only
        browser storage in this build supports site functionality and a local content desk.
      </p>

      <h2 id="what-are-cookies">What cookies are</h2>
      <p>
        Cookies are small text files a website can ask your browser to store. They are used for
        things like keeping you signed in, remembering preferences or measuring how a site is used.
        Similar technologies include local storage, session storage and pixels.
      </p>
      <p>
        Under UK rules, strictly necessary storage can be used without consent. Non-essential
        storage — analytics, advertising, some personalisation — requires clear consent before it is
        set, and must be easy to refuse.
      </p>

      <h2 id="our-position">Our position in this build</h2>
      <p>
        This version of the site does not load Google Analytics, advertising networks, affiliate
        tracking scripts, heat-mapping tools or social media pixels. We do not set a cookie to
        recognise you across sites, and we do not sell audience data.
      </p>
      <p>
        Because there are no non-essential cookies, the site does not show a cookie consent banner.
        A banner that only says “accept” without a genuine choice would not be compliance; adding
        one without tracking would be noise.
      </p>

      <h2 id="essential">Strictly necessary storage</h2>
      <p>
        The site may use a small amount of browser storage that is necessary for it to function
        securely and as expected. This can include:
      </p>
      <ul>
        <li>
          <strong>Interface state</strong> — for example remembering that a menu or notice has been
          dismissed during your visit.
        </li>
        <li>
          <strong>Security functions</strong> — anti-abuse measures applied by the hosting
          infrastructure, where enabled.
        </li>
      </ul>
      <p>
        These do not identify you for advertising and are not used to build a profile.
      </p>

      <h2 id="analytics">Analytics</h2>
      <p>
        We do not currently measure traffic with an analytics product. This is a deliberate choice
        for the launch build: we would rather collect less and explain more.
      </p>
      <p>
        If we introduce privacy-respecting analytics in future, we will name the provider, explain
        what it records, set a retention period and — where the law requires consent — ask before
        loading it. Refusing analytics will not restrict access to articles or tools.
      </p>

      <h2 id="advertising">Advertising and tracking</h2>
      <p>
        There are no advertising cookies, retargeting pixels or data-broker tags on this site. We do
        not run programmatic display advertising. Sponsored partner features, such as the Digital
        Infohub box, are rendered as page content and do not set tracking cookies of their own; the
        external link opens Digital Infohub&apos;s site, where its own policies apply.
      </p>

      <h2 id="local-storage">Local storage</h2>
      <p>
        Local storage is a browser feature that keeps data on your device until it is cleared. It is
        not sent to the server automatically.
      </p>
      <ul>
        <li>
          <strong>Content desk (<code>/admin</code>):</strong> the local editorial workspace stores
          draft content and settings in your browser so you can work on it without a server. It is a
          demonstration workspace, not a live publishing system.
        </li>
        <li>
          <strong>Interactive checklists:</strong> ticked inspection or selling items may be stored
          locally so a refresh does not lose progress.
        </li>
      </ul>
      <p>
        This information stays in your browser. You can remove it at any time by clearing site data
        for this domain.
      </p>

      <h2 id="managing">Managing cookies</h2>
      <p>
        You can control cookies and site data through your browser settings. Most browsers let you
        block third-party cookies, clear storage for a specific site, or delete everything when you
        close the window. Blocking strictly necessary storage may affect how parts of a site behave,
        but it will not prevent you reading editorial content or using the calculators.
      </p>
      <p>
        For guidance, see the help pages of your browser. The Information Commissioner&apos;s Office
        also publishes consumer guidance on cookies at{" "}
        <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
          ico.org.uk
        </a>
        .
      </p>

      <h2 id="future">If this changes</h2>
      <p>
        If we add analytics, embedding, advertising or affiliate tracking, this policy will be
        updated before those features go live. Non-essential tracking will not be set before you
        have a genuine choice, and the choice will be as easy to refuse as to accept. We will not
        reinterpret a previous “accept” as consent to a new purpose.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Questions about cookies or browser storage can go through the{" "}
        <Link href="/about/contact">contact page</Link>. For how personal data is handled more
        generally, see the{" "}
        <Link href="/privacy-policy">privacy policy</Link>.
      </p>
    </LegalLayout>
  );
}
