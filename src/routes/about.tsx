import { createFileRoute } from "@tanstack/react-router";
import { Img } from "@/components/img";

const title = "About Stacey Kovaly & Our Team | Keystone Signature Realty";
const description =
  "Meet Broker/Owner Stacey Kovaly, a Pine-Richland resident for more than 26 years, and the Keystone Signature Realty team in Valencia, Butler County, PA.";

export const Route = createFileRoute("/about")({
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
      <section className="hero page-hero solo" aria-labelledby="about-title">
        <div className="wrap">
          <p className="eyebrow">About us</p>
          <h1 id="about-title">A small brokerage with deep Western PA roots</h1>
          <p className="lead">
            Keystone Signature Realty is located in Valencia, Butler County. We're a close-knit team
            led by a broker who still works directly with clients every day.
          </p>
        </div>
      </section>

      <section className="section-sm bg-cream" aria-label="Team photo">
        <div className="wrap">
          <div className="team-banner mb-0">
            <Img
              src="images/team-table.jpg"
              alt="The Keystone Signature Realty team seated together around a table"
              width={1206}
              height={1452}
            />
          </div>
        </div>
      </section>

      <section className="section" aria-label="Our agents">
        <div className="wrap">
          <article className="bio" id="stacey" aria-labelledby="stacey-name">
            <div className="bio-photo">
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
              <ul className="agent-contact">
                <li>
                  <a href="tel:+14124800393">412-480-0393</a>
                </li>
                <li>
                  <a href="mailto:stacey.kovaly@gmail.com">stacey.kovaly@gmail.com</a>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Broker/Owner</p>
              <h2 id="stacey-name">Stacey Kovaly</h2>
              <hr className="divider" />
              <p>
                I've lived in Pine-Richland for more than 26 years with my husband, our two children
                and our Great Dane. I became a licensed Realtor over 26 years ago because I wanted a
                career where I could help people and still be a stay-at-home mom to my two small
                children. In 2011, I earned my broker's license.
              </p>
              <p>
                Today I'm the broker owner of Keystone Signature Realty, where I lead a team of
                agents and still work directly with clients every day. Keystone Signature Realty is
                located in Valencia, Butler County. I don't just sell neighborhoods. I live here,
                work here and raised my family here.
              </p>
              <p>
                I help first-time buyers find their dream home, empty nesters downsize and sell the
                family home, growing families move into a more comfortable space, investors find
                their next opportunity, and sellers relocate or retire.
              </p>
              <p>
                I'm also proud to mentor the agents in our office on training, new agent
                development, negotiation and the everyday details of real estate transactions.
              </p>
              <p>
                <strong>
                  For me, the true measure of success is delivering on your expectations, because
                  that is what you deserve.
                </strong>
              </p>
            </div>
          </article>

          <article className="bio" id="jordan" aria-labelledby="jordan-name">
            <div className="bio-photo">
              <div className="avatar">
                <Img
                  src="images/jordan-jenkins-headshot.jpg"
                  alt="Jordan Jenkins, Realtor"
                  width={300}
                  height={300}
                  loading="lazy"
                  fallback="initials:JJ"
                />
              </div>
              <ul className="agent-contact">
                <li>
                  <a href="tel:+17249741964">724-974-1964</a>
                </li>
                <li>
                  <a href="mailto:jjenkinsrealtorpa@gmail.com">jjenkinsrealtorpa@gmail.com</a>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Realtor</p>
              <h2 id="jordan-name">Jordan Jenkins</h2>
              <hr className="divider" />
              <p>
                Your next move is a big deal, and it should feel exciting! Whether you're buying,
                selling or investing, I'm here to help you feel comfortable, informed and confident
                from our first conversation to the closing table.
              </p>
              <p>
                My clients appreciate my friendly approach, honest advice and quick responses. I
                help clients with residential, commercial and investment properties throughout
                Butler County and the Greater Pittsburgh Region.
              </p>
              <p>
                <strong>Let's connect. My door is always open!</strong>
              </p>
            </div>
          </article>

          <article className="bio" id="debra" aria-labelledby="debra-name">
            <div className="bio-photo">
              <div className="avatar">
                <Img
                  src="images/debra-monteleone-headshot.jpg"
                  alt="Debra Monteleone, Realtor"
                  width={300}
                  height={300}
                  loading="lazy"
                  fallback="initials:DM"
                />
              </div>
              <ul className="agent-contact">
                <li>
                  <a href="tel:+17247216666">724-721-6666</a>
                </li>
                <li>
                  <a href="mailto:debramonteleone192@gmail.com">debramonteleone192@gmail.com</a>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Realtor</p>
              <h2 id="debra-name">Debra Monteleone</h2>
              <hr className="divider" />
              <p>
                My real estate career started part time, but as my love for the profession grew, I
                made it full time. My ability to communicate clearly puts my clients at ease, and
                they know each step as we walk through it, from preapproval to the closing table.
              </p>
              <p>
                My past experience as a manager and team leader prepared me to guide you through one
                of the biggest decisions of your life. I cover Allegheny, Armstrong, Butler, Beaver,
                Mercer, Lawrence and Westmoreland counties, and I'm happy to travel from Washington
                County to Erie.
              </p>
              <p>
                <strong>
                  Whether you're a first-time buyer, buying your forever home or downsizing, I can
                  be your tour guide!
                </strong>
              </p>
            </div>
          </article>

          <article className="bio" id="brian" aria-labelledby="brian-name">
            <div className="bio-photo">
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
            </div>
            <div>
              <p className="eyebrow">Realtor</p>
              <h2 id="brian-name">Brian Versetti Jr.</h2>
              <hr className="divider" />
              <p>Brian is part of the Keystone Signature Realty team. Reach out to him directly:</p>
              <ul className="feature-list">
                <li>
                  <span className="check" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  <div>
                    <strong>Phone</strong>
                    <span>
                      <a href="tel:+14127376787">412-737-6787</a>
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
                      <a href="mailto:bversettijr@gmail.com">bversettijr@gmail.com</a>
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="section-sm bg-cream" aria-labelledby="about-cta-title">
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2 id="about-cta-title">Ready to talk about your move?</h2>
              <p>Call or text Stacey at 412-480-0393, or send us a note.</p>
            </div>
            <div className="btn-row">
              <a className="btn btn-primary" href="/#contact">
                Contact Us
              </a>
              <a className="btn btn-outline" href="/careers">
                Join Our Team
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
