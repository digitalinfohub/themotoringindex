"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Info, Reset } from "@/components/ui/icons";
import { ProgressIndicator } from "@/components/tools/results";

const STORAGE_KEY = "tmi-vehicle-inspection-v1";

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
    id: "exterior",
    title: "Exterior condition",
    summary: "Look at the car in daylight, from every angle, on level ground.",
    items: [
      {
        id: "exterior-panels",
        title: "Panel gaps and alignment",
        detail:
          "Run a finger along gaps between doors, bonnet, boot and wings. Uneven gaps, mismatched paint or overspray can point to accident repair.",
      },
      {
        id: "exterior-paint",
        title: "Paint, rust and corrosion",
        detail:
          "Check arches, sills, door bottoms, boot lid and roof edges for bubbles, blistering or fresh underseal hiding corrosion.",
      },
      {
        id: "exterior-glass",
        title: "Glass, mirrors and lamps",
        detail:
          "Look for chips and cracks in the windscreen, condensation inside lamp units and cloudy or cracked lenses. All lights should work.",
      },
      {
        id: "exterior-underbody",
        title: "Underbody, sills and leaks",
        detail:
          "Use a torch to inspect sills, subframes, exhaust and the area under the engine. Fresh drips or heavily undersealed patches deserve questions.",
      },
    ],
  },
  {
    id: "interior",
    title: "Interior condition",
    summary: "Wear should match the mileage, and everything should work.",
    items: [
      {
        id: "interior-seats",
        title: "Seats and trim",
        detail:
          "Check bolsters, seams and carpets for tears, stains and heavy wear. A damp or mouldy smell is a warning sign of water ingress.",
      },
      {
        id: "interior-controls",
        title: "Dashboard and controls",
        detail:
          "Operate every switch: windows, mirrors, wipers, indicators, horn, heater, blower and air conditioning. Listen for unusual noises.",
      },
      {
        id: "interior-seatbelts",
        title: "Seatbelts",
        detail:
          "Pull each belt fully out and let it retract. Check for fraying, cuts, stiffness and buckles that do not latch securely.",
      },
      {
        id: "interior-water",
        title: "Signs of water ingress",
        detail:
          "Lift mats and check the boot floor and spare-wheel well. Misted windows, damp carpets or staining suggest leaks or blocked drains.",
      },
    ],
  },
  {
    id: "tyres",
    title: "Tyres",
    summary: "The only contact with the road — check all four plus the spare.",
    items: [
      {
        id: "tyres-tread",
        title: "Tread depth",
        detail:
          "The legal minimum is 1.6mm across the central three-quarters of the tread. Around 3mm is a sensible point to replace for wet weather.",
      },
      {
        id: "tyres-condition",
        title: "Cuts, bulges and ageing",
        detail:
          "Inspect sidewalls for cuts, bulges and cracking. Find the four-digit DOT code: the last two digits are the year of manufacture.",
      },
      {
        id: "tyres-wear",
        title: "Uneven wear and pressures",
        detail:
          "Wear on one edge can mean tracking or suspension problems; centre wear often means over-inflation. Check pressures when the tyres are cold.",
      },
      {
        id: "tyres-spare",
        title: "Spare wheel or repair kit",
        detail:
          "Confirm the spare is present, inflated and legal, or that the sealant kit is in date. Check the jack, wrench and locking wheel-nut key.",
      },
    ],
  },
  {
    id: "brakes",
    title: "Brakes",
    summary: "Stopping safely matters more than any other specification.",
    items: [
      {
        id: "brakes-pads",
        title: "Pads and discs",
        detail:
          "Through the wheel spokes, look for pad thickness and deep score marks or a pronounced lip on the disc edge. Grinding under braking is a red flag.",
      },
      {
        id: "brakes-handbrake",
        title: "Parking brake",
        detail:
          "On a safe slope, check that the handbrake or electronic parking brake holds the car. It should engage and release smoothly.",
      },
      {
        id: "brakes-fluid",
        title: "Brake fluid",
        detail:
          "Check the reservoir level and colour. Dark fluid or a spongy pedal can indicate old fluid, a leak or air in the system.",
      },
      {
        id: "brakes-road",
        title: "Braking on the test drive",
        detail:
          "Brake firmly from a safe speed. The car should stop straight without vibration or pulling, and the ABS warning light must stay off.",
      },
    ],
  },
  {
    id: "service",
    title: "Service history",
    summary: "A stamped book is useful; invoices are better.",
    items: [
      {
        id: "service-book",
        title: "Service record",
        detail:
          "Check the service book or digital record for dates, mileage and stamps. Gaps or inconsistent mileages are more important than a missing stamp.",
      },
      {
        id: "service-recent",
        title: "Recent service and cambelt",
        detail:
          "Ask when the car was last serviced and whether the cambelt, chain, water pump or major interval items have been done. Get evidence.",
      },
      {
        id: "service-invoices",
        title: "Invoices and parts",
        detail:
          "Invoices should match the registration and mileage. Look for genuine or reputable parts, and evidence of recall or warranty work.",
      },
      {
        id: "service-fluids",
        title: "Fluids and leaks",
        detail:
          "Check engine oil level and colour, coolant, brake fluid and AdBlue where applicable. Look under the car for fresh drips after the test drive.",
      },
    ],
  },
  {
    id: "mot",
    title: "MOT history",
    summary: "The MOT is a minimum safety check, not a service.",
    items: [
      {
        id: "mot-online",
        title: "Check the online MOT history",
        detail:
          "Use the free DVSA service with the registration. Review every test, mileage reading, failure and advisory — not just the current pass.",
      },
      {
        id: "mot-current",
        title: "Current certificate",
        detail:
          "Confirm the expiry date and that the certificate matches the registration and VIN. A seller should be able to show it.",
      },
      {
        id: "mot-advisories",
        title: "Advisories and corrosion",
        detail:
          "Advisories for corrosion, brakes, tyres or suspension can be inexpensive or serious. Ask for a quote before agreeing a price.",
      },
      {
        id: "mot-mileage",
        title: "Mileage consistency",
        detail:
          "Compare MOT readings with the service record, invoices and odometer. A lower reading than an earlier test is a serious warning.",
      },
    ],
  },
  {
    id: "mileage",
    title: "Mileage",
    summary: "Mileage is a condition indicator, not a guarantee.",
    items: [
      {
        id: "mileage-odometer",
        title: "Odometer against records",
        detail:
          "Compare the displayed mileage with the MOT history, service invoices and the V5C. Ask about any unexplained gaps.",
      },
      {
        id: "mileage-wear",
        title: "Wear versus mileage",
        detail:
          "Pedals, gear knob, steering wheel, seat bolsters and driver's mat should wear consistently with the mileage shown.",
      },
      {
        id: "mileage-history",
        title: "Independent history check",
        detail:
          "Use a reputable vehicle-history service to check mileage records, write-offs, theft and outstanding finance before you pay.",
      },
      {
        id: "mileage-pattern",
        title: "Usage pattern",
        detail:
          "Very low mileage on an older car can mean long periods standing. Repeated short journeys bring their own wear and servicing needs.",
      },
    ],
  },
  {
    id: "warning-lights",
    title: "Warning lights",
    summary: "All warning lights should illuminate with the ignition, then go out.",
    items: [
      {
        id: "lights-selfcheck",
        title: "Ignition self-check",
        detail:
          "Turn the ignition on without starting. Warning bulbs should light briefly. A missing bulb can hide a fault, so check the handbook.",
      },
      {
        id: "lights-engine",
        title: "Engine management light",
        detail:
          "The engine light should go out once the engine starts. If it stays on or flashes, the car has a stored fault — walk away or get it diagnosed.",
      },
      {
        id: "lights-safety",
        title: "ABS, airbag and stability lights",
        detail:
          "ABS, airbag, traction and steering warnings should extinguish. A light that stays on usually means a real, sometimes costly, fault.",
      },
      {
        id: "lights-other",
        title: "Other warnings and fault codes",
        detail:
          "Check tyre pressure, AdBlue, diesel particulate and EV service warnings. A diagnostic scan can reveal stored codes the dash hides.",
      },
    ],
  },
  {
    id: "test-drive",
    title: "Test drive",
    summary: "Drive for at least 15 minutes on different roads, with the seller present.",
    items: [
      {
        id: "drive-start",
        title: "Cold start and idle",
        detail:
          "Start from cold where possible. Listen for rattles, tapping or exhaust smoke, and check that the idle is steady after a minute.",
      },
      {
        id: "drive-gearbox",
        title: "Gearbox and clutch",
        detail:
          "Select every gear, including reverse. Listen for whines or crunching, and check for clutch slip, judder or delayed automatic shifts.",
      },
      {
        id: "drive-steering",
        title: "Steering and suspension",
        detail:
          "On a quiet road, feel for pulling, vibration and knocks over bumps. The steering should self-centre and the car should track straight.",
      },
      {
        id: "drive-brakes",
        title: "Brakes, visibility and electrics",
        detail:
          "Test the brakes, wipers, washers, lights, horn and climate control. Park and check for new leaks or warning lights before switching off.",
      },
    ],
  },
  {
    id: "documents",
    title: "Ownership documents",
    summary: "Paperwork is part of the inspection — do not skip it.",
    items: [
      {
        id: "docs-v5c",
        title: "V5C registration certificate",
        detail:
          "The seller's name and address should match the document, and the VIN should match the car. Be cautious with duplicate or recently reissued V5Cs.",
      },
      {
        id: "docs-finance",
        title: "Outstanding finance",
        detail:
          "A V5C does not show finance. Run a history check and, if finance exists, obtain written settlement confirmation before paying.",
      },
      {
        id: "docs-keys",
        title: "Keys, VIN and security",
        detail:
          "Check the VIN on the dashboard or door frame matches the documents. Two working keys, a locking wheel-nut key and the handbook add value.",
      },
      {
        id: "docs-handover",
        title: "Receipt and transfer",
        detail:
          "Agree a written bill of sale, complete the V5C new-keeper section and keep a receipt. Check insurance and tax before driving away.",
      },
    ],
  },
];

const allItems = sections.flatMap((section) => section.items);

export function InspectionChecklist() {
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
            <p className="eyebrow">Your inspection progress</p>
            <p className="mt-1.5 text-[2rem] font-semibold leading-none tabular-nums text-ink">
              {completed}
              <span className="ml-1.5 text-lg font-normal text-graphite">
                / {allItems.length}
              </span>
            </p>
            <p className="mt-1.5 text-xs text-graphite">
              {remaining === 0
                ? "All items marked complete. You still need a mechanic's report before committing."
                : `${remaining} item${remaining === 1 ? "" : "s"} still unchecked.`}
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
            label="Inspection completed"
            sublabel="Tick each item as you check it. Progress stays in this browser only."
          />
        </div>
        <p className="sr-only" aria-live="polite">
          {completed} of {allItems.length} inspection items complete.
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
            <section key={section.id} aria-labelledby={`inspection-${section.id}`}>
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t border-ink/20 pt-5">
                <div className="flex gap-3">
                  <span className="mt-0.5 font-mono text-[0.6875rem] tabular-nums text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2
                      id={`inspection-${section.id}`}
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
                <legend className="sr-only">{section.title} inspection items</legend>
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

      <div className="mt-10 border border-ink/15 bg-paper-deep/50 p-5 sm:p-6">
        <p className="eyebrow mb-2">An inspection, not a guarantee</p>
        <p className="max-w-3xl text-sm leading-relaxed text-ink/85">
          {remaining === 0
            ? "You have marked every item as checked. That is a record of your own inspection, not a mechanic's report, a warranty or a guarantee that the car is roadworthy."
            : `${remaining} item${remaining === 1 ? " is" : "s are"} still unchecked. An incomplete checklist is not a passed inspection, and a complete one cannot detect every fault.`}{" "}
          Arrange a professional pre-purchase inspection for anything expensive, unusual or
          sold with a story you cannot verify. If a seller pressures you to skip checks or pay
          before documents are verified, walk away.
        </p>
      </div>
    </div>
  );
}
