import { createFileRoute } from "@tanstack/react-router";
import { siteHead } from "@/lib/site";
import { CountyTableMonth, CountyTableRows, hasMarketFigures, MarketNotice } from "@/components/market-snapshot";
import { LeadForm } from "@/components/lead-form";

const title = "Western PA Communities We Serve | Keystone Signature Realty";
const description =
  "Keystone Signature Realty serves Allegheny, Butler, Beaver, Westmoreland, Washington, Mercer, Lawrence and Armstrong counties. Explore each county's communities, schools and monthly market.";

export const Route = createFileRoute("/communities")({
  head: () => ({
    links: siteHead("/communities").links,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://keystonesignaturerealty.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Communities",
              item: "https://keystonesignaturerealty.com/communities",
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RealEstateAgent",
          name: "Keystone Signature Realty",
          url: "https://keystonesignaturerealty.com/",
          telephone: "+1-412-480-0393",
          address: {
            "@type": "PostalAddress",
            streetAddress: "1158 Pittsburgh Road, Suite 200",
            addressLocality: "Valencia",
            addressRegion: "PA",
            postalCode: "16059",
            addressCountry: "US",
          },
          areaServed: [
            { "@type": "AdministrativeArea", name: "Allegheny County, Pennsylvania" },
            { "@type": "AdministrativeArea", name: "Butler County, Pennsylvania" },
            { "@type": "AdministrativeArea", name: "Beaver County, Pennsylvania" },
            { "@type": "AdministrativeArea", name: "Westmoreland County, Pennsylvania" },
            { "@type": "AdministrativeArea", name: "Washington County, Pennsylvania" },
            { "@type": "AdministrativeArea", name: "Mercer County, Pennsylvania" },
            { "@type": "AdministrativeArea", name: "Lawrence County, Pennsylvania" },
            { "@type": "AdministrativeArea", name: "Armstrong County, Pennsylvania" },
          ],
        }),
      },
    ],
    meta: [
      ...siteHead("/communities").meta,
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
      <section className="hero page-hero solo" aria-labelledby="communities-title">
        <div className="wrap">
          <p className="eyebrow">Western Pennsylvania</p>
          <h1 id="communities-title">Communities we serve</h1>
          <p className="lead">
            Eight Western PA counties. Dozens of towns and townships. One small local team that
            knows the streets, the school districts and the market.
          </p>
          <div className="btn-row mt-3">
            <a className="btn btn-primary" href="#communities-all">
              Explore the Counties
            </a>
            <a className="btn btn-outline" href="#contact">
              Get Homes Sent to Me
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="communities-why">
        <div className="wrap split align-start">
          <div>
            <p className="eyebrow">Why it matters</p>
            <h2 id="communities-why">Local knowledge. Real answers.</h2>
            <hr className="divider" />
          </div>
          <div>
            <p className="lead">
              Every county moves differently, from how fast homes sell to what buyers are looking
              for. We follow all eight so you don't have to guess.
            </p>
            <p>
              Stacey Kovaly has lived in Western PA for decades and has been a licensed Realtor for
              more than 26 years. That means school district insight, neighborhood nuance and honest
              advice about where your money goes furthest.
            </p>
          </div>
        </div>
      </section>

      <section className="section on-navy" aria-labelledby="communities-market">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Market data</p>
            <h2 id="communities-market">Western PA market by county</h2>
            <p className="lead">
              Updated monthly by Keystone. <CountyTableMonth />
            </p>
          </div>
          {hasMarketFigures() ? <div className="table-wrap">
            <table className="county-table">
              <thead>
                <tr>
                  <th scope="col">County</th>
                  <th scope="col">Median sale price</th>
                  <th scope="col">Homes sold</th>
                  <th scope="col">Avg. days on market</th>
                  <th scope="col">County guide</th>
                </tr>
              </thead>
              <tbody>
                <CountyTableRows />
              </tbody>
            </table>
          </div> : <MarketNotice />}
        </div>
      </section>

      <section
        className="section bg-cream"
        id="communities-all"
        aria-labelledby="communities-all-title"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">All counties</p>
            <h2 id="communities-all-title">Every county. Full coverage.</h2>
            <p className="lead">
              Pick a county for a guide to its communities, school districts, monthly market and
              common questions.
            </p>
          </div>
          <div className="grid grid-4">
            <a className="card card-accent community-card" href="/allegheny-county">
              <span className="community-seat">County seat: Pittsburgh</span>
              <h3>Allegheny County</h3>
              <p>City energy. Neighborhood roots.</p>
              <span className="more">Explore Allegheny County &rarr;</span>
            </a>
            <a className="card card-accent community-card" href="/butler-county">
              <span className="community-seat">County seat: Butler</span>
              <h3>Butler County</h3>
              <p>Room to grow. Close to the city.</p>
              <span className="more">Explore Butler County &rarr;</span>
            </a>
            <a className="card card-accent community-card" href="/beaver-county">
              <span className="community-seat">County seat: Beaver</span>
              <h3>Beaver County</h3>
              <p>River towns. Room to roam.</p>
              <span className="more">Explore Beaver County &rarr;</span>
            </a>
            <a className="card card-accent community-card" href="/westmoreland-county">
              <span className="community-seat">County seat: Greensburg</span>
              <h3>Westmoreland County</h3>
              <p>From the suburbs to the Laurel Highlands.</p>
              <span className="more">Explore Westmoreland County &rarr;</span>
            </a>
            <a className="card card-accent community-card" href="/washington-county">
              <span className="community-seat">County seat: Washington</span>
              <h3>Washington County</h3>
              <p>Suburban ease. Country views.</p>
              <span className="more">Explore Washington County &rarr;</span>
            </a>
            <a className="card card-accent community-card" href="/mercer-county">
              <span className="community-seat">County seat: Mercer</span>
              <h3>Mercer County</h3>
              <p>Where I-79 meets I-80.</p>
              <span className="more">Explore Mercer County &rarr;</span>
            </a>
            <a className="card card-accent community-card" href="/lawrence-county">
              <span className="community-seat">County seat: New Castle</span>
              <h3>Lawrence County</h3>
              <p>Small-town living. A state park backyard.</p>
              <span className="more">Explore Lawrence County &rarr;</span>
            </a>
            <a className="card card-accent community-card" href="/armstrong-county">
              <span className="community-seat">County seat: Kittanning</span>
              <h3>Armstrong County</h3>
              <p>River views. Room to breathe.</p>
              <span className="more">Explore Armstrong County &rarr;</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="contact" aria-labelledby="communities-contact">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Get started</p>
            <h2 id="communities-contact">Tell us where you want to be</h2>
            <hr className="divider" />
            <p className="lead">
              We'll send you homes that match, including ones that haven't hit the market yet.
            </p>
            <p>
              Prefer to talk now? Call or text Stacey at <a href="tel:+14124800393">412-480-0393</a>
              .
            </p>
          </div>
          <div>
            <LeadForm
              id="communities-form"
              source="Communities"
              leadType="General Inquiry"
              submitLabel="Send Me Homes"
              title="Tell us where you want to be"
            >
              <div className="field">
                <label htmlFor="cmf-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="cmf-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="cmf-phone">
                  Phone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="tel" id="cmf-phone" name="phone" autoComplete="tel" required />
              </div>
              <div className="field full">
                <label htmlFor="cmf-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="cmf-email" name="email" autoComplete="email" required />
              </div>
              <div className="field">
                <label htmlFor="cmf-county">
                  County you're interested in{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select id="cmf-county" name="county" required>
                  <option value="">Choose one</option>
                  <option value="Allegheny County">Allegheny County</option>
                  <option value="Butler County">Butler County</option>
                  <option value="Beaver County">Beaver County</option>
                  <option value="Westmoreland County">Westmoreland County</option>
                  <option value="Washington County">Washington County</option>
                  <option value="Mercer County">Mercer County</option>
                  <option value="Lawrence County">Lawrence County</option>
                  <option value="Armstrong County">Armstrong County</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="cmf-intent">
                  I'm interested in{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select id="cmf-intent" name="intent" required>
                  <option value="">Choose one</option>
                  <option value="Buying">Buying</option>
                  <option value="Selling">Selling</option>
                  <option value="Buying and selling">Buying and selling</option>
                  <option value="Investing">Investing</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="cmf-message">Anything else we should know?</label>
                <textarea
                  id="cmf-message"
                  name="message"
                  rows={4}
                  placeholder="Towns, school districts, price range, timing..."
                ></textarea>
              </div>
            </LeadForm>
          </div>
        </div>
      </section>
    </>
  );
}
