import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ContactForm } from "@/components/site/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import { Info } from "@/components/ui/icons";
import { absoluteUrl, buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact The Motoring Index",
  description:
    "Contact the editorial desk about a correction, a commercial partnership, accessibility feedback or a privacy request.",
  path: "/about/contact",
});

const routes = [
  {
    title: "Editorial and corrections",
    body: "Story tips, factual corrections, clarifications and complaints about editorial conduct. Select “Correction request” in the form if a published page is wrong.",
    link: { label: "Corrections policy", href: "/about/corrections-policy" },
  },
  {
    title: "Commercial and partnerships",
    body: "Sponsored partner features, future affiliate relationships and licensing. Commercial enquiries do not include advance sight of reviews or any influence over scores.",
    link: { label: "Sponsored content policy", href: "/sponsored-content-policy" },
  },
  {
    title: "Accessibility",
    body: "Report a barrier you have encountered, including the page, the browser or assistive technology you were using, and what happened.",
    link: { label: "Accessibility statement", href: "/accessibility" },
  },
  {
    title: "Privacy and data",
    body: "Ask a question about this site's privacy position or exercise a UK GDPR right. Note that the site does not store calculator inputs or contact-form messages.",
    link: { label: "Privacy policy", href: "/privacy-policy" },
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Contact", path: "/about/contact" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact The Motoring Index",
            url: absoluteUrl("/about/contact"),
            about: {
              "@type": "NewsMediaOrganization",
              name: "The Motoring Index",
              email: site.email,
            },
          },
        ]}
      />

      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Contact", path: "/about/contact" },
            ]}
          />
          <p className="eyebrow mb-3">Contact</p>
          <h1 className="max-w-3xl text-[2.15rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-[2.9rem]">
            Talk to the desk.
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
            Corrections, editorial questions, commercial enquiries and accessibility reports all
            reach the publisher's editorial team. Choose the route that fits and include the detail
            we need to act.
          </p>
        </div>
      </section>

      <div className="shell py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <section aria-labelledby="contact-form">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-1">Send a message</p>
                <h2 id="contact-form" className="text-xl font-semibold">
                  How the form works
                </h2>
              </div>
              <span className="tag">No data stored</span>
            </div>
            <ContactForm />
            <div className="mt-6 flex gap-2.5 border border-line bg-paper-deep/50 p-4">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <p className="text-xs leading-relaxed text-graphite">
                The form composes an email in your own email application. The website has no
                contact-form database, does not receive the message and does not store the fields.
                If your device has no email app configured, use the address shown alongside.
              </p>
            </div>
          </section>

          <aside className="space-y-7">
            <div className="border border-line bg-white p-5">
              <p className="eyebrow mb-3">Where messages go</p>
              <p className="mb-3 text-xs leading-relaxed text-graphite">
                The dedicated Motoring Index mailbox is being set up. Until it is active, messages
                go to the publisher's Digital Infohub inbox at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="underline decoration-line underline-offset-2 hover:text-accent"
                >
                  {site.email}
                </a>
                .
              </p>
              <ul className="space-y-3 text-sm">
                <li>
                  <span className="block font-medium text-ink">Editorial &amp; corrections</span>
                  <span className="text-xs leading-relaxed text-graphite">
                    Read by the editorial desk. Correction targets are set out in the corrections
                    policy.
                  </span>
                </li>
                <li className="border-t border-line pt-3">
                  <span className="block font-medium text-ink">Commercial partnerships</span>
                  <span className="text-xs leading-relaxed text-graphite">
                    Treated separately from editorial. No advance review sight or score approval.
                  </span>
                </li>
                <li className="border-t border-line pt-3">
                  <span className="block font-medium text-ink">Accessibility feedback</span>
                  <span className="text-xs leading-relaxed text-graphite">
                    Prioritised as a usability issue and logged against the page concerned.
                  </span>
                </li>
              </ul>
            </div>

            <div className="border border-line bg-white p-5">
              <p className="eyebrow mb-2">Before launch</p>
              <p className="text-sm leading-relaxed text-graphite">
                This is a launch build of the publication. No phone number, registered office,
                company number or DPO has been invented for this page because those details have not
                been supplied. The dedicated editorial mailbox is not active yet; messages currently
                reach the publisher's Digital Infohub inbox. Full contact details and any statutory
                disclosures will be confirmed here before the site is presented as a live commercial
                publication.
              </p>
            </div>

            <div className="border border-line bg-paper-deep/50 p-5">
              <p className="eyebrow mb-2">Response aim</p>
              <p className="text-sm leading-relaxed text-graphite">
                We aim to acknowledge messages within three working days. Corrections are handled
                under the published{" "}
                <Link href="/about/corrections-policy" className="underline underline-offset-2 hover:text-accent">
                  corrections policy
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>

        <section className="mt-12 border-t border-ink/20 pt-8" aria-labelledby="contact-routes">
          <h2 id="contact-routes" className="text-2xl font-semibold">
            What each route covers
          </h2>
          <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
            {routes.map((route) => (
              <div key={route.title} className="bg-paper p-5">
                <h3 className="text-[0.95rem] font-semibold text-ink">{route.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-graphite">{route.body}</p>
                <Link href={route.link.href} className="mt-3 inline-flex text-xs font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent">
                  {route.link.label}
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
