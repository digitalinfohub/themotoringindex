import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/site/legal-layout";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Review methodology",
  description:
    "How The Motoring Index scores cars: the ten categories, the 0–10 scale, verdict bands, research-based reviews and how updates work.",
  path: "/about/review-methodology",
});

const sections = [
  { id: "what-a-review-is", label: "What a review is" },
  { id: "research-or-road-test", label: "Research-based or road test" },
  { id: "categories", label: "The ten categories" },
  { id: "scale", label: "The score scale" },
  { id: "bands", label: "Verdict bands" },
  { id: "overall", label: "The overall score" },
  { id: "sources", label: "Data and evidence" },
  { id: "updates", label: "Updates and corrections" },
  { id: "limits", label: "What a score does not mean" },
];

const categories = [
  {
    name: "Exterior design",
    detail:
      "Visual coherence, proportions, perceived quality of the exterior and whether the design serves the car's purpose rather than fighting it.",
  },
  {
    name: "Interior quality",
    detail:
      "Materials, fit and finish, durability evidence and how the cabin has aged in owner reports. Screens are judged on usability, not size.",
  },
  {
    name: "Comfort",
    detail:
      "Seat support, ride quality, noise, climate control and the experience of a long journey for driver and passengers.",
  },
  {
    name: "Driving experience",
    detail:
      "Steering, balance, visibility, refinement and how the car behaves on the roads most owners use. Performance figures belong elsewhere.",
  },
  {
    name: "Performance",
    detail:
      "Usable acceleration, gearing or motor response, braking and high-speed stability relative to the car's class and purpose.",
  },
  {
    name: "Technology",
    detail:
      "Infotainment speed and clarity, smartphone integration, driver assistance, charging software and whether the technology reduces or adds distraction.",
  },
  {
    name: "Practicality",
    detail:
      "Boot volume and shape, rear space, storage, child-seat access, towing and the everyday reality of school runs, shops and luggage.",
  },
  {
    name: "Safety",
    detail:
      "Independent crash-test results where available, standard active safety equipment, child restraint provision and the limitations of assistance systems.",
  },
  {
    name: "Running costs",
    detail:
      "Energy or fuel use, insurance grouping, vehicle tax, servicing intervals, tyres and likely repair exposure. We use ranges, not invented precision.",
  },
  {
    name: "Value",
    detail:
      "What you get for the price against the closest alternatives, including equipment, warranty, residuals and the cost of the options most buyers choose.",
  },
];

export default function ReviewMethodologyPage() {
  return (
    <LegalLayout
      title="Review methodology"
      eyebrow="Trust & standards"
      intro="A consistent scoring system is only useful if readers can see how it works. This page explains our categories, scale, evidence and the limits of a score."
      updated="7 December 2026"
      path="/about/review-methodology"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Review methodology", path: "/about/review-methodology" },
      ]}
      sections={sections}
    >
      <p className="lead">
        Every review on The Motoring Index uses the same ten categories and a 0–10 scale. Scores
        are editorial judgements, not laboratory measurements or customer ratings. This page sets
        out the definitions and the evidence behind them.
      </p>

      <h2 id="what-a-review-is">What a review is</h2>
      <p>
        A review answers a practical question: what is this car like to own, and who is it for? It
        covers design, comfort, driving, technology, practicality, safety, running costs and value,
        and it ends with a clear recommendation and its main caveat.
      </p>
      <p>
        We assess cars as sold in the UK. Where a model has several powertrains, trims or body
        styles that materially change the experience, the review names the version being assessed
        and explains where other versions differ. A score applies to the version described, not
        automatically to every car wearing the same badge.
      </p>

      <h2 id="research-or-road-test">Research-based or road test</h2>
      <p>
        Every review is labelled with its basis. This is the most important disclosure on the page.
      </p>
      <p>
        <strong>Research-based</strong> means the assessment draws on manufacturer-published
        specifications, independent test data, safety results, owner evidence and published
        reporting. We do not claim to have driven the car, and we do not use language that implies
        first-hand testing. The page states the basis in the header and in the body copy.
      </p>
      <p>
        <strong>Road test</strong> means a member of the editorial desk has driven the car and the
        review describes those conditions. A road test is not automatically a better review; it is
        simply a different evidence base. Where a road test is based on a short loan, a press launch
        or a manufacturer-supplied car, the review says so.
      </p>
      <p>
        We never relabel a research-based review as a road test, and we do not imply physical
        testing through photography, captions or phrasing.
      </p>

      <h2 id="categories">The ten categories</h2>
      <p>
        Each category receives a whole-number score from 0 to 10. We do not use quarter-points,
        because the precision would be false. The definitions are deliberately stable so that
        scores can be compared across reviews.
      </p>
      <dl className="not-prose my-8 divide-y divide-line border-y border-line">
        {categories.map((category, index) => (
          <div key={category.name} className="grid gap-1 py-3 sm:grid-cols-[28px_180px_1fr] sm:gap-4">
            <dt className="font-mono text-[0.625rem] tabular-nums text-accent">
              {String(index + 1).padStart(2, "0")}
            </dt>
            <dt className="text-sm font-semibold text-ink">{category.name}</dt>
            <dd className="text-sm leading-relaxed text-graphite">{category.detail}</dd>
          </div>
        ))}
      </dl>

      <h2 id="scale">The score scale</h2>
      <p>
        The scale runs from 0 to 10. In practice, most cars on sale score between 5 and 9. A 10 is
        reserved for a car that sets a new standard in its class on every material criterion; a 5
        indicates a car with significant compromises that may still suit a particular buyer.
      </p>
      <ul>
        <li>
          <strong>9–10:</strong> exceptional — best in class, with no material weakness for its
          intended use.
        </li>
        <li>
          <strong>8:</strong> highly recommended — excellent, with minor caveats.
        </li>
        <li>
          <strong>7:</strong> recommended — a strong choice with identifiable trade-offs.
        </li>
        <li>
          <strong>6:</strong> worth considering — competent, but the case depends on your
          priorities.
        </li>
        <li>
          <strong>5:</strong> compromises — notable weaknesses that will matter to many buyers.
        </li>
        <li>
          <strong>Below 5:</strong> hard to recommend at the tested price.
        </li>
      </ul>

      <h2 id="bands">Verdict bands</h2>
      <p>
        The overall score maps to a plain-English verdict. The label is generated from the score,
        not chosen to fit a narrative.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Overall score</th>
            <th scope="col">Verdict</th>
            <th scope="col">What it means</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>9.0 – 10.0</td>
            <td>Exceptional</td>
            <td>A class leader with no serious compromise for its purpose.</td>
          </tr>
          <tr>
            <td>8.0 – 8.9</td>
            <td>Highly recommended</td>
            <td>An excellent car with only minor caveats.</td>
          </tr>
          <tr>
            <td>7.0 – 7.9</td>
            <td>Recommended</td>
            <td>A strong choice; the trade-offs are clear.</td>
          </tr>
          <tr>
            <td>6.0 – 6.9</td>
            <td>Worth considering</td>
            <td>Competent but dependent on your priorities and budget.</td>
          </tr>
          <tr>
            <td>5.0 – 5.9</td>
            <td>Compromises</td>
            <td>Significant weaknesses that many buyers should weigh carefully.</td>
          </tr>
          <tr>
            <td>Below 5.0</td>
            <td>Hard to recommend</td>
            <td>Not competitive at its price without a specific reason to choose it.</td>
          </tr>
        </tbody>
      </table>

      <h2 id="overall">The overall score</h2>
      <p>
        The overall score is the arithmetic average of the ten category scores, rounded to one
        decimal place. We do not weight categories differently between cars, because doing so would
        make the number incomparable. The prose explains which categories matter most for the
        car&apos;s intended use.
      </p>
      <p>
        A car can have a high overall score and still be the wrong choice for you. A low score does
        not mean a car is unsafe or defective; it means we think the package is weak relative to its
        price and rivals. The verdict text and the pros and cons are more useful than the number
        alone.
      </p>

      <h2 id="sources">Data and evidence</h2>
      <p>
        Specifications — power, battery size, boot volume, economy, range, warranty and list price —
        come from manufacturer-published data and are rounded for comparison. Prices are indicative
        list prices, not dealer offers or live stock. Safety commentary uses independent crash-test
        results where they exist and notes the year and variant tested.
      </p>
      <p>
        Running-cost commentary uses dated UK reference figures where a number is given — for
        example GOV.UK vehicle tax rates, DVSA MOT fees and the Ofgem price cap. We do not invent
        insurance quotes, depreciation percentages or repair costs. Where we model a scenario, the
        assumptions are stated and the result is labelled illustrative.
      </p>
      <p>
        Owner evidence is used qualitatively. It can reveal patterns — infotainment frustration, tyre
        wear, common faults — but it is not treated as a statistically representative survey unless
        we have one.
      </p>

      <h2 id="updates">Updates and corrections</h2>
      <p>
        Models change: prices rise, equipment is revised, software is updated, safety ratings
        expire. We review published assessments periodically and when a material change is brought
        to our attention. Where an update changes a score, the page shows an updated date and, for
        material changes, a note explaining what changed and why.
      </p>
      <p>
        Factual errors are handled under the{" "}
        <Link href="/about/corrections-policy">corrections policy</Link>. A disagreement with a
        verdict is not, by itself, an error; we will consider new evidence and may publish a
        clarification, but scores are not for sale and are not changed to please a manufacturer.
      </p>

      <h2 id="limits">What a score does not mean</h2>
      <ul>
        <li>It is not a measure of reliability, which varies by year, engine and example.</li>
        <li>It is not a safety rating. Use Euro NCAP and official recall information.</li>
        <li>It is not a prediction of your insurance, finance or repair costs.</li>
        <li>It is not a comparison across different classes without reading the reviews.</li>
        <li>It is not a guarantee that the car suits your needs, budget or family.</li>
      </ul>
      <p>
        Use the scores to shortlist, then read the detail, check the exact variant and model the
        numbers with our{" "}
        <Link href="/tools/running-cost-calculator">running cost calculator</Link> and{" "}
        <Link href="/tools/compare">comparison tool</Link> before you commit.
      </p>
    </LegalLayout>
  );
}
