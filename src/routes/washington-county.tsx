import { createFileRoute } from "@tanstack/react-router";
import { CountyMetrics } from "@/components/market-snapshot";
import { LeadForm } from "@/components/lead-form";

const title = "Washington County, PA Real Estate: Buy or Sell a Home | Keystone Signature Realty";
const description =
  "Buying or selling a home in Washington County, PA? Local answers on communities, school districts and the monthly market from Keystone Signature Realty in Valencia. Call 412-480-0393.";

export const Route = createFileRoute("/washington-county")({
  head: () => ({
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
              name: "Washington County, PA",
              item: "https://keystonesignaturerealty.com/washington-county",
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
              name: "Who is a local real estate agent for Washington County, PA?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Keystone Signature Realty serves all of Washington County. It's a small brokerage based at 1158 Pittsburgh Road, Suite 200, in Valencia, PA, led by Broker/Owner Stacey Kovaly, a licensed Realtor for more than 26 years and a licensed broker since 2011, who still works directly with clients. Call or text 412-480-0393.",
              },
            },
            {
              "@type": "Question",
              name: "How do I find out what my Washington County home is worth?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Ask a local broker for a free home value instead of relying on an online estimate. Keystone looks at recent nearby sales, your home's condition and updates, and the homes you'd be competing with, then gives you a clear pricing plan. Request yours on our Sell page or call 412-480-0393.",
              },
            },
            {
              "@type": "Question",
              name: "What are home prices like in Washington County right now?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Keystone publishes the median sale price, number of homes sold and average days on market for Washington County each month in its Market Snapshot. Prices vary a lot from town to town, so ask for a free custom snapshot of the neighborhood you're considering.",
              },
            },
            {
              "@type": "Question",
              name: "Which Washington County communities does Keystone Signature Realty cover?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "All of Washington County, including Peters Township, McMurray, Canonsburg, Cecil Township, North Strabane, South Strabane, Chartiers Township, Washington, Monongahela and Charleroi.",
              },
            },
            {
              "@type": "Question",
              name: "What is the county seat of Washington County?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The county seat of Washington County is Washington.",
              },
            },
            {
              "@type": "Question",
              name: "Can Keystone help first-time buyers in Washington County?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. We walk first-time buyers through every step: getting pre-approved, choosing the right areas, touring homes, making an offer, inspections and closing. You'll always know what comes next and who to call.",
              },
            },
            {
              "@type": "Question",
              name: "I'm relocating. Can you help me sell in Washington County and plan my move?",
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
            name: "Washington County, Pennsylvania",
            containsPlace: [
              { "@type": "Place", name: "Peters Township, PA" },
              { "@type": "Place", name: "McMurray, PA" },
              { "@type": "Place", name: "Canonsburg, PA" },
              { "@type": "Place", name: "Cecil Township, PA" },
              { "@type": "Place", name: "North Strabane, PA" },
              { "@type": "Place", name: "South Strabane, PA" },
              { "@type": "Place", name: "Chartiers Township, PA" },
              { "@type": "Place", name: "Washington, PA" },
              { "@type": "Place", name: "Monongahela, PA" },
              { "@type": "Place", name: "Charleroi, PA" },
            ],
          },
        }),
      },
    ],
    meta: [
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
      <section className="hero page-hero solo" aria-labelledby="washington-county-title">
        <div className="wrap">
          <p className="eyebrow">County guide &middot; Western Pennsylvania</p>
          <h1 id="washington-county-title">Buying and selling a home in Washington County, PA</h1>
          <p className="lead">
            Washington County runs south from Pittsburgh's suburbs into rolling countryside, with
            Peters Township, Canonsburg and the Southpointe area along the I-79 corridor.
          </p>
          <div className="btn-row mt-3">
            <a className="btn btn-primary" href="/sell">
              What's My Home Worth?
            </a>
            <a className="btn btn-outline" href="/buy">
              Start My Home Search
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="washington-county-answer">
        <div className="wrap split align-start">
          <div className="answer-box">
            <p className="eyebrow">The short answer</p>
            <h2 id="washington-county-answer">
              Who should I call about real estate in Washington County?
            </h2>
            <p className="answer-lead">
              Keystone Signature Realty, a small Western PA brokerage in Valencia led by
              Broker/Owner Stacey Kovaly, helps people buy, sell and invest across all of Washington
              County. Stacey has been a licensed Realtor for more than 26 years and a broker since
              2011, and she's personally accountable for every transaction.
            </p>
            <p>
              <a className="btn btn-dark" href="tel:+14124800393">
                Call or text 412-480-0393
              </a>
            </p>
          </div>
          <div>
            <h2 className="h-small">Washington County at a glance</h2>
            <dl className="fact-list">
              <div>
                <dt>County seat</dt>
                <dd>Washington</dd>
              </div>
              <div>
                <dt>Where it is</dt>
                <dd>South and southwest of Pittsburgh</dd>
              </div>
              <div>
                <dt>Communities we serve</dt>
                <dd>
                  Peters Township, McMurray, Canonsburg, Cecil Township, North Strabane, South
                  Strabane, Chartiers Township, Washington, Monongahela and Charleroi
                </dd>
              </div>
              <div>
                <dt>Your local office</dt>
                <dd>1158 Pittsburgh Road, Suite 200, Valencia, PA 16059</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section on-navy" aria-labelledby="washington-county-market">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Market snapshot</p>
            <h2 id="washington-county-market">The Washington County market this month</h2>
            <p className="lead">
              Updated monthly by Keystone. For the full eight-county view, see our{" "}
              <a href="/market-snapshot">Market Snapshot</a>.
            </p>
          </div>
          <div className="county-metrics">
            <CountyMetrics county="Washington" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="washington-county-living">
        <div className="wrap split align-start">
          <div>
            <p className="eyebrow">Living here</p>
            <h2 id="washington-county-living">What it's like to live in Washington County</h2>
            <hr className="divider" />
            <p>
              Northern Washington County is known for suburban neighborhoods near I-79 and Route 19.
              Farther south, the city of Washington and surrounding townships offer a more rural
              pace.
            </p>
            <p>
              We help buyers compare commute, district and lot size so the move fits the way they
              live.
            </p>
          </div>
          <div>
            <h3 className="h-small">Communities</h3>
            <ul className="tags">
              <li className="tag">Peters Township</li>
              <li className="tag">McMurray</li>
              <li className="tag">Canonsburg</li>
              <li className="tag">Cecil Township</li>
              <li className="tag">North Strabane</li>
              <li className="tag">South Strabane</li>
              <li className="tag">Chartiers Township</li>
              <li className="tag">Washington</li>
              <li className="tag">Monongahela</li>
              <li className="tag">Charleroi</li>
            </ul>
            <h3 className="h-small mt-4">School districts</h3>
            <ul className="plain-list">
              <li>Peters Township</li>
              <li>Canon-McMillan</li>
              <li>Trinity Area</li>
              <li>Chartiers-Houston</li>
              <li>McGuffey</li>
              <li>Ringgold</li>
            </ul>
            <p className="small muted">
              District names are listed to help you get oriented. District lines don't always follow
              town lines, so always confirm the district for a specific address.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="washington-county-help">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How we help</p>
            <h2 id="washington-county-help">Buying or selling in Washington County</h2>
            <p className="lead">
              One local team for the whole move, with the broker just down the hall.
            </p>
          </div>
          <div className="grid grid-2">
            <a className="card card-accent path-card" href="/buy">
              <span className="icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 11l9-7 9 7" />
                  <path d="M5 10v10h14V10" />
                  <path d="M10 20v-6h4v6" />
                </svg>
              </span>
              <h3>Buying in Washington County</h3>
              <p>
                Tell us the towns, school districts and price range you have in mind. We'll set up
                your search, tour homes with you and guide your offer, inspections and closing.
              </p>
              <span className="more">Start my home search &rarr;</span>
            </a>
            <a className="card card-accent path-card" href="/sell">
              <span className="icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 12l-8 8-9-9V3h8z" />
                  <circle cx="7.5" cy="7.5" r="1.5" />
                </svg>
              </span>
              <h3>Selling in Washington County</h3>
              <p>
                Get a real value from a local broker, a clear plan for pricing and preparing your
                home, and steady updates from listing to closing.
              </p>
              <span className="more">What's my home worth? &rarr;</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="washington-county-faq">
        <div className="wrap narrow">
          <div className="section-head center">
            <p className="eyebrow">Questions and answers</p>
            <h2 id="washington-county-faq">Washington County real estate FAQ</h2>
          </div>
          <div className="qa">
            <details>
              <summary>Who is a local real estate agent for Washington County, PA?</summary>
              <div className="answer">
                <p>
                  Keystone Signature Realty serves all of Washington County. It's a small brokerage
                  based at 1158 Pittsburgh Road, Suite 200, in Valencia, PA, led by Broker/Owner
                  Stacey Kovaly, a licensed Realtor for more than 26 years and a licensed broker
                  since 2011, who still works directly with clients. Call or text 412-480-0393.
                </p>
              </div>
            </details>
            <details>
              <summary>How do I find out what my Washington County home is worth?</summary>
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
              <summary>What are home prices like in Washington County right now?</summary>
              <div className="answer">
                <p>
                  Keystone publishes the median sale price, number of homes sold and average days on
                  market for Washington County each month in its Market Snapshot. Prices vary a lot
                  from town to town, so ask for a free custom snapshot of the neighborhood you're
                  considering.
                </p>
              </div>
            </details>
            <details>
              <summary>
                Which Washington County communities does Keystone Signature Realty cover?
              </summary>
              <div className="answer">
                <p>
                  All of Washington County, including Peters Township, McMurray, Canonsburg, Cecil
                  Township, North Strabane, South Strabane, Chartiers Township, Washington,
                  Monongahela and Charleroi.
                </p>
              </div>
            </details>
            <details>
              <summary>What is the county seat of Washington County?</summary>
              <div className="answer">
                <p>The county seat of Washington County is Washington.</p>
              </div>
            </details>
            <details>
              <summary>Can Keystone help first-time buyers in Washington County?</summary>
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
                I'm relocating. Can you help me sell in Washington County and plan my move?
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

      <section
        className="section-sm bg-cream counties-band"
        aria-labelledby="washington-county-more"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Explore more</p>
            <h2 id="washington-county-more">Other counties we serve</h2>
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

      <section className="section" id="contact" aria-labelledby="washington-county-contact">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Let's talk</p>
            <h2 id="washington-county-contact">Planning a move in Washington County?</h2>
            <hr className="divider" />
            <p className="lead">
              Send a quick note and we'll be in touch within one business day. Prefer to talk now?
              Call or text Stacey at <a href="tel:+14124800393">412-480-0393</a>.
            </p>
          </div>
          <div>
            <LeadForm
              id="washington-form"
              source="Washington County"
              leadType="General Inquiry"
              submitLabel="Talk to a Local Agent"
              title="Questions about Washington County?"
            >
              <div className="field">
                <label htmlFor="waf-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="waf-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="waf-phone">
                  Phone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="tel" id="waf-phone" name="phone" autoComplete="tel" required />
              </div>
              <div className="field full">
                <label htmlFor="waf-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="waf-email" name="email" autoComplete="email" required />
              </div>
              <div className="field">
                <label htmlFor="waf-intent">
                  I'm interested in{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select id="waf-intent" name="intent" required>
                  <option value="">Choose one</option>
                  <option value="Buying">Buying</option>
                  <option value="Selling">Selling</option>
                  <option value="Buying and selling">Buying and selling</option>
                  <option value="Investing">Investing</option>
                  <option value="Just researching">Just researching</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="waf-town">Town or neighborhood in Washington County</label>
                <input
                  type="text"
                  id="waf-town"
                  name="town"
                  placeholder="For example: Peters Township"
                />
              </div>
              <div className="field full">
                <label htmlFor="waf-message">Message</label>
                <textarea
                  id="waf-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us a little about your plans"
                ></textarea>
              </div>
            </LeadForm>
          </div>
        </div>
      </section>
    </>
  );
}
