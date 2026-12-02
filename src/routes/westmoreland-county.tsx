import { createFileRoute } from "@tanstack/react-router";
import { CountyMetrics } from "@/components/market-snapshot";
import { LeadForm } from "@/components/lead-form";

const title = "Westmoreland County, PA Real Estate: Buy or Sell a Home | Keystone Signature Realty";
const description =
  "Buying or selling a home in Westmoreland County, PA? Local answers on communities, school districts and the monthly market from Keystone Signature Realty in Valencia. Call 412-480-0393.";

export const Route = createFileRoute("/westmoreland-county")({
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
              name: "Westmoreland County, PA",
              item: "https://keystonesignaturerealty.com/westmoreland-county",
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
              name: "Who is a local real estate agent for Westmoreland County, PA?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Keystone Signature Realty serves all of Westmoreland County. It's a small brokerage based at 1158 Pittsburgh Road, Suite 200, in Valencia, PA, led by Broker/Owner Stacey Kovaly, a licensed Realtor for more than 26 years and a licensed broker since 2011, who still works directly with clients. Call or text 412-480-0393.",
              },
            },
            {
              "@type": "Question",
              name: "How do I find out what my Westmoreland County home is worth?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Ask a local broker for a free home value instead of relying on an online estimate. Keystone looks at recent nearby sales, your home's condition and updates, and the homes you'd be competing with, then gives you a clear pricing plan. Request yours on our Sell page or call 412-480-0393.",
              },
            },
            {
              "@type": "Question",
              name: "What are home prices like in Westmoreland County right now?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Keystone publishes the median sale price, number of homes sold and average days on market for Westmoreland County each month in its Market Snapshot. Prices vary a lot from town to town, so ask for a free custom snapshot of the neighborhood you're considering.",
              },
            },
            {
              "@type": "Question",
              name: "Which Westmoreland County communities does Keystone Signature Realty cover?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "All of Westmoreland County, including Greensburg, Hempfield Township, Murrysville, North Huntingdon, Penn Township, Irwin, Latrobe, Ligonier, Delmont and Mount Pleasant.",
              },
            },
            {
              "@type": "Question",
              name: "What is the county seat of Westmoreland County?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The county seat of Westmoreland County is Greensburg.",
              },
            },
            {
              "@type": "Question",
              name: "Can Keystone help first-time buyers in Westmoreland County?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. We walk first-time buyers through every step: getting pre-approved, choosing the right areas, touring homes, making an offer, inspections and closing. You'll always know what comes next and who to call.",
              },
            },
            {
              "@type": "Question",
              name: "I'm relocating. Can you help me sell in Westmoreland County and plan my move?",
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
            name: "Westmoreland County, Pennsylvania",
            containsPlace: [
              { "@type": "Place", name: "Greensburg, PA" },
              { "@type": "Place", name: "Hempfield Township, PA" },
              { "@type": "Place", name: "Murrysville, PA" },
              { "@type": "Place", name: "North Huntingdon, PA" },
              { "@type": "Place", name: "Penn Township, PA" },
              { "@type": "Place", name: "Irwin, PA" },
              { "@type": "Place", name: "Latrobe, PA" },
              { "@type": "Place", name: "Ligonier, PA" },
              { "@type": "Place", name: "Delmont, PA" },
              { "@type": "Place", name: "Mount Pleasant, PA" },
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
      <section className="hero page-hero solo" aria-labelledby="westmoreland-county-title">
        <div className="wrap">
          <p className="eyebrow">County guide &middot; Western Pennsylvania</p>
          <h1 id="westmoreland-county-title">
            Buying and selling a home in Westmoreland County, PA
          </h1>
          <p className="lead">
            Westmoreland County stretches east from Pittsburgh's suburbs toward the Laurel
            Highlands, from Murrysville and North Huntingdon to Greensburg, Latrobe and historic
            Ligonier.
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

      <section className="section" aria-labelledby="westmoreland-county-answer">
        <div className="wrap split align-start">
          <div className="answer-box">
            <p className="eyebrow">The short answer</p>
            <h2 id="westmoreland-county-answer">
              Who should I call about real estate in Westmoreland County?
            </h2>
            <p className="answer-lead">
              Keystone Signature Realty, a small Western PA brokerage in Valencia led by
              Broker/Owner Stacey Kovaly, helps people buy, sell and invest across all of
              Westmoreland County. Stacey has been a licensed Realtor for more than 26 years and a
              broker since 2011, and she's personally accountable for every transaction.
            </p>
            <p>
              <a className="btn btn-dark" href="tel:+14124800393">
                Call or text 412-480-0393
              </a>
            </p>
          </div>
          <div>
            <h2 className="h-small">Westmoreland County at a glance</h2>
            <dl className="fact-list">
              <div>
                <dt>County seat</dt>
                <dd>Greensburg</dd>
              </div>
              <div>
                <dt>Where it is</dt>
                <dd>East and southeast of Pittsburgh</dd>
              </div>
              <div>
                <dt>Communities we serve</dt>
                <dd>
                  Greensburg, Hempfield Township, Murrysville, North Huntingdon, Penn Township,
                  Irwin, Latrobe, Ligonier, Delmont and Mount Pleasant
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

      <section className="section on-navy" aria-labelledby="westmoreland-county-market">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Market snapshot</p>
            <h2 id="westmoreland-county-market">The Westmoreland County market this month</h2>
            <p className="lead">
              Updated monthly by Keystone. For the full eight-county view, see our{" "}
              <a href="/market-snapshot">Market Snapshot</a>.
            </p>
          </div>
          <div className="county-metrics">
            <CountyMetrics county="Westmoreland" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="westmoreland-county-living">
        <div className="wrap split align-start">
          <div>
            <p className="eyebrow">Living here</p>
            <h2 id="westmoreland-county-living">What it's like to live in Westmoreland County</h2>
            <hr className="divider" />
            <p>
              The western end of the county offers established suburbs with an easy reach into
              Pittsburgh. Head east and you'll find small towns, farms and mountain views around
              Ligonier and the Laurel Highlands.
            </p>
            <p>
              Keystone State Park and the Ligonier area make it a favorite for buyers who love the
              outdoors.
            </p>
          </div>
          <div>
            <h3 className="h-small">Communities</h3>
            <ul className="tags">
              <li className="tag">Greensburg</li>
              <li className="tag">Hempfield Township</li>
              <li className="tag">Murrysville</li>
              <li className="tag">North Huntingdon</li>
              <li className="tag">Penn Township</li>
              <li className="tag">Irwin</li>
              <li className="tag">Latrobe</li>
              <li className="tag">Ligonier</li>
              <li className="tag">Delmont</li>
              <li className="tag">Mount Pleasant</li>
            </ul>
            <h3 className="h-small mt-4">School districts</h3>
            <ul className="plain-list">
              <li>Franklin Regional</li>
              <li>Hempfield Area</li>
              <li>Greensburg Salem</li>
              <li>Norwin</li>
              <li>Penn-Trafford</li>
              <li>Ligonier Valley</li>
            </ul>
            <p className="small muted">
              District names are listed to help you get oriented. District lines don't always follow
              town lines, so always confirm the district for a specific address.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="westmoreland-county-help">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How we help</p>
            <h2 id="westmoreland-county-help">Buying or selling in Westmoreland County</h2>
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
              <h3>Buying in Westmoreland County</h3>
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
              <h3>Selling in Westmoreland County</h3>
              <p>
                Get a real value from a local broker, a clear plan for pricing and preparing your
                home, and steady updates from listing to closing.
              </p>
              <span className="more">What's my home worth? &rarr;</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="westmoreland-county-faq">
        <div className="wrap narrow">
          <div className="section-head center">
            <p className="eyebrow">Questions and answers</p>
            <h2 id="westmoreland-county-faq">Westmoreland County real estate FAQ</h2>
          </div>
          <div className="qa">
            <details>
              <summary>Who is a local real estate agent for Westmoreland County, PA?</summary>
              <div className="answer">
                <p>
                  Keystone Signature Realty serves all of Westmoreland County. It's a small
                  brokerage based at 1158 Pittsburgh Road, Suite 200, in Valencia, PA, led by
                  Broker/Owner Stacey Kovaly, a licensed Realtor for more than 26 years and a
                  licensed broker since 2011, who still works directly with clients. Call or text
                  412-480-0393.
                </p>
              </div>
            </details>
            <details>
              <summary>How do I find out what my Westmoreland County home is worth?</summary>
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
              <summary>What are home prices like in Westmoreland County right now?</summary>
              <div className="answer">
                <p>
                  Keystone publishes the median sale price, number of homes sold and average days on
                  market for Westmoreland County each month in its Market Snapshot. Prices vary a
                  lot from town to town, so ask for a free custom snapshot of the neighborhood
                  you're considering.
                </p>
              </div>
            </details>
            <details>
              <summary>
                Which Westmoreland County communities does Keystone Signature Realty cover?
              </summary>
              <div className="answer">
                <p>
                  All of Westmoreland County, including Greensburg, Hempfield Township, Murrysville,
                  North Huntingdon, Penn Township, Irwin, Latrobe, Ligonier, Delmont and Mount
                  Pleasant.
                </p>
              </div>
            </details>
            <details>
              <summary>What is the county seat of Westmoreland County?</summary>
              <div className="answer">
                <p>The county seat of Westmoreland County is Greensburg.</p>
              </div>
            </details>
            <details>
              <summary>Can Keystone help first-time buyers in Westmoreland County?</summary>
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
                I'm relocating. Can you help me sell in Westmoreland County and plan my move?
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
        aria-labelledby="westmoreland-county-more"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Explore more</p>
            <h2 id="westmoreland-county-more">Other counties we serve</h2>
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

      <section className="section" id="contact" aria-labelledby="westmoreland-county-contact">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Let's talk</p>
            <h2 id="westmoreland-county-contact">Planning a move in Westmoreland County?</h2>
            <hr className="divider" />
            <p className="lead">
              Send a quick note and we'll be in touch within one business day. Prefer to talk now?
              Call or text Stacey at <a href="tel:+14124800393">412-480-0393</a>.
            </p>
          </div>
          <div>
            <LeadForm
              id="westmoreland-form"
              source="Westmoreland County"
              leadType="General Inquiry"
              submitLabel="Talk to a Local Agent"
              title="Questions about Westmoreland County?"
            >
              <div className="field">
                <label htmlFor="wef-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="wef-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="wef-phone">
                  Phone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="tel" id="wef-phone" name="phone" autoComplete="tel" required />
              </div>
              <div className="field full">
                <label htmlFor="wef-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="wef-email" name="email" autoComplete="email" required />
              </div>
              <div className="field">
                <label htmlFor="wef-intent">
                  I'm interested in{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select id="wef-intent" name="intent" required>
                  <option value="">Choose one</option>
                  <option value="Buying">Buying</option>
                  <option value="Selling">Selling</option>
                  <option value="Buying and selling">Buying and selling</option>
                  <option value="Investing">Investing</option>
                  <option value="Just researching">Just researching</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="wef-town">Town or neighborhood in Westmoreland County</label>
                <input
                  type="text"
                  id="wef-town"
                  name="town"
                  placeholder="For example: Greensburg"
                />
              </div>
              <div className="field full">
                <label htmlFor="wef-message">Message</label>
                <textarea
                  id="wef-message"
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
