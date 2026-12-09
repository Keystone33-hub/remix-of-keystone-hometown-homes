import { createFileRoute } from "@tanstack/react-router";
import { siteHead } from "@/lib/site";
import { CountyMetrics } from "@/components/market-snapshot";
import { LeadForm } from "@/components/lead-form";

const title = "Allegheny County, PA Homes for Sale and Real Estate | Keystone Signature Realty";
const description =
  "Buying or selling a home in Allegheny County, PA? Local answers on communities, school districts and the monthly market from Keystone Signature Realty in Valencia. Call 412-480-0393.";

export const Route = createFileRoute("/allegheny-county")({
  head: () => ({
    links: siteHead("/allegheny-county").links,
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
              name: "Allegheny County, PA",
              item: "https://keystonesignaturerealty.com/allegheny-county",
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
              name: "Who is a local real estate agent for Allegheny County, PA?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Keystone Signature Realty serves all of Allegheny County. It's a small brokerage based at 1158 Pittsburgh Road, Suite 200, in Valencia, PA, led by Broker/Owner Stacey Kovaly, a licensed Realtor for more than 26 years and a licensed broker since 2011, who still works directly with clients. Call or text 412-480-0393.",
              },
            },
            {
              "@type": "Question",
              name: "How do I find out what my Allegheny County home is worth?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Ask a local broker for a free home value instead of relying on an online estimate. Keystone looks at recent nearby sales, your home's condition and updates, and the homes you'd be competing with, then gives you a clear pricing plan. Request yours on our Sell page or call 412-480-0393.",
              },
            },
            {
              "@type": "Question",
              name: "What are home prices like in Allegheny County right now?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Keystone publishes the median sale price, number of homes sold and average days on market for Allegheny County each month in its Market Snapshot. Prices vary a lot from town to town, so ask for a free custom snapshot of the neighborhood you're considering.",
              },
            },
            {
              "@type": "Question",
              name: "Which Allegheny County communities does Keystone Signature Realty cover?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "All of Allegheny County, including Pittsburgh, Pine Township, Richland Township, McCandless, Hampton Township, Fox Chapel, Moon Township, Monroeville, Mt. Lebanon and Upper St. Clair.",
              },
            },
            {
              "@type": "Question",
              name: "What is the county seat of Allegheny County?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The county seat of Allegheny County is Pittsburgh.",
              },
            },
            {
              "@type": "Question",
              name: "Is Allegheny County a good place to invest in real estate?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It depends on your goals, budget and the specific town. Keystone helps investors in Allegheny County compare neighborhoods, rental demand and the numbers on each property before they buy. Tell us what you're looking for and we'll walk through options together.",
              },
            },
            {
              "@type": "Question",
              name: "Can Keystone help first-time buyers in Allegheny County?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. We walk first-time buyers through every step: getting pre-approved, choosing the right areas, touring homes, making an offer, inspections and closing. You'll always know what comes next and who to call.",
              },
            },
            {
              "@type": "Question",
              name: "I'm relocating. Can you help me sell in Allegheny County and plan my move?",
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
            name: "Allegheny County, Pennsylvania",
            containsPlace: [
              { "@type": "Place", name: "Pittsburgh, PA" },
              { "@type": "Place", name: "Pine Township, PA" },
              { "@type": "Place", name: "Richland Township, PA" },
              { "@type": "Place", name: "McCandless, PA" },
              { "@type": "Place", name: "Hampton Township, PA" },
              { "@type": "Place", name: "Fox Chapel, PA" },
              { "@type": "Place", name: "Moon Township, PA" },
              { "@type": "Place", name: "Monroeville, PA" },
              { "@type": "Place", name: "Mt. Lebanon, PA" },
              { "@type": "Place", name: "Upper St. Clair, PA" },
            ],
          },
        }),
      },
    ],
    meta: [
      ...siteHead("/allegheny-county").meta,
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
      <section className="hero page-hero solo" aria-labelledby="allegheny-county-title">
        <div className="wrap">
          <p className="eyebrow">Living in Allegheny County</p>
          <h1 id="allegheny-county-title">City energy. Neighborhood roots.</h1>
          <p className="lead">
            Allegheny County is Pittsburgh's home county, where the Allegheny and Monongahela rivers
            meet to form the Ohio. It's also the county Stacey Kovaly calls home: she has lived in
            Pine-Richland for more than 26 years.
          </p>
          <div className="btn-row mt-3">
            <a className="btn btn-primary" href="/buy">
              View Homes in Allegheny County
            </a>
            <a className="btn btn-outline" href="#contact">
              Get Homes Sent to Me
            </a>
          </div>
        </div>
      </section>

      <section className="section-sm" aria-labelledby="allegheny-county-glance">
        <div className="wrap">
          <h2 id="allegheny-county-glance" className="h-small">
            Allegheny County at a glance
          </h2>
          <div className="glance">
            <CountyMetrics county="Allegheny" />
            <div className="glance-seat">
              <span className="metric-label">County seat</span>
              <span className="metric-value">Pittsburgh</span>
            </div>
          </div>
          <p className="small muted mt-2">
            Figures are updated monthly by Keystone. See all eight counties on our{" "}
            <a href="/market-snapshot">Market Snapshot</a>.
          </p>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="allegheny-county-why">
        <div className="wrap split align-start">
          <div>
            <p className="eyebrow">Why here</p>
            <h2 id="allegheny-county-why">Why buy or sell in Allegheny County?</h2>
            <hr className="divider" />
            <p className="lead">Pittsburgh and its surrounding suburbs.</p>
          </div>
          <ul className="feature-list">
            <li>
              <span className="check" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </span>
              <div>
                <span>
                  Pittsburgh's neighborhoods, the North Hills and the South Hills all in one county
                </span>
              </div>
            </li>
            <li>
              <span className="check" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </span>
              <div>
                <span>Where the Allegheny, Monongahela and Ohio rivers meet</span>
              </div>
            </li>
            <li>
              <span className="check" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </span>
              <div>
                <span>The county Stacey Kovaly has called home for more than 26 years</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="allegheny-county-listings">
        <div className="wrap">
          {/* ==============================================================
             IDX LISTINGS: paste your IDX / MLS search code for Allegheny County here,
             replacing the placeholder box below.
             ============================================================== */}
          <div className="placeholder-box">
            <span className="placeholder-label">Coming soon</span>
            <h2 id="allegheny-county-listings">Current listings in Allegheny County</h2>
            <p className="muted">
              Live Allegheny County listings are coming to this page. In the meantime, tell us what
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

      <section className="section" aria-labelledby="allegheny-county-living">
        <div className="wrap split align-start">
          <div>
            <p className="eyebrow">Where we work</p>
            <h2 id="allegheny-county-living">Neighborhoods and communities in Allegheny County</h2>
            <hr className="divider" />
            <p>
              Homes here range from city neighborhoods and classic brick rowhouses to established
              suburbs in the North Hills and South Hills, plus newer neighborhoods on the county's
              northern edge.
            </p>
            <p>
              Many buyers start with a commute, a school district or a favorite part of town. We
              help you weigh all three, street by street.
            </p>
            <p>
              Working with a local Allegheny County real estate agent who knows each community, its
              school districts and its commute patterns makes it easier to find the right fit, or to
              price your home right when it's time to sell.
            </p>
          </div>
          <div>
            <h3 className="h-small">Communities we serve</h3>
            <ul className="tags">
              <li className="tag">Pittsburgh</li>
              <li className="tag">Pine Township</li>
              <li className="tag">Richland Township</li>
              <li className="tag">McCandless</li>
              <li className="tag">Hampton Township</li>
              <li className="tag">Fox Chapel</li>
              <li className="tag">Moon Township</li>
              <li className="tag">Monroeville</li>
              <li className="tag">Mt. Lebanon</li>
              <li className="tag">Upper St. Clair</li>
            </ul>
            <h3 className="h-small mt-4">School districts in Allegheny County</h3>
            <ul className="plain-list">
              <li>Pine-Richland</li>
              <li>North Allegheny</li>
              <li>Hampton Township</li>
              <li>Fox Chapel Area</li>
              <li>Mt. Lebanon</li>
              <li>Upper St. Clair</li>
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

      <section className="section bg-cream" aria-labelledby="allegheny-county-faq">
        <div className="wrap narrow">
          <div className="section-head center">
            <p className="eyebrow">Common questions</p>
            <h2 id="allegheny-county-faq">Frequently asked about Allegheny County</h2>
          </div>
          <div className="qa">
            <details>
              <summary>Who is a local real estate agent for Allegheny County, PA?</summary>
              <div className="answer">
                <p>
                  Keystone Signature Realty serves all of Allegheny County. It's a small brokerage
                  based at 1158 Pittsburgh Road, Suite 200, in Valencia, PA, led by Broker/Owner
                  Stacey Kovaly, a licensed Realtor for more than 26 years and a licensed broker
                  since 2011, who still works directly with clients. Call or text 412-480-0393.
                </p>
              </div>
            </details>
            <details>
              <summary>How do I find out what my Allegheny County home is worth?</summary>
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
              <summary>What are home prices like in Allegheny County right now?</summary>
              <div className="answer">
                <p>
                  Keystone publishes the median sale price, number of homes sold and average days on
                  market for Allegheny County each month in its Market Snapshot. Prices vary a lot
                  from town to town, so ask for a free custom snapshot of the neighborhood you're
                  considering.
                </p>
              </div>
            </details>
            <details>
              <summary>
                Which Allegheny County communities does Keystone Signature Realty cover?
              </summary>
              <div className="answer">
                <p>
                  All of Allegheny County, including Pittsburgh, Pine Township, Richland Township,
                  McCandless, Hampton Township, Fox Chapel, Moon Township, Monroeville, Mt. Lebanon
                  and Upper St. Clair.
                </p>
              </div>
            </details>
            <details>
              <summary>What is the county seat of Allegheny County?</summary>
              <div className="answer">
                <p>The county seat of Allegheny County is Pittsburgh.</p>
              </div>
            </details>
            <details>
              <summary>Is Allegheny County a good place to invest in real estate?</summary>
              <div className="answer">
                <p>
                  It depends on your goals, budget and the specific town. Keystone helps investors
                  in Allegheny County compare neighborhoods, rental demand and the numbers on each
                  property before they buy. Tell us what you're looking for and we'll walk through
                  options together.
                </p>
              </div>
            </details>
            <details>
              <summary>Can Keystone help first-time buyers in Allegheny County?</summary>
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
                I'm relocating. Can you help me sell in Allegheny County and plan my move?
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

      <section className="section-sm" aria-labelledby="allegheny-county-who">
        <div className="wrap center">
          <p className="eyebrow">Our clients</p>
          <h2 id="allegheny-county-who">Who we help in Allegheny County</h2>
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

      <section className="section bg-cream" id="contact" aria-labelledby="allegheny-county-contact">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Stay ahead</p>
            <h2 id="allegheny-county-contact">Want homes like this sent to you?</h2>
            <hr className="divider" />
            <p className="lead">
              Don't wait for the perfect listing to show up. Tell us what you're looking for in
              Allegheny County and we'll send you homes that match, including ones that haven't hit
              the market yet.
            </p>
            <p>
              Prefer to talk now? Call or text Stacey at <a href="tel:+14124800393">412-480-0393</a>
              .
            </p>
          </div>
          <div>
            <LeadForm
              id="allegheny-form"
              source="Allegheny County"
              leadType="General Inquiry"
              submitLabel="Talk to a Local Agent"
              title="Questions about Allegheny County?"
            >
              <div className="field">
                <label htmlFor="alf-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="alf-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="alf-phone">
                  Phone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="tel" id="alf-phone" name="phone" autoComplete="tel" required />
              </div>
              <div className="field full">
                <label htmlFor="alf-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="alf-email" name="email" autoComplete="email" required />
              </div>
              <div className="field">
                <label htmlFor="alf-intent">
                  I'm interested in{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select id="alf-intent" name="intent" required>
                  <option value="">Choose one</option>
                  <option value="Buying">Buying</option>
                  <option value="Selling">Selling</option>
                  <option value="Buying and selling">Buying and selling</option>
                  <option value="Investing">Investing</option>
                  <option value="Just researching">Just researching</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="alf-town">Town or neighborhood in Allegheny County</label>
                <input
                  type="text"
                  id="alf-town"
                  name="town"
                  placeholder="For example: Pittsburgh"
                />
              </div>
              <div className="field full">
                <label htmlFor="alf-message">Message</label>
                <textarea
                  id="alf-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us a little about your plans"
                ></textarea>
              </div>
            </LeadForm>
          </div>
        </div>
      </section>

      <section className="section-sm" aria-labelledby="allegheny-county-cta">
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2 id="allegheny-county-cta">Ready to make your move in Allegheny County?</h2>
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

      <section className="section-sm counties-band" aria-labelledby="allegheny-county-more">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Explore more</p>
            <h2 id="allegheny-county-more">Other counties we serve</h2>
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
