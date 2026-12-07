import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "part-exchange-explained",
  title: "Part exchange explained: how to tell a good deal from a bad one",
  standfirst:
    "A part-exchange can simplify buying your next car, but the allowance is only one number in a larger deal. Here is how to read the whole picture.",
  category: "selling-advice",
  section: "guides",
  image: "/img/key-handover.jpg",
  imageAlt: "A set of car keys being handed over during a vehicle sale",
  imageCredit: "Illustrative photography",
  author: "editorial-desk",
  publishedAt: "2026-10-22",
  readingMinutes: 8,
  tags: ["part exchange", "selling", "dealer", "finance", "used cars"],
  takeaways: [
    "A part-exchange allowance is a trade price, not a retail price; compare it with an outright offer for the same car.",
    "Dealers can move value between the allowance, the price of the new car and the finance rate, so compare the whole deal.",
    "Outstanding finance must be settled; negative equity does not disappear, it moves into the new agreement.",
    "Agree the changeover date and insurance cover before you hand over the keys.",
  ],
  body: `Part exchange is the car-dealing equivalent of a trade-in: you hand over your current car and the dealer deducts its value from the price of the car you are buying. It is convenient, it avoids a private sale, and it keeps the transaction in one place.

It is also easy to misread. The allowance is not the same as the car's retail value, and a generous-looking figure can be funded by a less generous deal elsewhere. The only reliable way to judge it is to separate the numbers.

## How the allowance is calculated

The dealer values your car much as it would if it were buying it outright: estimated retail price, minus preparation and warranty costs, minus margin and risk. It may also adjust for local demand, the time of year and whether the car fits its stock profile.

Some dealers use a buying service or auction estimate rather than retailing the car themselves. In that case, the allowance may be based on a trade bid rather than the dealer's own forecourt price. That is not unreasonable, but it explains why an offer can feel low.

Ask the dealer to explain the basis of the valuation. A good salesperson will tell you what needs doing to the car and what it is expected to sell for. If the answer is simply that the computer says so, get another quote.

## Over-allowance: a discount in disguise

An over-allowance is when the dealer offers more for your car than it is really worth. This is common when a dealer wants to close a sale or clear stock.

The money has to come from somewhere. It may be funded by a smaller discount on the new car, a higher finance rate, a longer agreement or a lower specification. It may also be genuine, if the dealer expects to make its margin on the new car alone.

To see whether the over-allowance is real, ask for two quotes: one with the part exchange and one without. Then compare the cash price of the new car, the finance rate and the monthly payment. The difference between the two deals is the true value of the part exchange.

## Outstanding finance

If your car is on finance, the lender owns an interest in it until the agreement is settled. The dealer will normally obtain a settlement figure and pay the lender directly.

There are two possible outcomes:
- **Positive equity:** the car is worth more than the settlement figure, and the difference is applied to your new car or returned to you.
- **Negative equity:** the car is worth less than the settlement figure. The shortfall does not disappear; it is usually added to the new agreement, which increases the amount you owe and the interest you pay.

Rolling negative equity into a new car is a common way to end up owing more than the car is worth. If you are in that position, consider keeping the current car longer, paying down the finance, or buying a cheaper replacement rather than extending the loan.

## Timing and condition

The value of your car changes with the market. Convertibles and sports cars tend to be easier to sell in spring and summer; SUVs and four-wheel-drive cars may attract more interest in winter. The dealer's stock requirements also matter: a car that fits a gap in its forecourt may be valued more generously.

Condition is within your control. Clean the car, gather the history, fix small faults and be honest about damage. A dealer will inspect the car and adjust the offer for anything that needs work. Presenting it well does not guarantee a higher figure, but it reduces the chance of a last-minute deduction.

## The handover

Agree the changeover date in writing. Check the insurance position: your existing policy may cover the new car temporarily, but you must arrange cover for it from the moment you drive away, and cancel the old policy only when the sale is complete.

Bring the V5C, both keys, the service history and any finance documents. The dealer will usually handle the DVLA transfer, but confirm that it has been done and keep the invoice.

If the dealer is settling finance, ask for confirmation from the lender that the agreement is closed. Do not assume that handing over the car ends your obligation.

## When part exchange works well

Part exchange is a good fit when:
- the convenience is worth more to you than the last few hundred pounds of value;
- your car has a fault or a history that would be difficult to explain to private buyers;
- you are buying from a dealer and the whole deal — price, finance and allowance — is competitive;
- you need to avoid a gap between selling and buying.

It is a poor fit when the dealer's allowance is well below an outright offer, when the finance rate is poor, or when negative equity is being rolled into a new agreement without a plan to clear it.

## A simple way to compare

Ask for three figures in writing: the cash price of the new car, the part-exchange allowance, and the finance quote including the APR and total amount payable. Then ask what the same car would cost without the part exchange.

If the dealer cannot or will not provide those numbers clearly, that is useful information in itself. A transparent dealer should be comfortable with a customer who wants to understand the deal.`,
  related: ["selling-to-a-dealership", "how-to-value-your-used-car", "how-to-sell-your-car-privately"],
  sources: [
    {
      label: "MoneyHelper — car finance",
      url: "https://www.moneyhelper.org.uk/en/everyday-money/credit-and-borrowing/car-finance",
    },
  ],
  disclaimer:
    "This is general guidance, not financial advice. Part-exchange values, finance rates and settlement figures vary; check the full agreement and ask the lender for a settlement figure before committing.",
};

export default article;
