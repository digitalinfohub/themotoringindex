"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Info, Reset } from "@/components/ui/icons";
import { ProgressIndicator } from "@/components/tools/results";

const STORAGE_KEY = "tmi-car-selling-v1";

type ChecklistItem = {
  id: string;
  title: string;
  detail: string;
};

type ChecklistSection = {
  id: string;
  title: string;
  summary: string;
  items: ChecklistItem[];
};

const sections: ChecklistSection[] = [
  {
    id: "preparation",
    title: "Preparation",
    summary: "Make the car easy to sell before you write the advert.",
    items: [
      {
        id: "prep-price",
        title: "Set a realistic asking price and a floor",
        detail:
          "Compare similar cars with the same year, mileage and specification. Set a price with modest negotiating room and decide the lowest figure you will accept.",
      },
      {
        id: "prep-clean",
        title: "Clean the car properly",
        detail:
          "Wash, wax and vacuum inside and out, clean the glass and wheels, and clear personal items. A tidy car photographs better and suggests it has been cared for.",
      },
      {
        id: "prep-faults",
        title: "Fix small faults and disclose the rest",
        detail:
          "Replace bulbs, wipers and worn mats, check tyre pressures and top up fluids. Get quotes for larger faults and disclose them rather than letting a buyer discover them.",
      },
      {
        id: "prep-history",
        title: "Assemble the history file",
        detail:
          "Gather the service record, MOT certificates, invoices, receipts and any warranty documents. A complete file is a genuine selling advantage.",
      },
    ],
  },
  {
    id: "photographs",
    title: "Photographs",
    summary: "Good, honest photographs prevent wasted viewings.",
    items: [
      {
        id: "photos-light",
        title: "Choose clean light and a plain background",
        detail:
          "Overcast daylight or early evening works well. Avoid strong shadows, filters, reflections and cluttered driveways that distract from the car.",
      },
      {
        id: "photos-angles",
        title: "Cover every angle",
        detail:
          "Front three-quarter, rear three-quarter, both sides, front and rear. Aim for 12–20 sharp images, including the wheels and any damage close up.",
      },
      {
        id: "photos-interior",
        title: "Show the interior and details",
        detail:
          "Photograph the front and rear seats, dashboard with the odometer reading, boot, infotainment and any notable features or wear.",
      },
      {
        id: "photos-honest",
        title: "Photograph imperfections",
        detail:
          "Show kerbed wheels, stone chips, scratches and worn trim. Buyers forgive honest imperfections far more readily than a surprise at viewing.",
      },
    ],
  },
  {
    id: "documents",
    title: "Documents",
    summary: "Have the paperwork ready before the first enquiry.",
    items: [
      {
        id: "docs-v5c",
        title: "V5C registration certificate",
        detail:
          "Check the V5C is in your name, the address and vehicle details are correct, and the document is the original. Keep it secure and never hand it to a buyer before payment.",
      },
      {
        id: "docs-service",
        title: "Service record and MOT",
        detail:
          "Have the service book or digital record and the current MOT certificate available. The buyer can check the MOT history online with the registration.",
      },
      {
        id: "docs-finance",
        title: "Finance settlement evidence",
        detail:
          "If the car is on finance, request a written settlement figure and confirm the process for clearing it. The buyer needs assurance that the finance will not follow the car.",
      },
      {
        id: "docs-keys",
        title: "Keys, manuals and extras",
        detail:
          "Gather both keys, the locking wheel-nut key, handbook, service wallet and any removable accessories. State clearly what is included in the sale.",
      },
    ],
  },
  {
    id: "advertising",
    title: "Advertising",
    summary: "Write for a buyer who is comparing several cars.",
    items: [
      {
        id: "advert-honest",
        title: "Write an accurate, complete advert",
        detail:
          "State the specification, history, condition, reason for sale and any faults. Avoid phrases like 'first to see will buy' and do not hide material information.",
      },
      {
        id: "advert-essentials",
        title: "Include the essentials",
        detail:
          "Registration or year, mileage, fuel, gearbox, engine, trim, number of owners, MOT expiry, service history and location all belong in the listing.",
      },
      {
        id: "advert-platform",
        title: "Choose where to advertise",
        detail:
          "Compare free and paid marketplaces, specialist owners' clubs and local social groups. Use a platform with messaging and fraud reporting rather than unknown links.",
      },
      {
        id: "advert-price",
        title: "Review the price against interest",
        detail:
          "If you receive no genuine enquiries after a week or two, the price or the photographs are usually the reason. Adjust one variable at a time.",
      },
    ],
  },
  {
    id: "viewings",
    title: "Viewings and payment",
    summary: "A safe sale is worth more than a fast one.",
    items: [
      {
        id: "viewing-safe",
        title: "Arrange viewings safely",
        detail:
          "Meet in daylight, ideally at home with someone else present, and tell a friend. Keep keys and documents secure and never let a buyer take the car alone.",
      },
      {
        id: "viewing-test-drive",
        title: "Supervise the inspection and test drive",
        detail:
          "Let the buyer look underneath and start the car from cold. For a test drive, check they are licensed and insured, accompany them and agree a short route.",
      },
      {
        id: "viewing-payment",
        title: "Verify cleared funds before releasing the car",
        detail:
          "Bank transfers can be recalled and cheques can bounce. Confirm the money is in your account, not merely 'pending', before handing over the keys or V5C.",
      },
      {
        id: "viewing-handover",
        title: "Complete the paperwork at handover",
        detail:
          "Complete the V5C new-keeper section, write a bill of sale with the date, price, mileage and both signatures, and give the buyer their copy. Do not release the car until funds clear.",
      },
    ],
  },
  {
    id: "after-sale",
    title: "After the sale",
    summary: "Finish the legal and financial loose ends promptly.",
    items: [
      {
        id: "after-dvla",
        title: "Notify DVLA immediately",
        detail:
          "Tell DVLA you have sold the vehicle using the new-keeper section of the V5C or the online service. Keep the confirmation — it protects you from later tax or penalty notices.",
      },
      {
        id: "after-tax-insurance",
        title: "Cancel or transfer tax and insurance",
        detail:
          "Vehicle tax does not transfer with the car. Cancel or transfer your insurance, arrange any refund, and do not let cover lapse on a car you still own.",
      },
      {
        id: "after-records",
        title: "Keep the sale records",
        detail:
          "Retain a copy of the advert, photographs, bill of sale, finance settlement and DVLA confirmation. Keep them for at least six years in case of a dispute.",
      },
      {
        id: "after-scams",
        title: "Watch for post-sale scams",
        detail:
          "Be wary of overpayment, 'accidental' refund requests, fake courier collection, payment reversal and escrow services you did not choose. Report suspected fraud to Action Fraud.",
      },
    ],
  },
];

const allItems = sections.flatMap((section) => section.items);

export function SellingChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);
  const [storageProblem, setStorageProblem] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          const stored = parsed as Record<string, unknown>;
          const valid: Record<string, boolean> = {};
          for (const item of allItems) {
            if (stored[item.id] === true) valid[item.id] = true;
          }
          setChecked(valid);
        }
      }
    } catch {
      setStorageProblem(true);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
      setStorageProblem(false);
    } catch {
      setStorageProblem(true);
    }
  }, [checked, ready]);

  const completed = useMemo(
    () => allItems.filter((item) => checked[item.id]).length,
    [checked],
  );
  const remaining = allItems.length - completed;
  const percent = (completed / allItems.length) * 100;

  const toggleItem = (id: string) => {
    setChecked((previous) => ({ ...previous, [id]: !previous[id] }));
  };

  const toggleSection = (section: ChecklistSection) => {
    const allDone = section.items.every((item) => checked[item.id]);
    setChecked((previous) => {
      const next = { ...previous };
      for (const item of section.items) {
        if (allDone) {
          delete next[item.id];
        } else {
          next[item.id] = true;
        }
      }
      return next;
    });
  };

  const resetAll = () => {
    setChecked({});
    setConfirmReset(false);
  };

  return (
    <div>
      <div className="border border-ink/12 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Your sale preparation</p>
            <p className="mt-1.5 text-[2rem] font-semibold leading-none tabular-nums text-ink">
              {completed}
              <span className="ml-1.5 text-lg font-normal text-graphite">
                / {allItems.length}
              </span>
            </p>
            <p className="mt-1.5 text-xs text-graphite">
              {remaining === 0
                ? "All items marked complete. Check the payment warning before handing over the keys."
                : `${remaining} item${remaining === 1 ? "" : "s"} still to prepare.`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {confirmReset ? (
              <div className="flex items-center gap-3 border border-accent/30 bg-accent/[0.04] px-3 py-2">
                <span className="text-xs text-ink">Reset all {allItems.length} items?</span>
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-xs font-semibold text-accent-deep underline underline-offset-4"
                >
                  Yes, reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-xs text-graphite underline underline-offset-4"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 border border-ink/20 px-3 py-2.5 text-[0.6875rem] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <Reset className="h-4 w-4" /> Reset checklist
              </button>
            )}
          </div>
        </div>

        <div className="mt-5">
          <ProgressIndicator
            value={percent}
            label="Sale preparation completed"
            sublabel="Tick each item as you complete it. Progress stays in this browser only."
          />
        </div>
        <p className="sr-only" aria-live="polite">
          {completed} of {allItems.length} selling checklist items complete.
        </p>
        <p className="mt-4 flex items-start gap-2 border-t border-line pt-3 text-[0.6875rem] leading-relaxed text-graphite">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>
            These ticks are saved in your browser&apos;s local storage. No personal details
            are requested and nothing is sent to The Motoring Index or any third party.
            {storageProblem
              ? " This browser is blocking local storage, so progress will be lost when you close the page."
              : ""}
          </span>
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {sections.map((section, index) => {
          const sectionDone = section.items.filter((item) => checked[item.id]).length;
          const allDone = sectionDone === section.items.length;
          return (
            <section key={section.id} aria-labelledby={`selling-${section.id}`}>
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t border-ink/20 pt-5">
                <div className="flex gap-3">
                  <span className="mt-0.5 font-mono text-[0.6875rem] tabular-nums text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2
                      id={`selling-${section.id}`}
                      className="text-[1.2rem] font-semibold leading-snug text-ink"
                    >
                      {section.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-graphite">
                      {section.summary}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-graphite">
                    {sectionDone} / {section.items.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSection(section)}
                    aria-label={`${allDone ? "Clear" : "Mark"} the ${section.title} section`}
                    className="py-1 text-[0.6875rem] font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-accent"
                  >
                    {allDone ? "Clear section" : "Mark section complete"}
                  </button>
                </div>
              </div>

              <fieldset className="mt-4">
                <legend className="sr-only">{section.title} checklist items</legend>
                <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                  {section.items.map((item) => {
                    const isChecked = Boolean(checked[item.id]);
                    return (
                      <label
                        key={item.id}
                        className={`flex cursor-pointer gap-3 p-4 transition-colors ${
                          isChecked ? "bg-paper-deep/70" : "bg-white hover:bg-paper"
                        }`}
                      >
                        <span className="relative mt-0.5 block shrink-0">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleItem(item.id)}
                            className="peer sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 items-center justify-center border transition-colors ${
                              isChecked
                                ? "border-accent bg-accent text-white"
                                : "border-ink/30 bg-paper text-transparent"
                            } peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        </span>
                        <span>
                          <span
                            className={`block text-sm font-medium leading-snug ${
                              isChecked ? "text-graphite" : "text-ink"
                            }`}
                          >
                            {item.title}
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-graphite">
                            {item.detail}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </section>
          );
        })}
      </div>

      <div className="mt-10 border-l-2 border-accent bg-accent/[0.05] p-5 sm:p-6">
        <p className="eyebrow mb-2 text-accent-deep">Do not release the car until funds clear</p>
        <p className="max-w-3xl text-sm leading-relaxed text-ink/85">
          A screenshot, a pending transfer or a cheque is not cleared money. Confirm the balance
          in your own bank account, keep the receipt, and only then hand over the keys and the
          V5C. Be suspicious of overpayment, requests for a partial refund, courier collections
          arranged by the buyer, or pressure to use an escrow service you did not choose.
        </p>
        <p className="mt-3 text-xs leading-relaxed text-graphite">
          Report suspected vehicle fraud to Action Fraud and, if you have shared bank details,
          contact your bank immediately. This checklist is practical guidance, not legal or
          financial advice.
        </p>
      </div>
    </div>
  );
}
