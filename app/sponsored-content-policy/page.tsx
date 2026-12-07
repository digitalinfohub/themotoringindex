import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/site/legal-layout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Sponsored content policy",
  description:
    "How The Motoring Index labels sponsored and partner content, protects editorial independence and refuses paid review scores.",
  path: "/sponsored-content-policy",
});

const sections = [
  { id: "principles", label: "Principles" },
  { id: "definitions", label: "What counts as sponsored" },
  { id: "labelling", label: "How we label it" },
  { id: "digital-infohub", label: "The Digital Infohub partnership" },
  { id: "not-for-sale", label: "What cannot be bought" },
  { id: "process", label: "Approval and review" },
  { id: "complaints", label: "Concerns" },
];

export default function SponsoredContentPolicyPage() {
  return (
    <LegalLayout
      title="Sponsored content policy"
      eyebrow="Legal"
      intro="Commercial partnerships should be obvious, relevant and separate from editorial judgement. This policy explains the boundary and how it is enforced."
      updated="7 December 2026"
      path="/sponsored-content-policy"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Sponsored content policy", path: "/sponsored-content-policy" },
      ]}
      sections={sections}
      showPartner
    >
      <p className="lead">
        A sponsor can pay for clearly labelled placement. A sponsor cannot pay for a score, a
        verdict, a ranking or the appearance of independent editorial endorsement.
      </p>

      <h2 id="principles">Principles</h2>
      <p>
        The Motoring Index is funded partly by commercial partnerships. That is legitimate, and it
        keeps the editorial content and tools free. The condition is transparency: readers must be
        able to tell commercial material from independent journalism without effort.
      </p>
      <p>Our approach rests on four rules:</p>
      <ul>
        <li>
          <strong>Separation.</strong> Sponsored material is visually and editorially distinct from
          our own content.
        </li>
        <li>
          <strong>Labelling.</strong> The word “sponsored” or “partner” appears clearly, not in
          tiny print at the bottom.
        </li>
        <li>
          <strong>Relevance.</strong> A partner must be relevant to the audience. We do not accept
          unrelated advertising dressed as advice.
        </li>
        <li>
          <strong>No influence.</strong> Commercial relationships do not change editorial verdicts,
          scores or coverage decisions.
        </li>
      </ul>

      <h2 id="definitions">What counts as sponsored</h2>
      <p>
        Sponsored content includes any material for which a third party pays, or provides
        significant value, in exchange for placement or production. It includes:
      </p>
      <ul>
        <li>paid partner features and advertorials;</li>
        <li>commercially funded guides or explainers;</li>
        <li>paid placements in newsletters or on section pages;</li>
        <li>a partner box promoting the organisation that built the site;</li>
        <li>any content where the partner has approval over the words or images.</li>
      </ul>
      <p>
        It does not include independent editorial that happens to mention a company, nor affiliate
        links (covered by the{" "}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link>).
      </p>

      <h2 id="labelling">How we label it</h2>
      <p>
        Sponsored material carries a visible “Sponsored” or “Partner” label near the top, in a style
        consistent with the site&apos;s design. Where the material sits alongside editorial, it is
        visually separated and never presented in the same card grid without a label.
      </p>
      <p>
        We do not use euphemisms such as “brought to you by” without also saying that the content is
        paid for. A partner does not get to approve the wording of the label, move it below the fold
        or make it the same colour as the background.
      </p>

      <h2 id="digital-infohub">The Digital Infohub partnership</h2>
      <p>
        The Motoring Index was designed and built by{" "}
        <a href="https://digitalinfohub.net" target="_blank" rel="noopener noreferrer">
          Digital Infohub
        </a>
        , an independent digital technology and information platform. The relationship is disclosed
        in the permanent footer credit and in a labelled partner box on the About page and selected
        resource pages.
      </p>
      <p>
        That box is a partner feature. It is not an independent editorial recommendation, it does not
        affect any car review, and Digital Infohub has no role in setting scores or verdicts. If
        future sponsored articles or joint editorial projects are added, they will be labelled
        individually under this policy.
      </p>
      <p>
        We do not invent Digital Infohub content or destination URLs. Where we link to it, the link
        goes to its main site or a genuine published page.
      </p>

      <h2 id="not-for-sale">What cannot be bought</h2>
      <p>
        The following are not for sale at any price:
      </p>
      <ul>
        <li>a review score, star rating or overall verdict;</li>
        <li>a place in a best-of list or a comparison result;</li>
        <li>the removal of a criticism or a negative finding;</li>
        <li>advance sight of a review or approval over editorial copy;</li>
        <li>a claim that a car has been physically tested when it has not;</li>
        <li>the appearance of an independent recommendation for a sponsored product.</li>
      </ul>
      <p>
        A commercial partner may fact-check a specification in a piece that mentions it, but not
        rewrite the assessment or influence the conclusion. Any factual correction follows the{" "}
        <Link href="/about/corrections-policy">corrections policy</Link>.
      </p>

      <h2 id="process">Approval and review</h2>
      <p>
        Potential partnerships are assessed for relevance, accuracy and audience value. Sponsored
        material is drafted separately from editorial, reviewed for compliance with this policy and
        labelled before publication. Partnerships are time-limited where appropriate, and the label
        remains for as long as the material is published.
      </p>
      <p>
        If a sponsored relationship ends, the content is either removed or retained with a note
        explaining the original commercial relationship. We do not quietly convert paid content into
        apparent editorial.
      </p>

      <h2 id="complaints">Concerns</h2>
      <p>
        If you believe a page does not clearly disclose a commercial relationship, contact us via the{" "}
        <Link href="/about/contact">contact page</Link> and select{" "}
        <strong>Commercial or partnership</strong>. We will investigate and, where the criticism is
        justified, correct the labelling and explain the change.
      </p>
    </LegalLayout>
  );
}
