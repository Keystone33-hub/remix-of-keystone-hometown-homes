import { createFileRoute } from "@tanstack/react-router";
import { siteHead } from "@/lib/site";
import { Img } from "@/components/img";

const title = "About Stacey Kovaly & Our Team | Keystone Signature Realty";
const description =
  "Meet Broker/Owner Stacey Kovaly, a Pine-Richland resident for more than 26 years, and the Keystone Signature Realty team in Valencia, Butler County, PA.";

export const Route = createFileRoute("/about")({
  head: () => ({
    links: siteHead("/about").links,
    meta: [
      ...siteHead("/about").meta,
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

      <section className="section" id="team" aria-labelledby="team-title">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">Our agents</p>
            <h2 id="team-title">Meet the team</h2>
            <hr className="divider" />
            <p className="lead">
              Every agent here is local, reachable and backed by a broker who still works with
              clients every day. Choose an agent to read their story.
            </p>
          </div>
          <div className="grid grid-4">
            <article className="card agent-card">
              <a
                className="agent-photo-link"
                href="/stacey-kovaly"
                tabIndex={-1}
                aria-hidden="true"
              >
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
              </a>
              <h3>
                <a href="/stacey-kovaly">Stacey Kovaly</a>
              </h3>
              <p className="agent-role">Broker/Owner</p>
              <ul className="agent-contact">
                <li>
                  <a href="tel:+14124800393">412-480-0393</a>
                </li>
                <li>
                  <a href="mailto:stacey.kovaly@gmail.com">stacey.kovaly@gmail.com</a>
                </li>
              </ul>
              <a className="agent-more" href="/stacey-kovaly">
                Meet Stacey <span aria-hidden="true">&rarr;</span>
                <span className="visually-hidden"> (Stacey Kovaly's bio)</span>
              </a>
            </article>
            <article className="card agent-card">
              <a
                className="agent-photo-link"
                href="/jordan-jenkins"
                tabIndex={-1}
                aria-hidden="true"
              >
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
              </a>
              <h3>
                <a href="/jordan-jenkins">Jordan Jenkins</a>
              </h3>
              <p className="agent-role">Realtor</p>
              <ul className="agent-contact">
                <li>
                  <a href="tel:+17249741964">724-974-1964</a>
                </li>
                <li>
                  <a href="mailto:jjenkinsrealtorpa@gmail.com">jjenkinsrealtorpa@gmail.com</a>
                </li>
              </ul>
              <a className="agent-more" href="/jordan-jenkins">
                Meet Jordan <span aria-hidden="true">&rarr;</span>
                <span className="visually-hidden"> (Jordan Jenkins's bio)</span>
              </a>
            </article>
            <article className="card agent-card">
              <a
                className="agent-photo-link"
                href="/brian-versetti"
                tabIndex={-1}
                aria-hidden="true"
              >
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
              </a>
              <h3>
                <a href="/brian-versetti">Brian Versetti Jr.</a>
              </h3>
              <p className="agent-role">Realtor</p>
              <ul className="agent-contact">
                <li>
                  <a href="tel:+14127376787">412-737-6787</a>
                </li>
                <li>
                  <a href="mailto:bversettijr@gmail.com">bversettijr@gmail.com</a>
                </li>
              </ul>
              <a className="agent-more" href="/brian-versetti">
                Meet Brian <span aria-hidden="true">&rarr;</span>
                <span className="visually-hidden"> (Brian Versetti Jr.'s bio)</span>
              </a>
            </article>
            <article className="card agent-card">
              <a
                className="agent-photo-link"
                href="/debra-monteleone"
                tabIndex={-1}
                aria-hidden="true"
              >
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
              </a>
              <h3>
                <a href="/debra-monteleone">Debra Monteleone</a>
              </h3>
              <p className="agent-role">Realtor</p>
              <ul className="agent-contact">
                <li>
                  <a href="tel:+17247216666">724-721-6666</a>
                </li>
                <li>
                  <a href="mailto:debramonteleone192@gmail.com">debramonteleone192@gmail.com</a>
                </li>
              </ul>
              <a className="agent-more" href="/debra-monteleone">
                Meet Debra <span aria-hidden="true">&rarr;</span>
                <span className="visually-hidden"> (Debra Monteleone's bio)</span>
              </a>
            </article>
          </div>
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
