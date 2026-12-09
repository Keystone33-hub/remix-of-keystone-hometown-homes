import { Link } from "@tanstack/react-router";
import { Img } from "./img";
import { counties, navLinks } from "./nav-links";
import { activeSocials, SocialLinks } from "./social-links";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" to="/" aria-label="Keystone Signature Realty, home">
              <Img
                className="brand-logo"
                src="/images/keystone-logo.jpg"
                alt=""
                width={54}
                height={54}
                loading="lazy"
                fallback="logo-small"
              />
              <span className="brand-text">
                <span className="brand-name">Keystone Signature Realty</span>
                <span className="brand-sub">Western Pennsylvania</span>
              </span>
            </Link>
            <p className="footer-tag">Bigger is not always better.</p>
            <p>
              A small, family-feel brokerage led by a broker who lives here, works here and raised
              her family here.
            </p>
            {activeSocials.length > 0 && <h2 className="mt-3">Follow us</h2>}
            <SocialLinks />
          </div>
          <div>
            <h2>Visit or call</h2>
            <address>
              Keystone Signature Realty LLC
              <br />
              1158 Pittsburgh Road, Suite 200
              <br />
              Valencia, PA 16059
              <br />
              <a href="tel:+14124800393">412-480-0393</a>
              <br />
              <a href="mailto:stacey.kovaly@gmail.com">stacey.kovaly@gmail.com</a>
            </address>
          </div>
          <div>
            <h2>Explore</h2>
            <ul>
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Counties we serve</h2>
            <ul className="footer-counties">
              {counties.map((c) => (
                <li key={c}>
                  <a href={`/${c.toLowerCase()}-county`}>{c} County</a>
                </li>
              ))}
            </ul>
            <p>Stacey Kovaly, Broker/Owner</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Keystone Signature Realty LLC. All rights reserved.
          </p>
          <p>Stacey Kovaly PA License RM426281 &middot; Brokerage License RB070327</p>
          <p>Equal Housing Opportunity</p>
          <p><Link to="/privacy">Privacy Policy</Link></p>
        </div>
      </div>
    </footer>
  );
}
