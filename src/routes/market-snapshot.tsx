import { createFileRoute } from "@tanstack/react-router";
import { siteHead } from "@/lib/site";
import { LeadForm } from "@/components/lead-form";
import { CountyGrid, LastUpdated } from "@/components/market-snapshot";

const title = "Western PA Market Snapshot by County | Keystone Signature Realty";
const description =
  "Monthly real estate market snapshot for Allegheny, Butler, Beaver, Westmoreland, Washington, Mercer, Lawrence and Armstrong counties.";

export const Route = createFileRoute("/market-snapshot")({
  head: () => ({
    links: siteHead("/market-snapshot").links,
    meta: [
      ...siteHead("/market-snapshot").meta,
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
      <section className="hero page-hero solo" aria-labelledby="ms-title">
        <div className="wrap">
          <p className="eyebrow">Market snapshot</p>
          <h1 id="ms-title">Western PA housing market, county by county</h1>
          <p className="lead">
            A monthly look at median sale price, homes sold and average days on market across the
            eight counties we serve.
          </p>
          <p className="mt-2">
            <span className="updated-pill">
              Last updated:{" "}
              <strong>
                <LastUpdated />
              </strong>
            </span>
          </p>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="counties-ms-title">
        <div className="wrap">
          <h2 className="visually-hidden" id="counties-ms-title">
            County market figures
          </h2>
          <CountyGrid />
          <p className="small muted mt-3 center">
            Every market moves street by street. For a precise picture of your neighborhood, request
            a custom snapshot below.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="ms-form-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Free and personal</p>
            <h2 id="ms-form-title">Want a snapshot for your neighborhood?</h2>
            <hr className="divider" />
            <p className="lead">
              County numbers are a start, but your neighborhood tells the real story. Tell us where,
              and we'll put together recent activity for your area.
            </p>
          </div>
          <div>
            <LeadForm
              id="snapshot-form"
              source="Market Snapshot"
              leadType="Market Report Request"
              submitLabel="Send Me a Snapshot"
            >
              <div className="field">
                <label htmlFor="ms-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="ms-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="ms-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="ms-email" name="email" autoComplete="email" required />
              </div>
              <div className="field full">
                <label htmlFor="ms-area">
                  Neighborhood or address{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  id="ms-area"
                  name="neighborhood"
                  placeholder="For example: Pine-Richland, or your street address"
                  required
                />
              </div>
            </LeadForm>
          </div>
        </div>
      </section>
    </>
  );
}
