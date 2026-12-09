import { createFileRoute } from "@tanstack/react-router";
import { siteHead } from "@/lib/site";
import { LeadForm } from "@/components/lead-form";

const title = "Buy a Home in Western PA | Keystone Signature Realty";
const description =
  "Buying a home in Western Pennsylvania? Keystone Signature Realty helps first-time buyers, growing families and investors across eight counties.";

export const Route = createFileRoute("/buy")({
  head: () => ({
    links: siteHead("/buy").links,
    meta: [
      ...siteHead("/buy").meta,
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
      <section className="hero page-hero solo" aria-labelledby="buy-title">
        <div className="wrap">
          <p className="eyebrow">Buy a home in Western PA</p>
          <h1 id="buy-title">Find the right home, not just the biggest one.</h1>
          <p className="lead">
            Whether it's your very first place, more room for a growing family, or your next
            investment, we'll help you find it, explain every step in plain words and negotiate hard
            for you.
          </p>
          <div className="btn-row mt-3">
            <a className="btn btn-primary" href="#buy-form">
              Start My Home Search
            </a>
            <a className="btn btn-outline" href="/mortgage-calculator">
              Try the Mortgage Calculator
            </a>
          </div>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="who-buy-title">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">Who we help</p>
            <h2 id="who-buy-title">Every kind of buyer, one personal approach</h2>
            <hr className="divider" />
          </div>
          <div className="grid grid-3">
            <article className="card card-accent">
              <h3>First-time buyers</h3>
              <p>
                Never done this before? Perfect. We'll start with the basics: getting preapproved,
                what you can comfortably afford and what happens between "offer accepted" and
                getting your keys. No question is too small.
              </p>
            </article>
            <article className="card card-accent">
              <h3>Growing families moving up</h3>
              <p>
                Need another bedroom, a bigger yard or a different school district? We'll help you
                time buying and selling so you're not stuck carrying two homes or rushing into the
                wrong one.
              </p>
            </article>
            <article className="card card-accent" id="investors">
              <h3>Investors</h3>
              <p>
                Whether it's your first rental or your next one, we'll help you look at properties
                with an investor's eye and find opportunities across Western PA's towns and
                neighborhoods.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="qa-title">
        <div className="wrap narrow">
          <div className="section-head center">
            <p className="eyebrow">Straight answers</p>
            <h2 id="qa-title">The questions every buyer asks</h2>
            <hr className="divider" />
          </div>
          <div className="qa">
            <details open>
              <summary>How much home can I afford?</summary>
              <div className="answer">
                <p>
                  The honest answer starts with a lender. A mortgage preapproval tells you how much
                  a bank is willing to lend, but the more important number is the monthly payment{" "}
                  <em>you</em> are comfortable with.
                </p>
                <p>
                  Your monthly payment includes more than the loan: property taxes, homeowners
                  insurance and, in some communities, HOA dues. You'll also need money for your down
                  payment and closing costs, which in Pennsylvania include a share of the realty
                  transfer tax.
                </p>
                <p>
                  Use our <a href="/mortgage-calculator">mortgage calculator</a> to play with the
                  numbers, then we'll connect you with trusted local lenders to get preapproved.
                </p>
              </div>
            </details>
            <details>
              <summary>How long does it take to buy a home?</summary>
              <div className="answer">
                <p>It comes in three stretches:</p>
                <ul>
                  <li>
                    <strong>Getting ready:</strong> preapproval can often happen within a few days
                    once you send the lender your paperwork.
                  </li>
                  <li>
                    <strong>Finding the home:</strong> this is the part nobody can promise. It
                    depends on what you want, where, and what comes on the market. Some buyers find
                    it the first weekend; others take a few months.
                  </li>
                  <li>
                    <strong>Offer to closing:</strong> once your offer is accepted, closing with a
                    mortgage commonly takes around 30 to 60 days for inspections, appraisal and loan
                    approval.
                  </li>
                </ul>
                <p>Tell us your ideal move date and we'll work backward to build a plan.</p>
              </div>
            </details>
            <details>
              <summary>What does it cost to work with a buyer's agent?</summary>
              <div className="answer">
                <p>
                  Before you tour homes with an agent, you'll sign a written buyer agreement. It
                  spells out what your agent will do for you and exactly how, and how much, they'll
                  be paid. Commissions are always negotiable and are not set by law.
                </p>
                <p>
                  In many sales the seller agrees to cover some or all of the buyer's agent
                  compensation, and we can ask for that in your offer. Either way, you'll know where
                  you stand before we see a single house, with no surprises at the closing table.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="section-sm bg-cream" aria-labelledby="idx-title">
        <div className="wrap">
          {/* ==============================================================
             IDX HOME SEARCH: paste your IDX / MLS search code here,
             replacing the placeholder box below.
             ============================================================== */}
          <div className="placeholder-box" id="home-search">
            <span className="placeholder-label">Coming soon</span>
            <h2 id="idx-title">Home search coming soon</h2>
            <p className="muted">
              Soon you'll be able to search every Western PA listing right here. In the meantime,
              tell us what you're looking for and we'll send you homes that fit.
            </p>
            <div className="btn-row" style={{ justifyContent: "center" }}>
              <a className="btn btn-primary" href="#buy-form">
                Send Me Homes
              </a>
              <a className="btn btn-dark" href="/mortgage-calculator">
                Mortgage Calculator
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="buy-form-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Let's get started</p>
            <h2 id="buy-form-title">Tell us about your next home</h2>
            <hr className="divider" />
            <p className="lead">
              Share a few details and we'll reach out within one business day to talk through your
              search, your budget and your timeline.
            </p>
            <ul className="feature-list mt-3">
              <li>
                <span className="check" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <strong>Local guidance</strong>
                  <span>Agents who live and work in the counties you're shopping.</span>
                </div>
              </li>
              <li>
                <span className="check" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <strong>Plain-English advice</strong>
                  <span>We explain every form and every step before you sign.</span>
                </div>
              </li>
              <li>
                <span className="check" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <strong>A broker behind you</strong>
                  <span>Stacey is personally accountable for every transaction.</span>
                </div>
              </li>
            </ul>
            <p className="mt-3">
              <a className="btn btn-dark" href="/mortgage-calculator">
                Open the Mortgage Calculator
              </a>
            </p>
          </div>
          <div>
            <LeadForm
              id="buy-form"
              source="Buy"
              leadType="Property Search"
              submitLabel="Start My Home Search"
            >
              <div className="field">
                <label htmlFor="bf-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="bf-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="bf-phone">
                  Phone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="tel" id="bf-phone" name="phone" autoComplete="tel" required />
              </div>
              <div className="field full">
                <label htmlFor="bf-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="bf-email" name="email" autoComplete="email" required />
              </div>
              <div className="field full">
                <label htmlFor="bf-areas">Towns or counties you're interested in</label>
                <input
                  type="text"
                  id="bf-areas"
                  name="areas"
                  placeholder="For example: Cranberry Township, Butler County"
                />
              </div>
              <div className="field">
                <label htmlFor="bf-price">Price range</label>
                <select id="bf-price" name="price_range">
                  <option value="">Choose one</option>
                  <option value="Under $200,000">Under $200,000</option>
                  <option value="$200,000 to $300,000">$200,000 to $300,000</option>
                  <option value="$300,000 to $400,000">$300,000 to $400,000</option>
                  <option value="$400,000 to $500,000">$400,000 to $500,000</option>
                  <option value="$500,000 to $750,000">$500,000 to $750,000</option>
                  <option value="$750,000 and up">$750,000 and up</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="bf-timeline">When do you want to move?</label>
                <select id="bf-timeline" name="move_timeline">
                  <option value="">Choose one</option>
                  <option value="As soon as possible">As soon as possible</option>
                  <option value="1 to 3 months">1 to 3 months</option>
                  <option value="3 to 6 months">3 to 6 months</option>
                  <option value="6 to 12 months">6 to 12 months</option>
                  <option value="Just exploring">Just exploring</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="bf-message">Anything else we should know?</label>
                <textarea
                  id="bf-message"
                  name="message"
                  rows={4}
                  placeholder="Must-haves, school district, commute, first-time buyer questions..."
                ></textarea>
              </div>
            </LeadForm>
          </div>
        </div>
      </section>
    </>
  );
}
