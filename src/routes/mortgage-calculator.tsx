import { createFileRoute } from "@tanstack/react-router";
import { siteHead } from "@/lib/site";
import { MortgageCalculator } from "@/components/mortgage-calculator";

const title = "Mortgage Calculator | Keystone Signature Realty";
const description =
  "Estimate your monthly mortgage payment, including property taxes, homeowners insurance and HOA dues, with Keystone Signature Realty's free calculator.";

export const Route = createFileRoute("/mortgage-calculator")({
  head: () => ({
    links: siteHead("/mortgage-calculator").links,
    meta: [
      ...siteHead("/mortgage-calculator").meta,
      { name: "twitter:card", content: "summary_large_image" },
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <section className="hero page-hero solo" aria-labelledby="mc-title">
        <div className="wrap">
          <p className="eyebrow">Plan your budget</p>
          <h1 id="mc-title">Mortgage calculator</h1>
          <p className="lead">
            Enter a home price and interest rate to estimate your monthly payment, including taxes,
            insurance and HOA dues. Results update as you type.
          </p>
        </div>
      </section>

      <section className="section bg-cream" aria-label="Calculator">
        <div className="wrap">
          <MortgageCalculator />
        </div>
      </section>
    </>
  );
}
