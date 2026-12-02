import { createFileRoute } from "@tanstack/react-router";
import { Img } from "@/components/img";
import { LeadForm } from "@/components/lead-form";

const title = "Keystone Signature Realty | Western PA Real Estate, Valencia PA";
const description =
  "Keystone Signature Realty is a small Western Pennsylvania brokerage in Valencia, PA, led by Broker/Owner Stacey Kovaly. Buy, sell or invest across eight counties.";

export const Route = createFileRoute("/")({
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
      <section className="hero hero-home" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Keystone Signature Realty &middot; Valencia, PA</p>
            <h1 id="hero-title" className="split-lines">
              <span className="line">
                <span>Western Pennsylvania</span>
              </span>{" "}
              <span className="line">
                <span>real estate, guided by</span>
              </span>{" "}
              <span className="line">
                <span>a broker who lives here.</span>
              </span>
            </h1>
            <p className="hero-tagline">Bigger is not always better.</p>
            <p className="lead">
              Buying your first home, moving up, downsizing, investing or relocating, you'll work
              with a small local team and a broker who is personally accountable for every
              transaction.
            </p>
            <div className="btn-row mt-3">
              <a className="btn btn-primary" href="/sell">
                What's My Home Worth?
              </a>
              <a className="btn btn-outline" href="/buy">
                Start My Home Search
              </a>
            </div>
            <p className="hero-meta">
              Call or text Stacey directly:{" "}
              <a href="tel:+14124800393">
                <strong>412-480-0393</strong>
              </a>
            </p>
          </div>
          <Img
            className="hero-logo"
            src="images/keystone-logo.jpg"
            alt="Keystone Signature Realty logo: a gold and cream keystone with the letter K"
            width={420}
            height={420}
            fallback="logo-hero"
          />
        </div>
      </section>

      <section className="section bg-cream" aria-labelledby="paths-title">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">How can we help?</p>
            <h2 id="paths-title">Start where you are</h2>
            <hr className="divider" />
          </div>
          <div className="grid grid-3">
            <a className="card card-accent path-card" href="/buy">
              <span className="icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 11l9-7 9 7" />
                  <path d="M5 10v10h14V10" />
                  <path d="M10 20v-6h4v6" />
                </svg>
              </span>
              <h3>Buy</h3>
              <p>
                First home, a bigger home for a growing family, or a simpler place for the next
                chapter. We'll help you find it and walk you through every step.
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
              <h3>Sell</h3>
              <p>
                Get a real value from a local broker, not a computer guess, plus a clear pricing
                plan whether you're downsizing, moving up or relocating.
              </p>
              <span className="more">What's my home worth? &rarr;</span>
            </a>
            <a className="card card-accent path-card" href="/buy#investors">
              <span className="icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 17l4-4" />
                  <path d="M3 21v-4h4l2-2" />
                  <circle cx="15" cy="9" r="6" />
                  <path d="M15 7v4M13 9h4" />
                </svg>
              </span>
              <h3>Invest</h3>
              <p>
                Looking for your next rental or investment property in Western PA? Work with agents
                who know the towns, the neighborhoods and the numbers that matter to you.
              </p>
              <span className="more">Talk about investing &rarr;</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section on-navy" aria-labelledby="why-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Why Keystone</p>
            <h2 id="why-title">Experience you can reach by phone</h2>
            <hr className="divider" />
            <p className="lead">
              At a big franchise, the broker can be a name on the door. At Keystone, the broker is
              the person who answers your call.
            </p>
          </div>
          <div className="why-grid">
            <div className="why-item">
              <div className="big grad-text">
                <span className="count" data-to="26">
                  26
                </span>
                + years
              </div>
              <h3>Licensed Realtor</h3>
              <p>
                Stacey has helped Western PA families buy and sell homes for more than 26 years.
              </p>
            </div>
            <div className="why-item">
              <div className="big grad-text">
                Since{" "}
                <span className="count" data-to="2011" data-from="1985">
                  2011
                </span>
              </div>
              <h3>Licensed broker</h3>
              <p>
                She earned her broker's license in 2011 and now leads Keystone Signature Realty.
              </p>
            </div>
            <div className="why-item">
              <div className="big grad-text">
                <span className="count" data-to="26">
                  26
                </span>
                + years
              </div>
              <h3>Pine-Richland resident</h3>
              <p>
                She lives here, works here and raised her family here. She doesn't just sell
                neighborhoods.
              </p>
            </div>
            <div className="why-item">
              <div className="big grad-text">Every deal</div>
              <h3>Hands-on and accountable</h3>
              <p>
                Stacey still works directly with clients every day and is accountable for every
                transaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm bg-cream counties-band" aria-labelledby="counties-title">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Where we work</p>
            <h2 id="counties-title">Proudly serving eight Western PA counties</h2>
            <p className="lead">
              Local knowledge in every one of them. Pick a county for a quick guide to living,
              buying and selling there.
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

      <section className="section" aria-labelledby="team-title">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">Small team, big care</p>
            <h2 id="team-title">Meet our team</h2>
            <hr className="divider" />
            <p className="lead">
              A small office where everyone knows your name, and your file, and where the broker is
              just down the hall.
            </p>
          </div>
          <div className="team-banner">
            <Img
              src="images/team-fireplace.jpg"
              alt="The Keystone Signature Realty team gathered together by a fireplace"
              width={1600}
              height={686}
              loading="lazy"
            />
          </div>
          <div className="grid grid-4">
            <article className="card agent-card">
              <div className="avatar">
                <Img
                  src="images/stacey-headshot-arms-crossed.png"
                  alt="Stacey Kovaly, Broker/Owner of Keystone Signature Realty"
                  width={300}
                  height={300}
                  loading="lazy"
                  fallback="initials:SK"
                />
              </div>
              <h3>Stacey Kovaly</h3>
              <p className="agent-role">Broker/Owner</p>
              <ul className="agent-contact">
                <li>
                  <a href="tel:+14124800393">412-480-0393</a>
                </li>
                <li>
                  <a href="mailto:stacey.kovaly@gmail.com">stacey.kovaly@gmail.com</a>
                </li>
              </ul>
            </article>
            <article className="card agent-card">
              <div className="avatar">
                <div
                  className="avatar-initials"
                  role="img"
                  aria-label="Initials placeholder for Jordan Jenkins"
                >
                  <span>JJ</span>
                </div>
              </div>
              <h3>Jordan Jenkins</h3>
              <p className="agent-role">Realtor</p>
              <ul className="agent-contact">
                <li>
                  <a href="tel:+17249741964">724-974-1964</a>
                </li>
                <li>
                  <a href="mailto:jjenkinsrealtorpa@gmail.com">jjenkinsrealtorpa@gmail.com</a>
                </li>
              </ul>
            </article>
            <article className="card agent-card">
              <div className="avatar">
                <Img
                  src="images/brian-versetti-headshot.jpg"
                  alt="Brian Versetti Jr., Realtor"
                  width={300}
                  height={300}
                  loading="lazy"
                  fallback="initials:BV"
                />
              </div>
              <h3>Brian Versetti Jr.</h3>
              <p className="agent-role">Realtor</p>
              <ul className="agent-contact">
                <li>
                  <a href="tel:+14127376787">412-737-6787</a>
                </li>
                <li>
                  <a href="mailto:bversettijr@gmail.com">bversettijr@gmail.com</a>
                </li>
              </ul>
            </article>
            <article className="card agent-card">
              <div className="avatar">
                <div
                  className="avatar-initials"
                  role="img"
                  aria-label="Initials placeholder for Debra Monteleone"
                >
                  <span>DM</span>
                </div>
              </div>
              <h3>Debra Monteleone</h3>
              <p className="agent-role">Realtor</p>
              <ul className="agent-contact">
                <li>
                  <a href="tel:+17247216666">724-721-6666</a>
                </li>
                <li>
                  <a href="mailto:debramonteleone192@gmail.com">debramonteleone192@gmail.com</a>
                </li>
              </ul>
            </article>
          </div>
          <p className="center mt-3">
            <a className="btn btn-dark" href="/about">
              Read our stories
            </a>
          </p>
        </div>
      </section>

      <section className="section bg-cream" id="contact" aria-labelledby="contact-title">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Let's talk</p>
            <h2 id="contact-title">Tell us what you're planning</h2>
            <hr className="divider" />
            <p className="lead">
              Send a quick note and we'll be in touch within one business day. Prefer to talk now?
              Call or text Stacey.
            </p>
            <ul className="feature-list mt-3">
              <li>
                <span className="check" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                <div>
                  <strong>Call or text</strong>
                  <span>
                    <a href="tel:+14124800393">412-480-0393</a>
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
                  <strong>Email</strong>
                  <span>
                    <a href="mailto:stacey.kovaly@gmail.com">stacey.kovaly@gmail.com</a>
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
                  <strong>Visit</strong>
                  <span>1158 Pittsburgh Road, Suite 200, Valencia, PA 16059</span>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <LeadForm
              id="home-form"
              source="Home"
              leadType="General Inquiry"
              submitLabel="Send My Message"
            >
              <div className="field">
                <label htmlFor="hf-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="hf-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="hf-phone">
                  Phone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="tel" id="hf-phone" name="phone" autoComplete="tel" required />
              </div>
              <div className="field full">
                <label htmlFor="hf-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="hf-email" name="email" autoComplete="email" required />
              </div>
              <fieldset className="field full">
                <legend>
                  I want to{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </legend>
                <div className="choice-row">
                  <span className="choice">
                    <input type="radio" id="hf-intent-0" name="intent" value="Buy" required />
                    <label htmlFor="hf-intent-0">Buy</label>
                  </span>
                  <span className="choice">
                    <input type="radio" id="hf-intent-1" name="intent" value="Sell" />
                    <label htmlFor="hf-intent-1">Sell</label>
                  </span>
                  <span className="choice">
                    <input type="radio" id="hf-intent-2" name="intent" value="Buy and sell" />
                    <label htmlFor="hf-intent-2">Both</label>
                  </span>
                  <span className="choice">
                    <input type="radio" id="hf-intent-3" name="intent" value="Invest" />
                    <label htmlFor="hf-intent-3">Invest</label>
                  </span>
                </div>
              </fieldset>
              <div className="field full">
                <label htmlFor="hf-message">Message</label>
                <textarea
                  id="hf-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us a little about what you're looking for"
                ></textarea>
              </div>
            </LeadForm>
          </div>
        </div>
      </section>
    </>
  );
}
