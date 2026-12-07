import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/site/legal-layout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Accessibility statement",
  description:
    "The Motoring Index's accessibility commitments, implemented features, known limitations and how to report a barrier.",
  path: "/accessibility",
});

const sections = [
  { id: "commitment", label: "Our commitment" },
  { id: "measures", label: "What we have implemented" },
  { id: "forms", label: "Forms and interaction" },
  { id: "limitations", label: "Known limitations" },
  { id: "assessment", label: "How we assess the site" },
  { id: "feedback", label: "Reporting a barrier" },
  { id: "enforcement", label: "Enforcement" },
];

export default function AccessibilityPage() {
  return (
    <LegalLayout
      title="Accessibility statement"
      eyebrow="Legal"
      intro="This statement explains the accessibility standard we are working towards, what this build already does, where it falls short and how to tell us about a barrier."
      updated="7 December 2026"
      path="/accessibility"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Accessibility statement", path: "/accessibility" },
      ]}
      sections={sections}
    >
      <p className="lead">
        We want The Motoring Index to be usable by as many people as possible, including readers who
        use a keyboard, a screen reader, magnification or reduced motion. This statement is an honest
        account of where we are, not a badge.
      </p>

      <h2 id="commitment">Our commitment</h2>
      <p>
        This site is designed to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level
        AA. We treat accessibility as part of editorial quality: if a guide cannot be read or a
        calculator cannot be used, it is not finished.
      </p>
      <p>
        The site is not currently certified as fully conformant. This build has not been
        independently audited, and we do not claim a conformance level we have not verified. The
        sections below describe what has been implemented and what still needs work.
      </p>

      <h2 id="measures">What we have implemented</h2>
      <ul>
        <li>
          <strong>Semantic structure.</strong> Pages use landmark regions, a single main heading and
          a logical heading hierarchy. Navigation and footer are labelled navigation regions.
        </li>
        <li>
          <strong>Keyboard access.</strong> Links, buttons, menus, accordions and calculator fields
          can be reached and operated with a keyboard. A “skip to content” link is the first
          focusable item on the page.
        </li>
        <li>
          <strong>Visible focus.</strong> Interactive elements show a clear focus indicator rather
          than relying on the browser default alone.
        </li>
        <li>
          <strong>Colour and contrast.</strong> Text and interface colours are chosen for contrast
          against the paper and charcoal backgrounds. Colour is not the only way meaning is conveyed
          in scores, filters or form errors.
        </li>
        <li>
          <strong>Reduced motion.</strong> The site respects “prefers-reduced-motion” and reduces
          animation and smooth scrolling accordingly.
        </li>
        <li>
          <strong>Text alternatives.</strong> Images have descriptive alternative text or are marked
          decorative. Charts and scores carry text equivalents.
        </li>
        <li>
          <strong>No autoplay.</strong> There is no autoplaying audio or video, and no carousel that
          moves without user control.
        </li>
        <li>
          <strong>Responsive layout.</strong> Pages reflow on small screens and support zoom without
          requiring horizontal scrolling for body text.
        </li>
      </ul>

      <h2 id="forms">Forms and interaction</h2>
      <p>
        Calculator and contact fields have visible labels, not placeholder-only labels. Inputs are
        associated with their labels and hints, errors are announced in text, and required fields
        are described. The contact form is a mailto form: it opens your email application rather than
        submitting to a server, and this is explained on the page.
      </p>
      <p>
        Interactive filters and checklists use standard HTML controls, so browser and assistive
        technology settings continue to work. Tool results update without a page reload; where a
        result changes, the interface keeps the result adjacent to the inputs rather than moving
        focus unexpectedly.
      </p>

      <h2 id="limitations">Known limitations</h2>
      <ul>
        <li>
          <strong>Illustrative vehicle photography.</strong> Some images show generic cars rather
          than the exact model reviewed. Captions and labels say this, but the visual difference may
          be unhelpful to readers who rely on imagery to identify a car.
        </li>
        <li>
          <strong>Wide tables.</strong> Some comparison and specification tables scroll horizontally
          on narrow screens. This preserves the data rather than hiding columns, but it can be harder
          to navigate with magnification.
        </li>
        <li>
          <strong>Third-party sites.</strong> Links to manufacturers, government services and Digital
          Infohub leave this site. We cannot guarantee their accessibility.
        </li>
        <li>
          <strong>Charts.</strong> Simple bar and score visuals are paired with text values; more
          complex charts may not yet have a fully equivalent data table.
        </li>
        <li>
          <strong>No independent audit.</strong> The site has not been tested by an external
          accessibility auditor or with the full range of assistive technology.
        </li>
      </ul>

      <h2 id="assessment">How we assess the site</h2>
      <p>
        Accessibility is checked during design and development using keyboard-only navigation,
        browser zoom, automated checks for obvious issues and manual review of heading order, labels
        and contrast. Automated tools catch only a proportion of barriers, which is why feedback from
        readers matters.
      </p>
      <p>
        We intend to commission an independent audit before the site is presented as a mature
        commercial publication, and to publish a summary of the findings here.
      </p>

      <h2 id="feedback">Reporting a barrier</h2>
      <p>
        If something on this site is difficult or impossible to use, please tell us. Use the{" "}
        <Link href="/about/contact">contact page</Link> and select{" "}
        <strong>Accessibility feedback</strong>. It helps if you include:
      </p>
      <ul>
        <li>the page URL and what you were trying to do;</li>
        <li>the browser, device and any assistive technology you were using;</li>
        <li>what happened, and what you expected to happen.</li>
      </ul>
      <p>
        We aim to acknowledge accessibility reports within three working days and to fix confirmed
        barriers as soon as reasonably possible. If a fix will take longer, we will explain the
        workaround we can offer in the meantime.
      </p>

      <h2 id="enforcement">Enforcement</h2>
      <p>
        In the UK, providers of services have duties under the Equality Act 2010 to make reasonable
        adjustments. This statement describes our approach but is not legal advice. If you are not
        satisfied with our response, you can ask for the matter to be escalated to the publisher
        through the contact page.
      </p>
      <p>
        This statement will be reviewed when the site changes materially and at least annually. The
        last update date is shown at the top of the page.
      </p>
    </LegalLayout>
  );
}
