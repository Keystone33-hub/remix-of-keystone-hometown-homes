import { createFileRoute } from "@tanstack/react-router";
import { siteHead } from "@/lib/site";
import { Img } from "@/components/img";
import { LeadForm } from "@/components/lead-form";

const title = "Jordan Jenkins, Realtor | Keystone Signature Realty";
const description =
  "Meet Jordan Jenkins, Realtor at Keystone Signature Realty in Valencia, Butler County, PA. Call 724-974-1964 or send Jordan a note.";

export const Route = createFileRoute("/jordan-jenkins")({
  head: () => ({
    links: siteHead("/jordan-jenkins").links,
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
              name: "About",
              item: "https://keystonesignaturerealty.com/about",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Jordan Jenkins",
              item: "https://keystonesignaturerealty.com/jordan-jenkins",
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RealEstateAgent",
          name: "Jordan Jenkins",
          jobTitle: "Realtor",
          url: "https://keystonesignaturerealty.com/jordan-jenkins",
          image: "https://keystonesignaturerealty.com/images/jordan-jenkins-headshot.jpg",
          telephone: "+1-724-974-1964",
          email: "jjenkinsrealtorpa@gmail.com",
          worksFor: {
            "@type": "RealEstateAgent",
            name: "Keystone Signature Realty",
            url: "https://keystonesignaturerealty.com/",
          },
          address: {
            "@type": "PostalAddress",
            streetAddress: "1158 Pittsburgh Road, Suite 200",
            addressLocality: "Valencia",
            addressRegion: "PA",
            postalCode: "16059",
            addressCountry: "US",
          },
          areaServed: "Western Pennsylvania",
        }),
      },
    ],
    meta: [
      ...siteHead("/jordan-jenkins").meta,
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
      <section className="hero page-hero solo" aria-labelledby="agent-title">
        <div className="wrap">
          <p className="eyebrow">Realtor &middot; Keystone Signature Realty</p>
          <h1 id="agent-title">Jordan Jenkins</h1>
          <p className="lead">
            Serving buyers and sellers across Western Pennsylvania from our office in Valencia,
            Butler County.
          </p>
          <div className="btn-row">
            <a className="btn btn-primary" href="tel:+17249741964">
              Call 724-974-1964
            </a>
            <a className="btn btn-outline" href="#agent-contact">
              Send Jordan a note
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="agent-about-title">
        <div className="wrap">
          <article className="bio">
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
              <p className="eyebrow">Get to know Jordan</p>
              <h2 id="agent-about-title">About Jordan</h2>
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
        </div>
      </section>

      <section
        className="section bg-cream"
        id="agent-contact"
        aria-labelledby="agent-contact-title"
      >
        <div className="wrap split">
          <div>
            <p className="eyebrow">Let's talk</p>
            <h2 id="agent-contact-title">Work with Jordan</h2>
            <hr className="divider" />
            <p className="lead">
              Send a quick note and Jordan will be in touch within one business day.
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
                    <a href="tel:+17249741964">724-974-1964</a>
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
                    <a href="mailto:jjenkinsrealtorpa@gmail.com">jjenkinsrealtorpa@gmail.com</a>
                  </span>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <LeadForm
              id="jordan-jenkins-form"
              source="Jordan Jenkins bio page"
              leadType="General Inquiry"
              submitLabel="Send to Jordan"
              title="Contact Jordan"
            >
              <div className="field">
                <label htmlFor="jof-name">
                  Full name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="text" id="jof-name" name="name" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="jof-phone">
                  Phone{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="tel" id="jof-phone" name="phone" autoComplete="tel" required />
              </div>
              <div className="field full">
                <label htmlFor="jof-email">
                  Email{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input type="email" id="jof-email" name="email" autoComplete="email" required />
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
                    <input type="radio" id="jof-intent-0" name="intent" value="Buy" required />
                    <label htmlFor="jof-intent-0">Buy</label>
                  </span>
                  <span className="choice">
                    <input type="radio" id="jof-intent-1" name="intent" value="Sell" />
                    <label htmlFor="jof-intent-1">Sell</label>
                  </span>
                  <span className="choice">
                    <input type="radio" id="jof-intent-2" name="intent" value="Buy and sell" />
                    <label htmlFor="jof-intent-2">Both</label>
                  </span>
                  <span className="choice">
                    <input type="radio" id="jof-intent-3" name="intent" value="Invest" />
                    <label htmlFor="jof-intent-3">Invest</label>
                  </span>
                </div>
              </fieldset>
              <div className="field full">
                <label htmlFor="jof-message">Message</label>
                <textarea
                  id="jof-message"
                  name="message"
                  rows={4}
                  placeholder="Tell Jordan a little about what you're planning"
                ></textarea>
              </div>
            </LeadForm>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="more-team-title">
        <div className="wrap">
          <div className="section-head center">
            <p className="eyebrow">Our agents</p>
            <h2 id="more-team-title">Meet the rest of the team</h2>
            <hr className="divider" />
          </div>
          <div className="grid grid-3">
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
    </>
  );
}
