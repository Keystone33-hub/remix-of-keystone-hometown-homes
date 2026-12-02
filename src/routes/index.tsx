import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Handshake, Home, KeyRound, Mail, MapPin, Phone, Search, ShieldCheck, TrendingUp } from "lucide-react";
import { ContactForm } from "../components/contact-form";
import hero from "../assets/home-hero.jpg.asset.json";
import { KeystoneMark } from "../components/logo";

const desc = "Keystone Signature Realty is a family-feel brokerage in Valencia, PA guided by a broker who lives here, serving eight Western Pennsylvania counties.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Keystone Signature Realty | Valencia, PA Real Estate" },
      { name: "description", content: desc },
      { property: "og:title", content: "Keystone Signature Realty | Valencia, PA Real Estate" },
      { property: "og:description", content: desc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const counties = ["Allegheny", "Butler", "Beaver", "Westmoreland", "Washington", "Mercer", "Lawrence", "Armstrong"];

const paths = [
  { to: "/buy" as const, icon: KeyRound, title: "Buy", text: "From first homes to forever homes, find the right place across Western PA with a local guide." },
  { to: "/sell" as const, icon: Home, title: "Sell", text: "Moving up, downsizing or heading to Florida? Get honest pricing advice and a plan that fits." },
  { to: "/market-snapshot" as const, icon: TrendingUp, title: "Invest", text: "Weigh rentals and investment properties with someone who knows these neighborhoods." },
];

const why = [
  { icon: Award, text: "Licensed in real estate for over 26 years" },
  { icon: ShieldCheck, text: "Broker since 2011" },
  { icon: MapPin, text: "Pine-Richland resident for more than 26 years" },
  { icon: Handshake, text: "A broker who still works directly with clients and is accountable for every transaction" },
];

const team = [
  { name: "Stacey Kovaly", role: "Broker/Owner", phone: "412-480-0393", email: "stacey.kovaly@gmail.com" },
  { name: "Jordan Jenkins", role: "", phone: "724-974-1964", email: "jjenkinsrealtorpa@gmail.com" },
  { name: "Brian Versetti Jr.", role: "", phone: "412-737-6787", email: "bversettijr@gmail.com" },
  { name: "Debra Monteleone", role: "", phone: "724-721-6666", email: "debramonteleone192@gmail.com" },
];

const initials = (n: string) => n.split(" ").filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
const tel = (p: string) => `tel:${p.replace(/\D/g, "")}`;

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img src={hero.url} alt="Brick family home on a tree-lined Western Pennsylvania street at golden hour" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/80 to-navy/40" />
        <div className="mx-auto flex max-w-5xl flex-col items-center px-4 pb-16 pt-12 text-center sm:px-6 md:pb-24 md:pt-16">
          <div data-logo-spot className="flex h-32 w-32 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gold/70 bg-navy/60 sm:h-40 sm:w-40">
            <KeystoneMark className="h-14 w-14 opacity-90" />
            <span className="mt-2 font-heading text-[0.65rem] font-bold tracking-widest text-gold">LOGO</span>
          </div>
          <p className="mt-8 font-heading text-xs font-bold tracking-[0.3em] text-gold sm:text-sm">KEYSTONE SIGNATURE REALTY</p>
          <h1 className="mt-4 font-heading text-4xl font-black leading-[1.08] text-cream sm:text-6xl">
            Western Pennsylvania real estate, guided by a broker who <span className="text-gold-gradient">lives here.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-cream/85 sm:text-xl">
            A small brokerage with a family feel, because bigger is not always better.
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link to="/sell" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-4 font-heading font-bold text-navy">
              What's My Home Worth? <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/buy" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/70 px-7 py-4 font-heading font-bold text-cream hover:bg-cream hover:text-navy">
              Start My Home Search <Search className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Paths */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
          <p className="font-heading text-xs font-bold tracking-[0.3em] text-bronze">HOW CAN WE HELP?</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy sm:text-4xl">Choose your path</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {paths.map(({ to, icon: Icon, title, text }) => (
              <Link key={title} to={to} className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-colors hover:border-gold">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-navy"><Icon className="h-7 w-7 text-gold" /></span>
                <h3 className="mt-5 font-heading text-2xl font-extrabold text-navy">{title}</h3>
                <p className="mt-2 flex-1 text-navy/75">{text}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-heading font-bold text-bronze">Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="bg-navy">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[2fr_3fr] md:py-24">
          <div>
            <p className="font-heading text-xs font-bold tracking-[0.3em] text-gold">WHY KEYSTONE</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-cream sm:text-4xl">Experience you can call directly.</h2>
            <p className="mt-4 text-lg text-cream/80">In an arch, the keystone holds everything together. That's the role we take in your move.</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {why.map(({ icon: Icon, text }) => (
              <li key={text} className="rounded-2xl border border-cream/15 p-6">
                <Icon className="h-7 w-7 text-gold" />
                <p className="mt-3 font-heading text-lg font-bold leading-snug text-cream">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Counties */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-extrabold text-navy sm:text-3xl">Counties we serve</h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
            {counties.map((c) => (
              <li key={c} className="rounded-full border-2 border-navy/15 bg-card px-4 py-2 font-heading text-sm font-bold text-navy">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-24">
          <p className="font-heading text-xs font-bold tracking-[0.3em] text-bronze">THE KEYSTONE FAMILY</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy sm:text-4xl">Meet our team</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((p) => (
              <article key={p.name} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <div data-photo-spot className="flex aspect-[4/3] items-center justify-center bg-navy">
                  <span className="font-heading text-4xl font-black text-gold-gradient">{initials(p.name)}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-extrabold text-navy">{p.name}</h3>
                  {p.role && <p className="font-heading text-xs font-bold tracking-widest text-bronze">{p.role.toUpperCase()}</p>}
                  <a href={tel(p.phone)} className="mt-3 flex items-center gap-2 text-navy hover:text-bronze"><Phone className="h-4 w-4 shrink-0 text-bronze" />{p.phone}</a>
                  <a href={`mailto:${p.email}`} className="mt-1.5 flex min-w-0 items-center gap-2 text-sm text-navy hover:text-bronze"><Mail className="h-4 w-4 shrink-0 text-bronze" /><span className="truncate">{p.email}</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-navy">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[2fr_3fr] md:py-24">
          <div>
            <p className="font-heading text-xs font-bold tracking-[0.3em] text-gold">LET'S TALK</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-cream sm:text-4xl">Tell us about your move.</h2>
            <p className="mt-4 text-lg text-cream/80">Send a note and we'll reach out, or call the office directly.</p>
            <a href="tel:4124800393" className="mt-6 flex items-center gap-2 font-heading text-xl font-bold text-gold"><Phone className="h-5 w-5" /> 412-480-0393</a>
            <p className="mt-3 text-cream/70">1158 Pittsburgh Road, Suite 200<br />Valencia, PA 16059</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
