import { Link } from "@tanstack/react-router";
import { KeystoneMark } from "./logo";

export function ComingSoon({ title, blurb }: { title: string; blurb: string }) {
  return (
    <section className="bg-cream">
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
        <KeystoneMark className="h-16 w-16" />
        <p className="mt-6 font-heading text-xs font-bold tracking-[0.3em] text-bronze">COMING SOON</p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold text-navy sm:text-5xl">{title}</h1>
        <p className="mt-4 text-lg text-navy/75">{blurb}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="tel:4124800393" className="rounded-full bg-gold-gradient px-6 py-3 font-heading font-bold text-navy">Call 412-480-0393</a>
          <Link to="/" className="rounded-full border-2 border-navy px-6 py-3 font-heading font-bold text-navy">Back to Home</Link>
        </div>
      </div>
    </section>
  );
}
