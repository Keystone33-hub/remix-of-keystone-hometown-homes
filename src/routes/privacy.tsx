// Owner: have this privacy policy reviewed before publishing.
import { createFileRoute } from "@tanstack/react-router";
import { siteHead } from "@/lib/site";

const title = "Privacy Policy | Keystone Signature Realty";
const description = "How Keystone Signature Realty handles contact inquiries, Google Fonts and visitor statistics.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    links: siteHead("/privacy").links,
    meta: [
      ...siteHead("/privacy").meta,
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <>
    <section className="hero page-hero solo" aria-labelledby="privacy-title">
      <div className="wrap">
        <p className="eyebrow">Keystone Signature Realty LLC</p>
        <h1 id="privacy-title">Privacy Policy</h1>
        <p className="lead">Effective: December 9, 2026</p>
      </div>
    </section>
    <section className="section"><div className="wrap">
      <h2>Information you send us</h2>
      <p>Our contact forms collect your name, phone number when requested, email, message, the page you came from, and the other answers you provide about your inquiry. We use this information to reply to you. It is stored privately in the site's database. We do not sell it.</p>
      <p>If we configure an additional lead-forwarding service, forms also send your inquiry to that service to help us respond. Additional forwarding is not currently configured.</p>
      <h2>Google Fonts</h2>
      <p>This site loads fonts from Google. Your browser requests the font files from Google, which receives those requests. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's privacy policy</a> describes how Google handles information.</p>
      <h2>Visitor statistics</h2>
      <p>On our published site, Lovable collects visitor statistics for us. Its analytics uses no cookies, stores nothing on your device, does not keep IP addresses and does not identify visitors. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable's privacy policy</a> explains how it handles this data.</p>
      <p>It records pages visited, where visitors came from, country, browser, operating system and device type, time on the site, page loading speed, errors, and clicks on buttons and links. Detailed data is kept for 90 days and daily summaries for a year.</p>
      <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.</p>
      <p>We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.</p>
      <h2>Hosting cookie</h2>
      <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
      <h2>Contact us</h2>
      <address>Keystone Signature Realty LLC<br />1158 Pittsburgh Road, Suite 200<br />Valencia, PA 16059<br />
        <a href="tel:+14124800393">412-480-0393</a><br />
        <a href="mailto:stacey.kovaly@gmail.com">stacey.kovaly@gmail.com</a>
      </address>
    </div></section>
  </>;
}