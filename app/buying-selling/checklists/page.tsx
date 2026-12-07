import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArrowRight, Check, Clipboard } from "@/components/ui/icons";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car buying and selling checklists",
  description:
    "Two interactive UK car checklists: a 40-point used-car inspection and a complete private-selling checklist, usable on a forecourt or in a driveway.",
  path: "/buying-selling/checklists",
});

const buyingPoints = [
  "Exterior panels, paint and accident repair signs",
  "Interior wear, smells, electrics and warning lights",
  "Tyre condition, matching brands and tread depth",
  "Brake discs, pads and handbrake behaviour",
  "Service history stamps, invoices and cambelt evidence",
  "MOT history, advisories and mileage consistency",
  "V5C, VIN, keeper count and outstanding finance",
  "A proper test drive on different road types",
];

const sellingPoints = [
  "Clean, declutter and fix the obvious faults",
  "Photograph every angle in even daylight",
  "Gather the V5C, MOT, service record and receipts",
  "Write an honest advert with the full specification",
  "Plan safe viewings and do not allow unaccompanied test drives",
  "Confirm cleared funds before releasing the car",
  "Complete the V5C transfer and notify the DVLA",
  "Keep copies of the receipt and settlement evidence",
];

export default function ChecklistsPage() {
  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Buying & Selling", path: "/buying-selling" },
              { name: "Checklists", path: "/buying-selling/checklists" },
            ]}
          />
          <p className="eyebrow mb-3">Interactive checklists</p>
          <h1 className="max-w-3xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
            Do not rely on memory in someone else&apos;s driveway.
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
            Two free checklists that run in your browser. Tick items as you go, leave and come back,
            and see exactly what is still unverified.
          </p>
        </div>
      </section>

      <div className="shell grid gap-6 py-10 sm:py-14 lg:grid-cols-2">
        {[
          {
            title: "Vehicle inspection checklist",
            detail: "40 points across ten sections",
            copy: "For buying: exterior, interior, tyres, brakes, service history, MOT history, mileage, warning lights, test drive and documents.",
            points: buyingPoints,
            href: "/tools/inspection-checklist",
            cta: "Open inspection checklist",
          },
          {
            title: "Car selling checklist",
            detail: "24 points across six sections",
            copy: "For selling: preparation, photographs, documents, advertising, viewings and payment, and the after-sale handover.",
            points: sellingPoints,
            href: "/tools/selling-checklist",
            cta: "Open selling checklist",
          },
        ].map((checklist) => (
          <div key={checklist.title} className="flex flex-col border border-line bg-white p-6 sm:p-8">
            <Clipboard className="h-7 w-7 text-accent" />
            <p className="eyebrow mt-5">{checklist.detail}</p>
            <h2 className="mt-2 text-[1.4rem] font-semibold">{checklist.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-graphite">{checklist.copy}</p>
            <ul className="mt-5 flex-1 space-y-2 border-t border-line pt-5">
              {checklist.points.map((point) => (
                <li key={point} className="flex gap-2 text-xs leading-relaxed text-ink/80">
                  <Check className="mt-0.5 shrink-0 text-accent" /> {point}
                </li>
              ))}
            </ul>
            <Link href={checklist.href} className="btn-primary mt-6 self-start">
              {checklist.cta} <ArrowRight />
            </Link>
          </div>
        ))}
      </div>

      <div className="shell pb-14">
        <div className="grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
          <div>
            <p className="eyebrow mb-2">Your progress stays here</p>
            <p className="text-xs leading-relaxed text-graphite">
              Ticks are saved in this browser only. Nothing is uploaded, linked to an account or
              shared. Clearing site data removes them.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-2">It is not an inspection report</p>
            <p className="text-xs leading-relaxed text-graphite">
              A checklist helps you look in the right places. It cannot replace a qualified
              mechanic&apos;s inspection or a proper vehicle history check.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-2">Take evidence</p>
            <p className="text-xs leading-relaxed text-graphite">
              Photograph faults, record the mileage and keep a copy of any advert or message. It
              matters if a problem appears after the sale.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
