import { createFileRoute } from "@tanstack/react-router";
import { siteHead } from "@/lib/site";
import { CountyMetrics } from "@/components/market-snapshot";
import { LeadForm } from "@/components/lead-form";

const title = "Beaver County, PA Homes for Sale and Real Estate | Keystone Signature Realty";
const description =
  "Buying or selling a home in Beaver County, PA? Local answers on communities, school districts and the monthly market from Keystone Signature Realty in Valencia. Call 412-480-0393.";

export const Route = createFileRoute("/beaver-county")({
  head: () => ({
    links: siteHead("/beaver-county").links,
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
            {
              "@type": "ListItem",
              position: 3,
              name: "Beaver County, PA",
              item: "https://keystonesignaturerealty.com/beaver-county",
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Who is a local real estate agent for Beaver County, PA?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Keystone Signature Realty serves all of Beaver County. It's a small brokerage based at 1158 Pittsburgh Road, Suite 200, in Valencia, PA, led by Broker/Owner Stacey Kovaly, a licensed Realtor for more than 26 years and a licensed broker since 2011, who still works directly with clients. Call or text 412-480-0393.",
              },
            },
            {
              "@type": "Question",
              name: "How do I find out what my Beaver County home is worth?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Ask a local broker for a free home value instead of relying on an online estimate. Keystone looks at recent nearby sales, your home's condition and updates, and the homes you'd be competing with, then gives you a clear pricing plan. Request yours on our Sell page or call 412-480-0393.",
              },
            },
            {
              "@type": "Question",
              name: "What are home prices like in Beaver County right now?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Keystone publishes the median sale price, number of homes sold and average days on market for Beaver County each month in its Market Snapshot. Prices vary a lot from town to town, so ask for a free custom snapshot of the neighborhood you're considering.",
              },
            },
            {
              "@type": "Question",
              name: "Which Beaver County communities does Keystone Signature Realty cover?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "All of Beaver County, including Beaver, Center Township, Hopewell Township, Chippewa Township, Brighton Township, Monaca, Aliquippa, Ambridge, Beaver Falls and New Brighton.",
              },
            },
            {
              "@type": "Question",
              name: "What is the county seat of Beaver County?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The county seat of Beaver County is Beaver.",
              },
            },
            {
              "@type": "Question",
              name: "Is Beaver County a good place to invest in real estate?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It depends on your goals, budget and the specific town. Keystone helps investors in Beaver County compare neighborhoods, rental demand and the numbers on each property before they buy. Tell us what you're looking for and we'll walk through options together.",
              },
            },
            {
              "@type": "Question",
              name: "Can Keystone help first-time buyers in Beaver County?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. We walk first-time buyers through every step: getting pre-approved, choosing the right areas, touring homes, making an offer, inspections and closing. You'll always know what comes next and who to call.",
              },
            },
            {
              "@type": "Question",
              name: "I'm relocating. Can you help me sell in Beaver County and plan my move?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Keystone regularly helps sellers who are moving out of the area for work, family or retirement. We plan pricing, preparation and timing around your move so the sale fits your schedule.",
              },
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
          image: "https://keystonesignaturerealty.com/images/keystone-logo.jpg",
          address: {
            "@type": "PostalAddress",
            streetAddress: "1158 Pittsburgh Road, Suite 200",
            addressLocality: "Valencia",
            addressRegion: "PA",
            postalCode: "16059",
            addressCountry: "US",
          },
          founder: { "@type": "Person", name: "Stacey Kovaly", jobTitle: "Broker/Owner" },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Beaver County, Pennsylvania",
            containsPlace: [
              { "@type": "Place", name: "Beaver, PA" },
              { "@type": "Place", name: "Center Township, PA" },
              { "@type": "Place", name: "Hopewell Township, PA" },
              { "@type": "Place", name: "Chippewa Township, PA" },
              { "@type": "Place", name: "Brighton Township, PA" },
              { "@type": "Place", name: "Monaca, PA" },
              { "@type": "Place", name: "Aliquippa, PA" },
              { "@type": "Place", name: "Ambridge, PA" },
              { "@type": "Place", name: "Beaver Falls, PA" },
              { "@type": "Place", name: "New Brighton, PA" },
            ],
          },
        }),
      },
    ],
    meta: [
      ...siteHead("/beaver-county").meta,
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
      <section className="hero page-hero solo" aria-labelledby="beaver-county-title">
        <div className="wrap">
          <p className="eyebrow">Living in Beaver County</p>
          <h1 id="beaver-county-title">River towns. Room to roam.</h1>
          <p className="lead">
            Beaver County follows the Ohio and Beaver rivers northwest of Pittsburgh, with historic
            river towns, quiet townships and Raccoon Creek State Park.
          </p>
          <div className="btn-row mt-3">
            <a className="btn btn-primary" href="/buy">
              View Homes in Beaver County
            </a>
            <a className="btn btn-outline" href="#contact">
              Get Homes Sent to Me
            </a>
          </div>
        </div>
      </section>

      <section className="section-sm" aria-labelledby="beaver-county-glance">
        <div className="wrap">
          <h2 id="beaver-county-glance" className="h-small">
            Beaver County at a glance
          </h2>
          <div className="glance">
            <CountyMetrics county="Beaver" />
            <div className="glance-seat">
              <span className="metric-label">County seat</span>
              <span className="metric-value">Beaver</span>
            </div>
          </div>
          <p className="small muted mt-2">
            Figures are updated monthly by Keystone. See all eight counties on our{" "}
            <a href="/market-snapshot">Market Snapshot</a>.
          </p>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="beaver-county-why">
        <div className="wrap split align-start">
          <div>
            <p className="eyebrow">Why here</p>
            <h2 id="beaver-county-why">Why buy or sell in Beaver County?</h2>
            <hr className="divider" />
            <p className="lead">Northwest of Pittsburgh.</p>
          </div>
          <ul className="feature-list">
            <li>
              <span className="check" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </span>
              <div>
                <span>Historic river towns along the Ohio and Beaver rivers</span>
              </div>
            </li>
            <li>
              <span className="check" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </span>
              <div>
                <span>Roomy township living in Center, Hopewell and Chippewa</span>
              </div>
            </li>
            <li>
              <span className="check" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </span>
              <div>
                <span>Close to Pittsburgh International Airport and Raccoon Creek State Park</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="beaver-county-listings">
        <div className="wrap">
          {/* ==============================================================
             IDX LISTINGS: paste your IDX / MLS search code for Beaver County here,
             replacing the placeholder box below.
             ============================================================== */}
          <div className="placeholder-box">
            <span className="placeholder-label">Coming soon</span>
            <h2 id="beaver-county-listings">Current listings in Beaver County</h2>
            <p className="muted">
              Live Beaver County listings are coming to this page. In the meantime, tell us what
              you're looking for and we'll send you homes that fit, including ones that haven't hit
              the market yet.
            </p>
            <div className="btn-row">
              <a className="btn btn-primary" href="#contact">
                Send Me Homes
              </a>
              <a className="btn btn-dark" href="/mortgage-calculator">
                Mortgage Calculator
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="beaver-county-living">
        <div className="wrap split align-start">
          <div>
            <p className="eyebrow">Where we work</p>
            <h2 id="beaver-county-living">Neighborhoods and communities in Beaver County</h2>
            <hr className="divider" />
            <p>
              Buyers like Beaver County's mix of walkable river towns such as Beaver and Ambridge
              and roomier township living in places like Center, Hopewell and Chippewa.
            </p>
            <p>
              It's also a practical choice for anyone who wants to be close to Pittsburgh
              International Airport.
            </p>
            <p>
              Working with a local Beaver County real estate agent who knows each community, its
              school districts and its commute patterns makes it easier to find the right fit, or to
              price your home right when it's time to sell.
            </p>
          </div>
          <div>
            <h3 className="h-small">Communities we serve</h3>
            <ul className="tags">
              <li className="tag">Beaver</li>
              <li className="tag">Center Township</li>
              <li className="tag">Hopewell Township</li>
              <li className="tag">Chippewa Township</li>
              <li className="tag">Brighton Township</li>
              <li className="tag">Monaca</li>
              <li className="tag">Aliquippa</li>
              <li className="tag">Ambridge</li>
              <li className="tag">Beaver Falls</li>
              <li className="tag">New Brighton</li>
            </ul>
            <h3 className="h-small mt-4">School districts in Beaver County</h3>
            <ul className="plain-list">
              <li>Central Valley</li>
              <li>Hopewell Area</li>
              <li>Blackhawk</li>
              <li>Beaver Area</li>
              <li>Riverside Beaver County</li>
              <li>Ambridge Area</li>
            </ul>
            <p className="small muted">
              District names are listed to help you get oriented. District lines don't always follow
              town lines, so always confirm the district for a specific address. For official school
              performance data, see{" "}
              <a href="https://futurereadypa.org" target="_blank" rel="noopener">
                Pennsylvania's Future Ready PA Index
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="beaver-county-faq">
        <div className="wrap narrow">
          <div className="section-head center">
            <p className="eyebrow">Common questions</p>
            <h2 id="beaver-county-faq">Frequently asked about Beaver County</h2>
          </div>
          <div className="qa">
            <details>
              <summary>Who is a local real estate agent for Beaver County, PA?</summary>
              <div className="answer">
                <p>
                  Keystone Signature Realty serves all of Beaver County. It's a small brokerage
                  based at 1158 Pittsburgh Road, Suite 200, in Valencia, PA, led by Broker/Owner
                  Stacey Kovaly, a licensed Realtor for more than 26 years and a licensed broker
                  since 2011, who still works directly with clients. Call or text 412-480-0393.
                </p>
              </div>
            </details>
            <details>
              <summary>How do I find out what my Beaver County home is worth?</summary>
              <div className="answer">
                <p>
                  Ask a local broker for a free home value instead of relying on an online estimate.
                  Keystone looks at recent nearby sales, your home's condition and updates, and the
                  homes you'd be competing with, then gives you a clear pricing plan. Request yours
                  on our Sell page or call 412-480-0393.
                </p>
              </div>
            </details>
            <details>
              <summary>What are home prices like in Beaver County right now?</summary>
              <div className="answer">
                <p>
                  Keystone publishes the median sale price, number of homes sold and average days on
                  market for Beaver County each month in its Market Snapshot. Prices vary a lot from
                  town to town, so ask for a free custom snapshot of the neighborhood you're
                  considering.
                </p>
              </div>
            </details>
            <details>
              <summary>
                Which Beaver County communities does Keystone Signature Realty cover?
              </summary>
              <div className="answer">
                <p>
                  All of Beaver County, including Beaver, Center Township, Hopewell Township,
                  Chippewa Township, Brighton Township, Monaca, Aliquippa, Ambridge, Beaver Falls
                  and New Brighton.
                </p>
              </div>
            </details>
            <details>
              <summary>What is the county seat of Beaver County?</summary>
              <div className="answer">
                <p>The county seat of Beaver County is Beaver.</p>
              </div>
            </details>
            <details>
              <summary>Is Beaver County a good place to invest in real estate?</summary>
              <div className="answer">
                <p>
                  It depends on your goals, budget and the specific town. Keystone helps investors
                  in Beaver County compare neighborhoods, rental demand and the numbers on each
                  property before they buy. Tell us what you're looking for and we'll walk through
                  options together.
                </p>
              </div>
            </details>
            <details>
              <summary>Can Keystone help first-time buyers in Beaver County?</summary>
              <div className="answer">
                <p>
                  Yes. We walk first-time buyers through every step: getting pre-approved, choosing
                  the right areas, touring homes, making an offer, inspections and closing. You'll
                  always know what comes next and who to call.
                </p>
              </div>
            </details>
            <details>
              <summary>
                I'm relocating. Can you help me sell in Beaver County and plan my move?
              </summary>
              <div className="answer">
                <p>
                  Yes. Keystone regularly helps sellers who are moving out of the area for work,
                  family or retirement. We plan pricing, preparation and timing around your move so
                  the sale fits your schedule.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="section-sm" aria-labelledby="beaver-county-who">
        <div className="wrap center">
          <p className="eyebrow">Our clients</p>
          <h2 id="beaver-county-who">Who we help in Beaver County</h2>
          <hr className="divider" />
          <ul className="tags center">
            <li className="tag">First-time buyers</li>
            <li className="tag">Growing families</li>
            <li className="tag">Move-up buyers</li>
            <li className="tag">Downsizers</li>
            <li className="tag">Investors</li>
            <li className="tag">Relocating sellers</li>
          </ul>
        </div>
      </section>

      <section className="section bg-cream" id="contact" aria-labelledby="beaver-county-contact">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Stay ahead</p>
            <h2 id="beaver-county-contact">Want homes like this sent to you?</h2>
            <hr className="divider" />
            <p className="lead">
              Don't wait for the perfect listing to show up. Tell us what you're looking for in
              Beaver County and we'll send you homes that match, including ones that haven't hit the
              market yet.
            </p>
            <p>
              Prefer to talk now? Call or text Stacey at <a href="tel:+14124800393">412-480-0393</a>
              .
            </p>
          </div>
          <div>
            <LeadForm
              id="beaver-form"
              source="Beaver County"
              leadType="General Inquiry"
              submitLabel="Talk to a Local Agent"
              title="Questions about Beaver County?"
            >
              <div className="field">
                <label htmlFor="bef-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="bef-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="bef-phone">
                  Phone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="tel" id="bef-phone" name="phone" autoComplete="tel" required />
              </div>
              <div className="field full">
                <label htmlFor="bef-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="bef-email" name="email" autoComplete="email" required />
              </div>
              <div className="field">
                <label htmlFor="bef-intent">
                  I'm interested in{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select id="bef-intent" name="intent" required>
                  <option value="">Choose one</option>
                  <option value="Buying">Buying</option>
                  <option value="Selling">Selling</option>
                  <option value="Buying and selling">Buying and selling</option>
                  <option value="Investing">Investing</option>
                  <option value="Just researching">Just researching</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="bef-town">Town or neighborhood in Beaver County</label>
                <input type="text" id="bef-town" name="town" placeholder="For example: Beaver" />
              </div>
              <div className="field full">
                <label htmlFor="bef-message">Message</label>
                <textarea
                  id="bef-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us a little about your plans"
                ></textarea>
              </div>
            </LeadForm>
          </div>
        </div>
      </section>

      <section className="section-sm" aria-labelledby="beaver-county-cta">
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2 id="beaver-county-cta">Ready to make your move in Beaver County?</h2>
              <p>Whether you're buying, selling or investing, our team knows this market.</p>
            </div>
            <div className="btn-row">
              <a className="btn btn-primary" href="/buy">
                View Homes
              </a>
              <a className="btn btn-outline" href="tel:+14124800393">
                Talk to Stacey
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm counties-band" aria-labelledby="beaver-county-more">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Explore more</p>
            <h2 id="beaver-county-more">Other counties we serve</h2>
            <p className="lead">
              See every county side by side on our <a href="/communities">Communities</a> page.
            </p>
          </div>
        </div>
        <div className="marquee">
          <div className="marquee-track">
            <ul aria-label="Counties we serve">
              <li>
                <a href="/allegheny-county">Allegheny</a>
              </li>
              <li>
                <a href="/butler-county">Butler</a>
              </li>
              <li>
                <a href="/beaver-county">Beaver</a>
              </li>
              <li>
                <a href="/westmoreland-county">Westmoreland</a>
              </li>
              <li>
                <a href="/washington-county">Washington</a>
              </li>
              <li>
                <a href="/mercer-county">Mercer</a>
              </li>
              <li>
                <a href="/lawrence-county">Lawrence</a>
              </li>
              <li>
                <a href="/armstrong-county">Armstrong</a>
              </li>
            </ul>
            <ul aria-hidden="true">
              <li>
                <a href="/allegheny-county" tabIndex={-1}>
                  Allegheny
                </a>
              </li>
              <li>
                <a href="/butler-county" tabIndex={-1}>
                  Butler
                </a>
              </li>
              <li>
                <a href="/beaver-county" tabIndex={-1}>
                  Beaver
                </a>
              </li>
              <li>
                <a href="/westmoreland-county" tabIndex={-1}>
                  Westmoreland
                </a>
              </li>
              <li>
                <a href="/washington-county" tabIndex={-1}>
                  Washington
                </a>
              </li>
              <li>
                <a href="/mercer-county" tabIndex={-1}>
                  Mercer
                </a>
              </li>
              <li>
                <a href="/lawrence-county" tabIndex={-1}>
                  Lawrence
                </a>
              </li>
              <li>
                <a href="/armstrong-county" tabIndex={-1}>
                  Armstrong
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
