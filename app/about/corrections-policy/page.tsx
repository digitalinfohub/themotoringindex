import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/site/legal-layout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Corrections policy",
  description:
    "How to report an error in The Motoring Index, what happens next, and how we mark corrections and clarifications.",
  path: "/about/corrections-policy",
});

const sections = [
  { id: "commitment", label: "Our commitment" },
  { id: "how-to-report", label: "How to report an error" },
  { id: "what-happens", label: "What happens next" },
  { id: "how-we-mark", label: "How corrections are marked" },
  { id: "disagreements", label: "Disagreements and clarifications" },
  { id: "contact", label: "Contact" },
];

export default function CorrectionsPolicyPage() {
  return (
    <LegalLayout
      title="Corrections policy"
      eyebrow="Trust & standards"
      intro="We would rather be corrected than be wrong. This page explains how to report a factual error, how quickly we aim to respond and how changes are recorded."
      updated="7 December 2026"
      path="/about/corrections-policy"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Corrections policy", path: "/about/corrections-policy" },
      ]}
      sections={sections}
    >
      <p className="lead">
        Accuracy is a process, not a claim. When we get something wrong, we want to know, fix it
        and tell readers what changed.
      </p>

      <h2 id="commitment">Our commitment</h2>
      <p>
        The Motoring Index corrects factual errors promptly and visibly. We do not quietly change
        an article to remove a mistake, and we do not delete a page to avoid a correction unless
        there is a legal, safety or privacy reason to do so — and in that case we will explain the
        removal where we can.
      </p>
      <p>
        A correction is different from an update. An update reflects new information — a price
        change, a revised specification, a new safety rating — and is noted with the date it
        changed. A correction fixes something that was wrong when it was published.
      </p>

      <h2 id="how-to-report">How to report an error</h2>
      <p>
        Use the{" "}
        <Link href="/about/contact">contact page</Link> and select{" "}
        <strong>Correction request</strong>. If you prefer email, write to the editorial desk at the
        address shown on that page.
      </p>
      <p>To help us resolve it quickly, please include:</p>
      <ul>
        <li>The page URL and, if possible, the headline.</li>
        <li>The sentence or figure you believe is wrong.</li>
        <li>What you believe the correct position is.</li>
        <li>
          A link to a primary source — a government publication, manufacturer document, regulator
          or other verifiable evidence. Screenshots are acceptable if the source is not online.
        </li>
      </ul>
      <p>
        You do not need to be a spokesperson, a manufacturer or a lawyer to raise a correction.
        Readers who spot a wrong figure are doing us a favour.
      </p>

      <h2 id="what-happens">What happens next</h2>
      <p>
        These are targets, not guarantees, but they describe how we intend to work:
      </p>
      <ul>
        <li>
          <strong>Acknowledgement:</strong> within two working days of a report reaching the
          editorial desk.
        </li>
        <li>
          <strong>Simple factual corrections:</strong> normally within five working days once the
          evidence has been checked.
        </li>
        <li>
          <strong>Complex or disputed claims:</strong> we investigate, may seek a response from the
          party concerned, and keep the reporter informed if it takes longer.
        </li>
        <li>
          <strong>Safety-critical information:</strong> prioritised immediately, including out of
          hours where possible.
        </li>
      </ul>
      <p>
        If we conclude that the original article was correct, we will explain why. A correction
        request is not automatically upheld, and we will not change a factual finding to end a
        disagreement.
      </p>

      <h2 id="how-we-mark">How corrections are marked</h2>
      <p>
        Corrections are marked in the article so that readers can see what changed. Depending on
        the severity, we may add:
      </p>
      <ul>
        <li>
          A note at the bottom of the article: <em>“Correction: an earlier version stated X. This
          has been corrected to Y.”</em>
        </li>
        <li>
          A note at the top for material corrections that affect the substance of the piece or a
          review verdict.
        </li>
        <li>
          A revised “last updated” date, where the page already carries one.
        </li>
        <li>
          A correction on any social post that repeated the error, where the post is still
          accessible to us.
        </li>
      </ul>
      <p>
        Minor typographical and formatting fixes may be made without a public note, provided they do
        not change the meaning of a sentence, a figure or a verdict.
      </p>

      <h2 id="disagreements">Disagreements and clarifications</h2>
      <p>
        A review score, a verdict or an opinion is editorial judgement, not a factual claim. If you
        disagree with a judgement, tell us why and point to evidence we may have missed. We will
        consider it and may publish a clarification or update the assessment if the evidence
        warrants it.
      </p>
      <p>
        We do not remove or change a verdict because a manufacturer, dealer or commercial partner
        objects. Commercial relationships do not create a right of approval, and our{" "}
        <Link href="/about/editorial-standards">editorial standards</Link> explain how that
        independence is protected.
      </p>
      <p>
        Where a person or organisation believes an article unfairly criticises them, they can ask
        for a right of reply. We will consider publishing a response where it is proportionate and
        adds relevant information for readers.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Correction requests, clarifications and complaints all go through the{" "}
        <Link href="/about/contact">contact page</Link>. Please use the subject option{" "}
        <strong>Correction request</strong> so the message reaches the editorial desk with the right
        context.
      </p>
      <p>
        If a complaint about editorial conduct cannot be resolved with the desk, ask for it to be
        escalated to the publisher. We will acknowledge escalation requests and explain the next
        step. We do not promise compensation, and this policy does not limit any legal rights you
        may have.
      </p>
    </LegalLayout>
  );
}
