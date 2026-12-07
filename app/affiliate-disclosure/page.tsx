import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/site/legal-layout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Affiliate disclosure",
  description:
    "How The Motoring Index would label and disclose affiliate links, and why commercial relationships do not influence editorial verdicts.",
  path: "/affiliate-disclosure",
});

const sections = [
  { id: "current-position", label: "Current position" },
  { id: "what-is-affiliate", label: "What an affiliate link is" },
  { id: "how-labelled", label: "How we label links" },
  { id: "editorial", label: "Editorial independence" },
  { id: "partner-feature", label: "Partner features" },
  { id: "question", label: "Questions" },
];

export default function AffiliateDisclosurePage() {
  return (
    <LegalLayout
      title="Affiliate disclosure"
      eyebrow="Legal"
      intro="If The Motoring Index earns money from a link, readers should know before they click. This page explains the policy — and the current position in this build."
      updated="7 December 2026"
      path="/affiliate-disclosure"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Affiliate disclosure", path: "/affiliate-disclosure" },
      ]}
      sections={sections}
    >
      <p className="lead">
        No affiliate links are live on this site in its current build. This disclosure sets out the
        standard we will apply before any are introduced.
      </p>

      <h2 id="current-position">Current position</h2>
      <p>
        The Motoring Index does not currently use affiliate links. No reader is directed to a
        commercial partner through a tracked link that pays us a commission. The Digital Infohub
        partner box on the About page and selected resource pages is a sponsored partner feature,
        not an affiliate link, and is labelled as sponsored.
      </p>
      <p>
        If affiliate links are introduced, this page and the relevant articles will be updated
        before those links go live. We will not retroactively turn existing editorial links into
        affiliate links without telling readers.
      </p>

      <h2 id="what-is-affiliate">What an affiliate link is</h2>
      <p>
        An affiliate link is a link to a retailer or service with a tracking identifier. If you
        click it and buy something, the publisher may receive a commission or a referral fee. The
        price you pay should not change, but the seller may pay the publisher a share of the
        transaction.
      </p>
      <p>
        Affiliate arrangements can cover car buying services, insurance, breakdown cover, tyres,
        charging, finance referrals or accessories. They do not apply to our own tools, which are
        free and do not require a purchase.
      </p>

      <h2 id="how-labelled">How we label links</h2>
      <p>If we use an affiliate link, we will:</p>
      <ul>
        <li>
          include a clear disclosure near the top of the article, not buried in a footer;
        </li>
        <li>
          add a visible label such as “Affiliate link” or “Ad” next to the link or button where
          practical;
        </li>
        <li>
          explain what we may earn and whether it costs the reader anything;
        </li>
        <li>
          keep the disclosure understandable without requiring a click to another page;
        </li>
        <li>
          never disguise a link as a neutral editorial recommendation or a government service.
        </li>
      </ul>
      <p>
        We will not use automatic link insertion that changes the meaning of an article. Any
        commercial link must be relevant to the sentence it appears in.
      </p>

      <h2 id="editorial">Editorial independence</h2>
      <p>
        Commercial relationships do not determine review scores, rankings or verdicts. A car does
        not become better because a related service pays commission, and a product is not omitted
        from a guide simply because no affiliate relationship exists.
      </p>
      <p>
        Our editorial standards require that:
      </p>
      <ul>
        <li>scores are set before any commercial discussion and are not negotiable;</li>
        <li>partners do not see reviews before publication;</li>
        <li>a paid relationship cannot buy a place in a best-of list;</li>
        <li>
          where a recommendation is commercially connected, the connection is disclosed at the
          point of use.
        </li>
      </ul>
      <p>
        Read the full{" "}
        <Link href="/about/editorial-standards">editorial standards</Link> and{" "}
        <Link href="/about/review-methodology">review methodology</Link>.
      </p>

      <h2 id="partner-feature">Partner features</h2>
      <p>
        A sponsored partner feature is content paid for by a partner and labelled as sponsored. It
        is not an editorial recommendation. The Digital Infohub box that appears on this site is an
        example: it explains who built the website and links to Digital Infohub&apos;s own site. It
        does not affect our car reviews.
      </p>
      <p>
        Sponsored content is governed by the{" "}
        <Link href="/sponsored-content-policy">sponsored content policy</Link>, which sets out how
        paid material is separated from editorial.
      </p>

      <h2 id="question">Questions</h2>
      <p>
        If a commercial relationship is unclear on any page, ask us through the{" "}
        <Link href="/about/contact">contact page</Link> and select{" "}
        <strong>Commercial or partnership</strong>. We would rather clarify a link than have a
        reader wonder whether a recommendation was bought.
      </p>
      <p>
        This disclosure is reviewed whenever commercial arrangements change and at least annually.
        The date at the top of the page shows the last revision.
      </p>
    </LegalLayout>
  );
}
