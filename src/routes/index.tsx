import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, GraduationCap, Home, KeyRound, LineChart, MapPin, Phone, Mail, Sun, TrendingUp, Users } from "lucide-react";
import hero from "../assets/home-hero.jpg.asset.json";
import { KeystoneMark } from "../components/logo";

const desc = "Keystone Signature Realty is a family-feel brokerage in Valencia, PA helping buyers and sellers across eight Western Pennsylvania counties.";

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

const clients = [
  { icon: KeyRound, title: "First-time buyers", text: "We walk you through every step, from your first showing to the closing table, at a pace that feels right." },
  { icon: Home, title: "Growing families", text: "Need more bedrooms, a bigger yard or a better commute? We'll help you sell and move up smoothly." },
  { icon: Users, title: "Empty nesters", text: "Ready for less house and more life? We make downsizing simple and respectful of the home you've built." },
  { icon: TrendingUp, title: "Investors", text: "Local knowledge of Western PA neighborhoods to help you weigh rentals and investment properties." },
  { icon: Sun, title: "Heading to Florida", text: "Relocating or retiring south? We'll handle the sale here so you can focus on what's next." },
];

const tools = [
  { to: "/mortgage-calculator" as const, icon: Calculator, title: "Mortgage Calculator", text: "Estimate a monthly payment." },
  { to: "/market-snapshot" as const, icon: LineChart, title: "Market Snapshot", text: "Local market conditions." },
  { to: "/re-class-coupons" as const, icon: GraduationCap, title: "RE Class Coupons", text: "Start your real estate career." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img src={hero.url} alt="Brick family home on a tree-lined Western Pennsylvania street at golden hour" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/70 to-navy/20 md:bg-linear-to-r" />
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 md:pb-28 md:pt-32">
          <p className="font-heading text-xs font-bold tracking-[0.3em] text-gold sm:text-sm">VALENCIA, PA · WESTERN PENNSYLVANIA</p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-black leading-[1.05] text-cream sm:text-6xl lg:text-7xl">
            Bigger is not always <span className="text-gold-gradient">better.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-cream/85 sm:text-xl">
            A small brokerage with a family feel. When you work with Keystone Signature Realty, you work with people who know your name, and your neighborhood.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/buy" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 font-heading font-bold text-navy">
              I'm buying <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/sell" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cream/70 px-7 py-3.5 font-heading font-bold text-cream hover:bg-cream hover:text-navy">
              I'm selling <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why small */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[auto_1fr] md:py-24">
          <KeystoneMark className="mx-auto h-28 w-28 md:h-40 md:w-40" />
          <div>
            <h2 className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">The keystone holds it all together.</h2>
            <p className="mt-4 max-w-3xl text-lg text-navy/80">
              In an arch, the keystone is the one stone that keeps everything in place. That's how we see our role in your move. As a locally owned brokerage, we give every client real attention, honest advice and a direct line to the broker, not a call center.
            </p>
          </div>
        </div>
      </section>

      {/* Who we help */}
      <section className="bg-background pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="font-heading text-xs font-bold tracking-[0.3em] text-bronze">WHO WE HELP</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy sm:text-4xl">Every chapter of home</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {clients.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy"><Icon className="h-6 w-6 text-gold" /></span>
                <h3 className="mt-4 font-heading text-xl font-bold text-navy">{title}</h3>
                <p className="mt-2 text-navy/75">{text}</p>
              </div>
            ))}
            <Link to="/careers" className="group flex flex-col justify-between rounded-2xl bg-gold-gradient p-6">
              <div>
                <h3 className="font-heading text-xl font-extrabold text-navy">Thinking about a real estate career?</h3>
                <p className="mt-2 text-navy/85">Grow with a brokerage that treats agents like family.</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-heading font-bold text-navy">Careers <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Counties */}
      <section className="bg-navy">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
          <div className="flex items-center gap-3">
            <MapPin className="h-6 w-6 shrink-0 text-gold" />
            <h2 className="font-heading text-2xl font-extrabold text-cream sm:text-3xl">Proudly serving Western Pennsylvania</h2>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {counties.map((c) => (
              <li key={c} className="rounded-xl border border-cream/15 px-4 py-4 text-center font-heading font-bold text-cream">
                {c} <span className="block text-xs font-semibold tracking-widest text-gold">COUNTY</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tools */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
          <h2 className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">Helpful tools</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {tools.map(({ to, icon: Icon, title, text }) => (
              <Link key={to} to={to} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-5 hover:border-gold">
                <Icon className="h-8 w-8 text-bronze" />
                <span className="min-w-0">
                  <span className="block font-heading font-bold text-navy">{title}</span>
                  <span className="block text-sm text-navy/70">{text}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-navy" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-background">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 md:py-24">
          <p className="font-heading text-xs font-bold tracking-[0.3em] text-bronze">LET'S TALK</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy sm:text-5xl">Call Stacey directly.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-navy/80">
            Stacey Kovaly, Broker/Owner, is happy to answer your questions, whether you're ready to move this month or just starting to think about it.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="tel:4124800393" className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 font-heading font-bold text-cream">
              <Phone className="h-4 w-4 text-gold" /> 412-480-0393
            </a>
            <a href="mailto:stacey.kovaly@gmail.com" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy px-7 py-3.5 font-heading font-bold text-navy">
              <Mail className="h-4 w-4" /> Email Stacey
            </a>
          </div>
          <p className="mt-6 text-sm text-navy/70">1158 Pittsburgh Road, Suite 200, Valencia, PA 16059</p>
        </div>
      </section>
    </>
  );
}
