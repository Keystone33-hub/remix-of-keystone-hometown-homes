import { createFileRoute } from "@tanstack/react-router";
import { siteHead } from "@/lib/site";
import { Img } from "@/components/img";
import { LeadForm } from "@/components/lead-form";

const title = "What's My Western PA Home Worth? | Keystone Signature Realty";
const description =
  "Get a real home value from a local Western PA broker, not an online estimate. Stacey Kovaly calls within one business day with recent sales and a pricing plan.";

export const Route = createFileRoute("/sell")({
  head: () => ({
    links: siteHead("/sell").links,
    meta: [
      ...siteHead("/sell").meta,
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
      <section className="hero page-hero" aria-labelledby="sell-title">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Sell with Keystone</p>
            <h1 id="sell-title">What's your Western PA home worth?</h1>
            <p className="lead">
              Get a real number from a local broker who knows your street, not a computer guess.
              Stacey will walk you through recent sales near you and build a pricing plan that fits
              your goals.
            </p>
            <div className="btn-row mt-3">
              <a className="btn btn-primary" href="#sell-form">
                Get My Home Value
              </a>
              <a className="btn btn-outline" href="tel:+14124800393">
                Call 412-480-0393
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <Img
              src="images/stacey-headshot-blazer.png"
              alt="Stacey Kovaly, Broker/Owner, in a blazer"
              width={600}
              height={750}
            />
          </div>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="reasons-title">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">Local beats online</p>
            <h2 id="reasons-title">Why get a real value from a local broker?</h2>
            <hr className="divider" />
          </div>
          <div className="grid grid-3">
            <article className="card card-accent">
              <h3>We've actually seen homes like yours</h3>
              <p>
                Online estimates can't see your new kitchen, your finished basement or the busy road
                out back. A local broker walks through, notices what matters to buyers here, and
                prices it in.
              </p>
            </article>
            <article className="card card-accent">
              <h3>We know the neighborhood, street by street</h3>
              <p>
                Two homes a mile apart can sell very differently because of school district,
                township or lot. Living and working here for decades means we know those differences
                firsthand.
              </p>
            </article>
            <article className="card card-accent">
              <h3>You get a plan, not just a number</h3>
              <p>
                A value is only the start. You'll get a pricing strategy, advice on what's worth
                fixing before you list and an honest read on timing, so you can make your next move
                with confidence.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="who-sell-title">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">Who we help sell</p>
            <h2 id="who-sell-title">Every move has a story</h2>
            <hr className="divider" />
          </div>
          <div className="grid grid-3">
            <article className="card">
              <h3>Empty nesters selling the family home</h3>
              <p>
                After years of memories, selling the family home is a big step. We'll help you
                prepare, price and sell with patience and care, and help you find a simpler next
                place if you're staying local.
              </p>
            </article>
            <article className="card">
              <h3>Relocating out of the area</h3>
              <p>
                Moving for work, family or retirement? We'll coordinate the sale from start to
                finish, even after you've moved, so you can focus on your next chapter.
              </p>
            </article>
            <article className="card">
              <h3>Growing families moving up</h3>
              <p>
                Outgrown your first home? We'll help you sell and buy in the right order, with a
                plan for timing, so the whole family moves once.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section on-navy" aria-labelledby="next-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">What happens next</p>
            <h2 id="next-title">Simple, personal and no pressure</h2>
            <hr className="divider" />
            <p className="lead">You'll hear from Stacey herself, the broker, not a call center.</p>
          </div>
          <ol className="steps">
            <li>
              <strong>Stacey calls you within one business day</strong>She'll learn about your home,
              your plans and your timing.
            </li>
            <li>
              <strong>She walks you through recent sales</strong>You'll see what comparable homes
              near you actually sold for, and why.
            </li>
            <li>
              <strong>You get a pricing plan</strong>A recommended price range and a clear plan for
              getting your home sold, whenever you're ready.
            </li>
          </ol>
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="sell-form-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Free, no obligation</p>
            <h2 id="sell-form-title">Request your home value</h2>
            <hr className="divider" />
            <p className="lead">
              Tell us about your property and Stacey will be in touch within one business day.
            </p>
            <p>
              Just curious? That's completely fine. Plenty of homeowners like knowing where they
              stand well before they're ready to move.
            </p>
          </div>
          <div>
            <LeadForm
              id="sell-form"
              source="Sell"
              leadType="Seller Inquiry"
              submitLabel="Get My Home Value"
            >
              <div className="field">
                <label htmlFor="sf-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="sf-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="sf-phone">
                  Phone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="tel" id="sf-phone" name="phone" autoComplete="tel" required />
              </div>
              <div className="field full">
                <label htmlFor="sf-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="sf-email" name="email" autoComplete="email" required />
              </div>
              <div className="field full">
                <label htmlFor="sf-address">
                  Property address{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  id="sf-address"
                  name="property_address"
                  autoComplete="street-address"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="sf-county">County</label>
                <select id="sf-county" name="county">
                  <option value="">Choose one</option>
                  <option value="Allegheny">Allegheny</option>
                  <option value="Butler">Butler</option>
                  <option value="Beaver">Beaver</option>
                  <option value="Westmoreland">Westmoreland</option>
                  <option value="Washington">Washington</option>
                  <option value="Mercer">Mercer</option>
                  <option value="Lawrence">Lawrence</option>
                  <option value="Armstrong">Armstrong</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="sf-timeline">
                  When are you thinking of selling?{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select id="sf-timeline" name="timeline" required>
                  <option value="">Choose one</option>
                  <option value="Now">Now</option>
                  <option value="3 to 6 months">3 to 6 months</option>
                  <option value="6 to 12 months">6 to 12 months</option>
                  <option value="Just curious">Just curious</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="sf-message">Anything we should know about the home?</label>
                <textarea
                  id="sf-message"
                  name="message"
                  rows={4}
                  placeholder="Updates you've made, your plans after the sale, questions..."
                ></textarea>
              </div>
            </LeadForm>
          </div>
        </div>
      </section>
    </>
  );
}
