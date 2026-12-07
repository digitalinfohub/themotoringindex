import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/site/legal-layout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy policy",
  description:
    "How The Motoring Index handles personal data: local-only calculators, a mailto contact form, browser storage and your UK GDPR rights.",
  path: "/privacy-policy",
});

const sections = [
  { id: "who-we-are", label: "Who we are" },
  { id: "scope", label: "Scope of this policy" },
  { id: "calculators", label: "Calculators and tools" },
  { id: "information", label: "Information you provide" },
  { id: "newsletter", label: "Newsletter" },
  { id: "storage", label: "Cookies and browser storage" },
  { id: "logs", label: "Hosting and security logs" },
  { id: "legal-bases", label: "Legal bases" },
  { id: "sharing", label: "Sharing and processors" },
  { id: "retention", label: "Retention" },
  { id: "rights", label: "Your rights" },
  { id: "children", label: "Children" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy policy"
      eyebrow="Legal"
      intro="The Motoring Index is built to collect as little personal data as possible. This policy explains what happens when you use the site, in plain English."
      updated="7 December 2026"
      path="/privacy-policy"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Privacy policy", path: "/privacy-policy" },
      ]}
      sections={sections}
    >
      <p className="lead">
        The short version: the calculators run in your browser and do not send your inputs
        anywhere. The contact form composes an email in your own email app. This build uses no
        analytics or advertising cookies.
      </p>

      <h2 id="who-we-are">Who we are</h2>
      <p>
        The Motoring Index is the publication name used for this website. For the purposes of UK
        data protection law, the publisher of The Motoring Index is the data controller for personal
        data processed through the site.
      </p>
      <p>
        This is a launch build. The legal entity, registered address and any company or VAT
        registration number will be published here before the site is operated as a live commercial
        publication. We have not invented those details for this policy.
      </p>

      <h2 id="scope">Scope of this policy</h2>
      <p>
        This policy covers The Motoring Index website and its pages, tools and editorial content.
        It does not cover third-party websites we link to, including manufacturer sites,
        government services, charging networks and{" "}
        <a href="https://digitalinfohub.net" target="_blank" rel="noopener noreferrer">
          Digital Infohub
        </a>
        . Those sites have their own privacy notices.
      </p>

      <h2 id="calculators">Calculators and tools</h2>
      <p>
        Every calculator on this site runs entirely in your browser using client-side code. The
        values you enter — income, mileage, finance figures, vehicle details and so on — are not
        transmitted to our servers, not logged and not stored by us.
      </p>
      <p>
        Some interactive tools, such as the inspection checklist, may remember ticked items in your
        browser&apos;s local storage so that a refresh does not lose your progress. That information
        stays on your device and is not visible to us. You can clear it by clearing site data in your
        browser.
      </p>
      <p>
        We do not require an account to use any tool, and we do not ask for your name, email or
        phone number to produce a result.
      </p>

      <h2 id="information">Information you provide</h2>
      <p>
        The contact page uses a mailto form: when you submit it, your device opens your own email
        application with a message ready to send. The website does not receive or store what you
        typed. If you choose to send the email, your email provider and the inbox we use will process
        the message, your email address and any information you include.
      </p>
      <p>
        We use that correspondence to respond to your enquiry, correct an article, handle a
        complaint or discuss a commercial matter. Do not send passwords, bank details, identity
        documents or other sensitive information.
      </p>
      <p>
        If you email us directly, the same applies. Emails may be retained for as long as needed to
        resolve the matter and to meet legal or record-keeping obligations.
      </p>

      <h2 id="newsletter">Newsletter</h2>
      <p>
        The site includes a newsletter sign-up area, but email delivery is not connected in this
        build. Nothing entered into the newsletter field is sent, stored or added to a mailing list.
        The form explains this when submitted.
      </p>
      <p>
        Before a newsletter is operated, this policy will name the email provider, set out the
        consent wording and explain how to unsubscribe. We will not add readers to a list without a
        clear, affirmative opt-in.
      </p>

      <h2 id="storage">Cookies and browser storage</h2>
      <p>
        This build sets no analytics, advertising or cross-site tracking cookies. The content desk
        at <code>/admin</code> is a local drafting workspace that stores its working data in your
        browser&apos;s local storage; it is not a server-side account system and is not indexed by
        search engines. Clearing site data removes it.
      </p>
      <p>
        The site may use strictly necessary browser storage for functionality such as remembering a
        dismissed interface state. Our{" "}
        <Link href="/cookie-policy">cookie policy</Link> explains the position in more detail,
        including what would change if analytics were introduced.
      </p>

      <h2 id="logs">Hosting and security logs</h2>
      <p>
        The hosting infrastructure that serves this site may process standard technical request
        data — such as an IP address, browser user agent, requested URL and timestamp — for security,
        abuse prevention and service reliability. Those logs are not used to build advertising
        profiles, and we do not combine them with calculator inputs (which never reach the server).
      </p>
      <p>
        The hosting provider and specific retention periods will be confirmed in this policy before
        commercial launch. Where a provider acts as a processor, it is expected to handle data under
        a written agreement and appropriate safeguards.
      </p>

      <h2 id="legal-bases">Legal bases</h2>
      <p>Where UK GDPR applies, we rely on the following legal bases:</p>
      <ul>
        <li>
          <strong>Consent</strong> — for any newsletter subscription or optional analytics, once
          those features exist and you have opted in.
        </li>
        <li>
          <strong>Legitimate interests</strong> — to run and secure the website, respond to
          correspondence, maintain editorial records and prevent abuse.
        </li>
        <li>
          <strong>Legal obligation</strong> — where we must keep or disclose information to comply
          with the law.
        </li>
        <li>
          <strong>Contract</strong> — if you enter into a paid relationship with us in future, to
          perform that contract.
        </li>
      </ul>

      <h2 id="sharing">Sharing and processors</h2>
      <p>
        We do not sell personal data. We may share information with service providers who help run
        the site — for example hosting, email and security providers — under contract and only as
        needed for the service. Digital Infohub, which built and maintains this site, may access
        technical systems for development and support purposes.
      </p>
      <p>
        Some providers may process data outside the UK. Where that happens, we expect appropriate
        safeguards such as the UK International Data Transfer Addendum or an adequacy decision to be
        in place. We do not use personal data for automated decision-making or profiling.
      </p>

      <h2 id="retention">Retention</h2>
      <p>
        Correspondence is kept only as long as needed for the purpose it was sent, including
        handling a correction, resolving a complaint or maintaining a record of an editorial
        decision. Technical logs are kept for the short period needed for security and reliability,
        as configured by the hosting provider. Local storage remains on your device until you clear
        it.
      </p>

      <h2 id="rights">Your rights</h2>
      <p>Under UK data protection law you have the right to:</p>
      <ul>
        <li>be informed about how your data is used;</li>
        <li>access a copy of personal data we hold about you;</li>
        <li>ask us to correct inaccurate data;</li>
        <li>ask us to erase data where there is no good reason for us to keep it;</li>
        <li>restrict or object to certain processing;</li>
        <li>receive data you provided in a portable format, where applicable;</li>
        <li>withdraw consent at any time, where processing is based on consent.</li>
      </ul>
      <p>
        To exercise a right, use the{" "}
        <Link href="/about/contact">contact page</Link> and select{" "}
        <strong>Privacy or data request</strong>. We will respond within the period required by law
        (normally one month) and may ask for information to verify identity. There is no fee for a
        normal request.
      </p>
      <p>
        If you are unhappy with how we have handled your data, you can complain to the Information
        Commissioner&apos;s Office at{" "}
        <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
          ico.org.uk
        </a>
        . We would appreciate the chance to resolve it first.
      </p>

      <h2 id="children">Children</h2>
      <p>
        The site is intended for a general motoring audience and is not directed at children under
        13. We do not knowingly collect personal data from children. If you believe a child has sent
        us personal information, contact us and we will delete it.
      </p>

      <h2 id="changes">Changes</h2>
      <p>
        We will update this policy when the site&apos;s features change — for example when a
        newsletter provider, analytics tool or account system is introduced. The date at the top
        shows when the policy was last revised. Material changes will be explained on this page.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Privacy questions should go through the{" "}
        <Link href="/about/contact">contact page</Link>, selecting “Privacy or data request”. Do not
        include sensitive documents in a first message.
      </p>
    </LegalLayout>
  );
}
