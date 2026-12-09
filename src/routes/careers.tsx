import { createFileRoute } from "@tanstack/react-router";
import { siteHead } from "@/lib/site";
import { Img } from "@/components/img";
import { LeadForm } from "@/components/lead-form";

const title = "Real Estate Careers in Western PA | Keystone Signature Realty";
const description =
  "Bigger is not always better. Join Keystone Signature Realty for one-on-one broker access, real mentoring and the freedom to run your business your way.";

export const Route = createFileRoute("/careers")({
  head: () => ({
    links: siteHead("/careers").links,
    meta: [
      ...siteHead("/careers").meta,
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
      <section className="hero page-hero" aria-labelledby="careers-title">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Careers at Keystone</p>
            <h1 id="careers-title">Bigger is not always better.</h1>
            <p className="lead">
              At Keystone, you're a partner, not a number. Join a small, supportive brokerage where
              your broker knows your name, takes your calls and helps you build the business you
              want.
            </p>
            <div className="btn-row mt-3">
              <a className="btn btn-primary" href="#careers-form">
                Start a Confidential Conversation
              </a>
              <a className="btn btn-outline" href="#class-coupons">
                Getting Licensed? See Class Coupons
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <Img
              className="pos-seated"
              src="images/stacey-headshot-seated.png"
              alt="Stacey Kovaly, Broker/Owner, seated"
              width={600}
              height={750}
            />
          </div>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="perks-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Why agents choose Keystone</p>
            <h2 id="perks-title">Support when you need it, freedom when you don't</h2>
            <hr className="divider" />
            <ul className="feature-list mt-3">
              <li>
                <span className="check" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <strong>One-on-one broker access</strong>
                  <span>
                    Questions, tricky negotiations, a second opinion: reach Stacey directly.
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
                  <strong>Real training and mentoring</strong>
                  <span>
                    Learn from a broker with more than 26 years in the business, from new agent
                    development to negotiation and the everyday details of transactions.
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
                  <strong>Run your business your way</strong>
                  <span>
                    Your style, your clients, your brand. Your own way of working is welcome here.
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
                  <strong>A family and team atmosphere</strong>
                  <span>Regular team meetings to share systems, ideas and what's working.</span>
                </div>
              </li>
              <li>
                <span className="check" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <strong>A split that funds your marketing</strong>
                  <span>
                    Our commission structure is designed so agents can invest in their own marketing
                    and growth. Ask Stacey for details.
                  </span>
                </div>
              </li>
            </ul>
          </div>
          <div className="photo-frame">
            <Img
              src="images/team-kitchen.jpg"
              alt="Keystone Signature Realty agents gathered in a kitchen"
              width={1104}
              height={1600}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quotes-title">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">In their words</p>
            <h2 id="quotes-title">What our agents say</h2>
            <hr className="divider" />
          </div>
          <div className="grid grid-2">
            <blockquote className="quote">
              <p>
                One of my favorite things about Keystone Signature Realty is having a broker I can
                reach out to with questions or when I need advice. I love the welcoming atmosphere
                and having the freedom to grow my business while knowing I have support along the
                way.
              </p>
              <footer>
                Jordan Jenkins <span>Realtor, Keystone Signature Realty</span>
              </footer>
            </blockquote>
            <blockquote className="quote">
              <p>
                The one on one Broker availability is one of the biggest advantages that drew me to
                this Brokerage. I still have the ability to run my business with my own style and it
                is welcomed! I'm not just a number at Keystone Signature Realty, I'm a partner!
              </p>
              <footer>
                Debra Monteleone <span>Realtor, Keystone Signature Realty</span>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section
        className="section bg-cream"
        id="class-coupons"
        aria-labelledby="class-coupons-title"
      >
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">Getting licensed?</p>
            <h2 id="class-coupons-title">Save on your Pennsylvania real estate classes</h2>
            <hr className="divider" />
            <p className="muted">
              Working toward your Pennsylvania real estate license, or need continuing education to
              renew? Enroll through Keystone's link. Offers are set by the school and may change.
            </p>
          </div>
          <div style={{ maxWidth: 440, margin: "0 auto" }}>
            <article className="coupon">
              <h3>The CE Shop</h3>
              <dl>
                <div>
                  <dt>What it covers</dt>
                  <dd>
                    Online Pennsylvania real estate pre-licensing, post-licensing and continuing
                    education
                  </dd>
                </div>
                <div>
                  <dt>How to save</dt>
                  <dd>Enroll through Keystone's link below</dd>
                </div>
              </dl>
              <a
                className="btn btn-dark"
                href="https://staceykovaly.theceshop.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Shop CE Shop Classes
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="careers-form-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Let's talk, privately</p>
            <h2 id="careers-form-title">Curious about joining Keystone?</h2>
            <hr className="divider" />
            <p className="lead">
              Whether you're a seasoned agent or just thinking about getting your license, Stacey is
              happy to have a no-pressure, confidential conversation.
            </p>
            <p>
              Not licensed yet? We mentor new agents, and our{" "}
              <a href="#class-coupons">class coupons</a> can help you get started.
            </p>
          </div>
          <div>
            <p className="confidential">
              <svg
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="4" y="11" width={16} height={10} rx="2" />
                <path d="M8 11V7a4 4 0 018 0v4" />
              </svg>{" "}
              Confidential
            </p>
            <LeadForm
              id="careers-form"
              source="Careers"
              leadType="Agent Recruiting"
              submitLabel="Start a Confidential Conversation"
              note={"Your inquiry is confidential and goes only to Stacey."}
            >
              <div className="field">
                <label htmlFor="cf-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="cf-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="cf-phone">
                  Phone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="tel" id="cf-phone" name="phone" autoComplete="tel" required />
              </div>
              <div className="field full">
                <label htmlFor="cf-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="cf-email" name="email" autoComplete="email" required />
              </div>
              <fieldset className="field full">
                <legend>
                  License status{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </legend>
                <div className="choice-row">
                  <span className="choice">
                    <input
                      type="radio"
                      id="cf-licensed-0"
                      name="license_status"
                      value="Licensed"
                      required
                    />
                    <label htmlFor="cf-licensed-0">Licensed</label>
                  </span>
                  <span className="choice">
                    <input
                      type="radio"
                      id="cf-licensed-1"
                      name="license_status"
                      value="Not yet licensed"
                    />
                    <label htmlFor="cf-licensed-1">Not yet licensed</label>
                  </span>
                </div>
              </fieldset>
              <div className="field">
                <label htmlFor="cf-years">Years in real estate</label>
                <select id="cf-years" name="years_in_real_estate">
                  <option value="">Choose one</option>
                  <option value="New / not yet licensed">New / not yet licensed</option>
                  <option value="Less than 1 year">Less than 1 year</option>
                  <option value="1 to 3 years">1 to 3 years</option>
                  <option value="3 to 5 years">3 to 5 years</option>
                  <option value="5 to 10 years">5 to 10 years</option>
                  <option value="10+ years">10+ years</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="cf-message">Message</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={4}
                  placeholder="Tell Stacey a little about you and what you're looking for in a brokerage"
                ></textarea>
              </div>
            </LeadForm>
          </div>
        </div>
      </section>
    </>
  );
}
