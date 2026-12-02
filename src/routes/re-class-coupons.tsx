import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/lead-form";

const title = "PA Real Estate Class Coupons | Keystone Signature Realty";
const description =
  "Discounts on Pennsylvania real estate pre-licensing and continuing education classes, plus mentoring for new agents at Keystone Signature Realty.";

export const Route = createFileRoute("/re-class-coupons")({
  head: () => ({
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
      <section className="hero page-hero solo" aria-labelledby="coupons-title">
        <div className="wrap">
          <p className="eyebrow">RE class coupons</p>
          <h1 id="coupons-title">Save on your Pennsylvania real estate classes</h1>
          <p className="lead">
            Working toward your Pennsylvania real estate license, or need continuing education to
            renew? Use these discounts on pre-licensing and continuing education courses.
          </p>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="coupon-list-title">
        <div className="wrap">
          <div className="section-head center">
            <h2 id="coupon-list-title">Current class discounts</h2>
            <hr className="divider" />
            <p className="muted">
              Discounts are offered by each school and may change. Check with the school for current
              terms before you enroll.
            </p>
          </div>
          <div className="grid grid-3">
            {/* COUPON 1: replace each [bracketed placeholder] below, then delete the "Placeholder" label. */}
            <article className="coupon">
              <span className="placeholder-label">Placeholder &middot; fill in</span>
              <h3>
                <span className="ph">[School or course]</span>
              </h3>
              <dl>
                <div>
                  <dt>What it covers</dt>
                  <dd>
                    <span className="ph">[What it covers]</span>
                  </dd>
                </div>
                <div>
                  <dt>Discount</dt>
                  <dd>
                    <span className="ph">[Discount]</span>
                  </dd>
                </div>
                <div>
                  <dt>Coupon code</dt>
                  <dd>
                    <span className="code">
                      <span className="ph">[Code]</span>
                    </span>
                  </dd>
                </div>
              </dl>
              <a className="btn btn-dark" href="#" aria-disabled="true">
                Sign up <span className="visually-hidden">(link coming soon)</span>
                <span className="ph" aria-hidden="true">
                  [Sign-up link]
                </span>
              </a>
            </article>
            {/* COUPON 2: replace each [bracketed placeholder] below, then delete the "Placeholder" label. */}
            <article className="coupon">
              <span className="placeholder-label">Placeholder &middot; fill in</span>
              <h3>
                <span className="ph">[School or course]</span>
              </h3>
              <dl>
                <div>
                  <dt>What it covers</dt>
                  <dd>
                    <span className="ph">[What it covers]</span>
                  </dd>
                </div>
                <div>
                  <dt>Discount</dt>
                  <dd>
                    <span className="ph">[Discount]</span>
                  </dd>
                </div>
                <div>
                  <dt>Coupon code</dt>
                  <dd>
                    <span className="code">
                      <span className="ph">[Code]</span>
                    </span>
                  </dd>
                </div>
              </dl>
              <a className="btn btn-dark" href="#" aria-disabled="true">
                Sign up <span className="visually-hidden">(link coming soon)</span>
                <span className="ph" aria-hidden="true">
                  [Sign-up link]
                </span>
              </a>
            </article>
            {/* COUPON 3: replace each [bracketed placeholder] below, then delete the "Placeholder" label. */}
            <article className="coupon">
              <span className="placeholder-label">Placeholder &middot; fill in</span>
              <h3>
                <span className="ph">[School or course]</span>
              </h3>
              <dl>
                <div>
                  <dt>What it covers</dt>
                  <dd>
                    <span className="ph">[What it covers]</span>
                  </dd>
                </div>
                <div>
                  <dt>Discount</dt>
                  <dd>
                    <span className="ph">[Discount]</span>
                  </dd>
                </div>
                <div>
                  <dt>Coupon code</dt>
                  <dd>
                    <span className="code">
                      <span className="ph">[Code]</span>
                    </span>
                  </dd>
                </div>
              </dl>
              <a className="btn btn-dark" href="#" aria-disabled="true">
                Sign up <span className="visually-hidden">(link coming soon)</span>
                <span className="ph" aria-hidden="true">
                  [Sign-up link]
                </span>
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="mentor-title">
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2 id="mentor-title">New agent? You won't figure it out alone.</h2>
              <p>
                Keystone mentors new agents with real training from a broker with more than 26 years
                of experience: new agent development, negotiation and the everyday details of
                transactions.
              </p>
            </div>
            <a className="btn btn-primary" href="/careers">
              Explore Careers at Keystone
            </a>
          </div>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="coupons-form-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Questions about getting licensed?</p>
            <h2 id="coupons-form-title">Ask Stacey</h2>
            <hr className="divider" />
            <p className="lead">
              Not sure where to start, which classes to take or what the first year looks like? Send
              a note and Stacey will be glad to help.
            </p>
          </div>
          <div>
            <LeadForm
              id="coupons-form"
              source="Coupons"
              leadType="Agent Recruiting"
              submitLabel="Send My Question"
            >
              <div className="field">
                <label htmlFor="cpf-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="cpf-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="cpf-phone">
                  Phone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="tel" id="cpf-phone" name="phone" autoComplete="tel" required />
              </div>
              <div className="field full">
                <label htmlFor="cpf-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="cpf-email" name="email" autoComplete="email" required />
              </div>
              <fieldset className="field full">
                <legend>Where are you in the process?</legend>
                <div className="choice-row">
                  <span className="choice">
                    <input
                      type="radio"
                      id="cpf-stage-0"
                      name="stage"
                      value="Thinking about getting licensed"
                    />
                    <label htmlFor="cpf-stage-0">Thinking about it</label>
                  </span>
                  <span className="choice">
                    <input
                      type="radio"
                      id="cpf-stage-1"
                      name="stage"
                      value="Taking pre-licensing classes"
                    />
                    <label htmlFor="cpf-stage-1">In pre-licensing classes</label>
                  </span>
                  <span className="choice">
                    <input
                      type="radio"
                      id="cpf-stage-2"
                      name="stage"
                      value="Licensed, need continuing education"
                    />
                    <label htmlFor="cpf-stage-2">Licensed, need CE</label>
                  </span>
                </div>
              </fieldset>
              <div className="field full">
                <label htmlFor="cpf-message">Questions?</label>
                <textarea
                  id="cpf-message"
                  name="message"
                  rows={4}
                  placeholder="Ask about classes, the licensing process or joining Keystone"
                ></textarea>
              </div>
            </LeadForm>
          </div>
        </div>
      </section>
    </>
  );
}
