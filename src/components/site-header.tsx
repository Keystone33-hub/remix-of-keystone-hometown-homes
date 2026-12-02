import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./logo";
import { navLinks } from "./nav-links";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" aria-label="Keystone Signature Realty home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-5 xl:flex">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="font-heading text-sm font-semibold text-navy hover:text-bronze" activeProps={{ className: "text-bronze" }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="tel:4124800393" className="hidden items-center gap-2 rounded-full bg-navy px-4 py-2 font-heading text-sm font-bold text-cream sm:inline-flex">
            <Phone className="h-4 w-4 text-gold" /> 412-480-0393
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-navy xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-cream px-4 pb-5 xl:hidden">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block border-b border-border py-3.5 font-heading text-base font-semibold text-navy">
              {l.label}
            </Link>
          ))}
          <a href="tel:4124800393" className="mt-4 flex items-center justify-center gap-2 rounded-full bg-navy py-3 font-heading font-bold text-cream">
            <Phone className="h-4 w-4 text-gold" /> Call 412-480-0393
          </a>
        </nav>
      )}
    </header>
  );
}
