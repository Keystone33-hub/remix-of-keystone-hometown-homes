import { Link } from "@tanstack/react-router";
import { Logo } from "./logo";
import { navLinks } from "./nav-links";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm">A family-feel brokerage serving Western Pennsylvania. Bigger is not always better.</p>
        </div>
        <div>
          <h3 className="font-heading text-sm font-bold tracking-widest text-gold">VISIT OR CALL</h3>
          <address className="mt-4 space-y-1 text-sm not-italic">
            <p>1158 Pittsburgh Road, Suite 200</p>
            <p>Valencia, PA 16059</p>
            <p className="pt-2"><a href="tel:4124800393" className="hover:text-gold">412-480-0393</a></p>
            <p><a href="mailto:stacey.kovaly@gmail.com" className="break-all hover:text-gold">stacey.kovaly@gmail.com</a></p>
          </address>
        </div>
        <div>
          <h3 className="font-heading text-sm font-bold tracking-widest text-gold">EXPLORE</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-gold">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-xs sm:px-6">
          © {new Date().getFullYear()} Keystone Signature Realty LLC · Stacey Kovaly, Broker/Owner · License RM426281/RB070327
        </div>
      </div>
    </footer>
  );
}
