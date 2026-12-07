import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/site/legal-layout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Editorial standards",
  description:
    "How The Motoring Index sources, writes, labels and corrects its journalism, and how editorial independence is protected.",
  path: "/about/editorial-standards",
});

const sections = [
  { id: "our-approach", label: "Our approach" },
  { id: "accuracy", label: "Accuracy and sourcing" },
  { id: "news-and-comment", label: "News, comment and analysis" },
  { id: "reviews", label: "Reviews and scores" },
  { id: "commercial", label: "Commercial content and independence" },
  { id: "automation", label: "Automation and editorial tools" },
  { id: "corrections", label: "Corrections and complaints" },
  { id: "contact", label: "Contact" },
];

export default function EditorialStandardsPage() {
  return (
    <LegalLayout
      title="Editorial standards"
      eyebrow="Trust & standards"
      intro="The rules we apply to everything we publish: how we source information, distinguish reporting from comment, label reviews and commercial material, and correct mistakes."
      updated="7 December 2026"
      path="/about/editorial-standards"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Editorial standards", path: "/about/editorial-standards" },
      ]}
      sections={sections}
    >
      <p className="lead">
        The Motoring Index is an independent UK motoring publication. Our usefulness depends on
        readers being able to tell what we know, what we think and what we are being paid for.
        These standards are the operating rules behind that distinction.
      </p>

      <h2 id="our-approach">Our approach</h2>
      <p>
        We publish for people making real decisions about real money: choosing a car, arranging
        finance, insuring it, servicing it and eventually selling it. That means we favour clear
        explanations over hype, total costs over headline prices, and evidence over assertion.
      </p>
      <p>
        Our editorial desk writes and edits the site&apos;s articles, guides and review copy. We do
        not publish content under invented expert identities, and we do not present a single
        source as a consensus when it is not.
      </p>
      <p>
        Where a subject is moving quickly — tax rates, grants, charging prices or regulation, for
        example — we date the figures we use and tell readers to verify the current position with
        the official source before acting.
      </p>

      <h2 id="accuracy">Accuracy and sourcing</h2>
      <p>
        Every factual claim should be traceable to a source we would be willing to link to. We
        prefer primary sources: government publications, regulators, manufacturer technical data,
        independent safety testers and published research. Secondary reporting is acceptable when
        it is reliable and attributed, but it is not a substitute for checking the underlying
        figure.
      </p>
      <ul>
        <li>
          <strong>Figures are dated.</strong> A price, tax rate or energy tariff is only useful with
          the date and context attached.
        </li>
        <li>
          <strong>Estimates are labelled.</strong> If we are modelling rather than reporting, the
          article says so and explains the assumptions.
        </li>
        <li>
          <strong>We do not invent data.</strong> No fabricated statistics, survey results,
          quotations, prices or market movements. Where a reliable figure is unavailable, we say so
          or leave the number out.
        </li>
        <li>
          <strong>Corrections are visible.</strong> When a material error is established, we correct
          it promptly and mark the change rather than quietly editing the record.
        </li>
      </ul>

      <h2 id="news-and-comment">News, comment and analysis</h2>
      <p>
        We keep reporting and opinion distinct. A news piece sets out what has happened and what is
        known; an analysis piece explains what it may mean; a comment piece argues a position. The
        form of the article should be clear from the headline, standfirst and category, and we avoid
        presenting an opinion as a reported fact.
      </p>
      <p>
        Automotive news is frequently characterised by press releases, leaked plans and
        unattributed briefings. We describe claims as claims, attribute them, and avoid writing a
        definitive story out of a single unverified report. We do not republish press releases as
        journalism.
      </p>

      <h2 id="reviews">Reviews and scores</h2>
      <p>
        Every car review states its <strong>basis</strong>: research-based or road test. A
        research-based review draws on manufacturer-published specifications, independent test
        data, safety results and owner evidence. It is not a claim that we have physically driven
        the car, and we do not use language that implies otherwise.
      </p>
      <p>
        Scores use ten consistent categories and a 0–10 scale. The overall score is the average of
        those categories, rounded, and does not include commercial considerations. We do not accept
        payment, gifts, travel or advertising in exchange for a score, a ranking or a verdict.
      </p>
      <p>
        Read the full{" "}
        <Link href="/about/review-methodology">review methodology</Link> for the category
        definitions, verdict bands and update policy.
      </p>

      <h2 id="commercial">Commercial content and independence</h2>
      <p>
        Commercial relationships are disclosed at the point of use. Sponsored partner features —
        including the Digital Infohub box used on this site — are labelled as sponsored, kept
        visually separate from editorial, and excluded from review scores. Sponsored content is not
        written to look like independent journalism.
      </p>
      <p>
        If we introduce affiliate links, they will be identified as such and disclosed in the
        article and in the site-wide{" "}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link>. A commission may influence
        whether we include a link; it never influences a verdict, a score or the substance of an
        article.
      </p>
      <p>
        Commercial partners do not receive advance sight of reviews, do not approve copy and cannot
        commission a favourable assessment. Any partnership that cannot meet those conditions is
        declined.
      </p>

      <h2 id="automation">Automation and editorial tools</h2>
      <p>
        We may use software — including language-model tools — to help organise research, draft
        structure or check consistency. Every published article is reviewed and edited by the
        editorial desk, which remains responsible for its accuracy and tone. Automated tools do not
        set review scores, produce verdicts or write the final published assessment of a vehicle.
      </p>
      <p>
        We do not use automated systems to fabricate quotes, sources or data, and we do not publish
        machine-generated imagery as if it were a photograph of a specific car. Where photography
        is illustrative rather than a depiction of the exact model, the page says so.
      </p>

      <h2 id="corrections">Corrections and complaints</h2>
      <p>
        We would rather be corrected than be wrong. Errors of fact are corrected promptly; material
        corrections are marked with a note and the date. If you disagree with a judgement rather
        than a fact, we will consider the argument and may publish a clarification — but we will not
        change a verdict simply because a manufacturer or reader dislikes it.
      </p>
      <p>
        Our{" "}
        <Link href="/about/corrections-policy">corrections policy</Link> sets out how to report a
        problem and what happens next, including target response times.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Editorial enquiries, corrections, commercial questions and accessibility feedback all go
        through the{" "}
        <Link href="/about/contact">contact page</Link>. Please include the article URL and, where
        relevant, the source you believe is correct.
      </p>
      <p>
        These standards are reviewed as the publication develops. The date at the top of this page
        shows when they were last updated.
      </p>
    </LegalLayout>
  );
}
