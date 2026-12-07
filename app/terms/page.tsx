import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/site/legal-layout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms and conditions",
  description:
    "The terms that apply to using The Motoring Index, including limits on calculators, vehicle data and liability.",
  path: "/terms",
});

const sections = [
  { id: "agreement", label: "Agreement" },
  { id: "use", label: "Using the site" },
  { id: "content", label: "Content and intellectual property" },
  { id: "not-advice", label: "Information, not advice" },
  { id: "vehicle-data", label: "Vehicle data and pricing" },
  { id: "submissions", label: "Messages and submissions" },
  { id: "links", label: "Third-party links" },
  { id: "availability", label: "Availability" },
  { id: "liability", label: "Liability" },
  { id: "law", label: "Governing law" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms and conditions"
      eyebrow="Legal"
      intro="These terms govern your use of The Motoring Index. They are written to be readable, but they are a legal agreement, so please take a moment with them."
      updated="7 December 2026"
      path="/terms"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Terms and conditions", path: "/terms" },
      ]}
      sections={sections}
    >
      <p className="lead">
        By using this website you agree to these terms. If you do not agree, please do not use the
        site. Nothing here affects rights you have under consumer law that cannot be excluded.
      </p>

      <h2 id="agreement">Agreement</h2>
      <p>
        These terms form an agreement between you and the publisher of The Motoring Index. The
        publication is operated under the name The Motoring Index; the legal entity and registered
        details will be published on this site before commercial launch. We have not invented company
        registration details for this build.
      </p>
      <p>
        If you use the site on behalf of an organisation, you confirm that you have authority to
        accept these terms for that organisation.
      </p>

      <h2 id="use">Using the site</h2>
      <p>You may use the site for personal, non-commercial research and information.</p>
      <p>You must not:</p>
      <ul>
        <li>use the site in a way that breaks the law or infringes another person&apos;s rights;</li>
        <li>
          attempt to gain unauthorised access to the site, its servers, the content desk or any
          related system;
        </li>
        <li>
          scrape, copy or republish substantial parts of the site in a way that competes with it or
          misrepresents the source;
        </li>
        <li>
          introduce malware, run denial-of-service attacks, or interfere with the site&apos;s normal
          operation;
        </li>
        <li>
          use automated tools to place excessive load on the calculators or pages without permission;
        </li>
        <li>
          misrepresent yourself as The Motoring Index, Digital Infohub or a contributor to the site.
        </li>
      </ul>
      <p>
        We may suspend or block access where we reasonably believe these rules are being broken or
        where necessary to protect the site or other users.
      </p>

      <h2 id="content">Content and intellectual property</h2>
      <p>
        Unless stated otherwise, the articles, reviews, guides, tool interfaces, design, brand marks
        and original data on this site are owned by or licensed to The Motoring Index. They are
        protected by copyright and other intellectual property rights.
      </p>
      <p>
        You may quote a short extract with a clear attribution and a link to the source page. You
        may not reproduce substantial parts of an article, republish a review in full, or use our
        content to train a commercial model without written permission.
      </p>
      <p>
        Third-party names, vehicle model names and manufacturer marks belong to their respective
        owners. Their use here is descriptive and does not imply endorsement, partnership or
        affiliation.
      </p>

      <h2 id="not-advice">Information, not advice</h2>
      <p>
        The content on this site is general information. It is not financial advice, investment
        advice, legal advice, tax advice, an insurance recommendation or a lending decision.
      </p>
      <p>
        The calculators produce illustrative estimates from the figures you enter and the
        assumptions shown. They do not constitute a quotation, an offer of credit, a credit
        brokerage service, a valuation or an affordability assessment. A lender, insurer, dealer or
        other provider will apply its own criteria and may reach a different result.
      </p>
      <p>
        Before entering a financial agreement, read the provider&apos;s documents and consider
        seeking regulated advice. If you are unsure whether a product is suitable, do not proceed on
        the basis of a calculator output.
      </p>

      <h2 id="vehicle-data">Vehicle data and pricing</h2>
      <p>
        Vehicle specifications, prices and running-cost figures are reference information, not live
        stock, a dealer quotation or a guarantee of availability. Manufacturer data changes; model
        years, trims and software differ; prices vary by retailer and region. Always verify the exact
        vehicle, specification and price with the manufacturer or a dealer before committing.
      </p>
      <p>
        Reviews are editorial assessments. A research-based review is not a physical road test and is
        labelled accordingly. Scores are opinions formed from the evidence available at the time,
        not statements of objective fact. See the{" "}
        <Link href="/about/review-methodology">review methodology</Link>.
      </p>
      <p>
        Nothing on this site is a safety certification. For safety information, consult the
        manufacturer, the relevant regulator and independent crash-test results.
      </p>

      <h2 id="submissions">Messages and submissions</h2>
      <p>
        If you send us a message, correction request or story tip, you confirm that the information
        is accurate to the best of your knowledge and that you have the right to share it. Do not
        send confidential material you are not authorised to disclose.
      </p>
      <p>
        We are not obliged to publish or act on a submission. If we do use information you provide,
        we may verify it independently and may attribute it in the form we consider appropriate
        (including anonymously, where there is a genuine reason). You retain ownership of your
        message; you grant us permission to use it to respond and, where relevant, to correct or
        report a story.
      </p>

      <h2 id="links">Third-party links</h2>
      <p>
        The site links to external websites, including government services, manufacturers, safety
        organisations and Digital Infohub. Those links are provided for convenience and information.
        We do not control those sites and are not responsible for their content, availability,
        security or privacy practices.
      </p>
      <p>
        Some external links may be affiliate links in future. Where that is the case, the link and
        the page will say so, and our{" "}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link> explains the relationship.
      </p>

      <h2 id="availability">Availability</h2>
      <p>
        We aim to keep the site available and accurate, but we do not guarantee uninterrupted access.
        We may change, suspend or withdraw any part of the site, including a tool or article, without
        notice — for example for maintenance, legal reasons or because a feature is being replaced.
      </p>
      <p>
        Where a page is removed for a material reason, we will try to explain the removal, but we are
        not obliged to keep an archive.
      </p>

      <h2 id="liability">Liability</h2>
      <p>
        Nothing in these terms excludes or limits liability for death or personal injury caused by
        negligence, fraud or fraudulent misrepresentation, or any other liability that cannot be
        excluded by law.
      </p>
      <p>
        Subject to that, the site and its content are provided “as is”. To the extent permitted by
        law, we are not liable for loss arising from reliance on general information or calculator
        outputs, including loss of profit, loss of business, loss of data or indirect loss. This does
        not affect your statutory rights as a consumer.
      </p>
      <p>
        You are responsible for keeping your own copies of anything you need. In particular, the
        content desk stores drafts only in your browser and not on our servers; clearing site data
        will remove them.
      </p>

      <h2 id="law">Governing law</h2>
      <p>
        These terms are governed by the laws of England and Wales. The courts of England and Wales
        have exclusive jurisdiction over disputes arising from them, except that consumers may have
        rights to bring proceedings in their home jurisdiction under applicable consumer law.
      </p>
      <p>
        If any provision of these terms is found to be unenforceable, the remaining provisions will
        continue in force.
      </p>

      <h2 id="changes">Changes</h2>
      <p>
        We may update these terms to reflect changes to the site or the law. The revised version
        will appear on this page with a new “last updated” date. Continuing to use the site after a
        change means you accept the revised terms.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Questions about these terms can go through the{" "}
        <Link href="/about/contact">contact page</Link>. For editorial corrections, use the{" "}
        <Link href="/about/corrections-policy">corrections policy</Link>. For how personal data is
        handled, see the <Link href="/privacy-policy">privacy policy</Link>.
      </p>
    </LegalLayout>
  );
}
