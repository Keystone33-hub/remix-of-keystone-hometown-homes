import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Img } from "./img";
import { navLinks } from "./nav-links";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link className="brand" to="/" aria-label="Keystone Signature Realty, home">
            <Img
              className="brand-logo"
              src="/images/keystone-logo.jpg"
              alt=""
              width={54}
              height={54}
              fallback="logo-small"
            />
            <span className="brand-text">
              <span className="brand-name">Keystone Signature Realty</span>
              <span className="brand-sub">Western Pennsylvania</span>
            </span>
          </Link>
          <button
            ref={toggleRef}
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="bars" aria-hidden="true"></span> Menu
          </button>
          <nav className={`site-nav${open ? " open" : ""}`} id="site-nav" aria-label="Main">
            <ul>
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    activeOptions={{ exact: true }}
                    activeProps={{ "aria-current": "page" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="nav-call">
                <a href="tel:+14124800393">Call 412-480-0393</a>
              </li>
            </ul>
          </nav>
          <a className="header-call" href="tel:+14124800393">
            412-480-0393
          </a>
        </div>
      </header>
    </>
  );
}
