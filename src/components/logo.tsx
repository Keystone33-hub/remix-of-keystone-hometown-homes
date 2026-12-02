export function KeystoneMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ks-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--gold)" />
          <stop offset="100%" stopColor="var(--bronze)" />
        </linearGradient>
      </defs>
      <path d="M8 6h48l-10 52H18z" fill="url(#ks-gold)" />
      <path
        d="M26 18v28M26 32l12-14M29 29l11 17"
        stroke="var(--navy)"
        strokeWidth="5"
        strokeLinecap="square"
        fill="none"
      />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <KeystoneMark className="h-10 w-10 shrink-0" />
      <span className="leading-tight">
        <span
          className={`block font-heading text-base font-extrabold tracking-wide ${light ? "text-cream" : "text-navy"}`}
        >
          KEYSTONE SIGNATURE
        </span>
        <span className="block font-heading text-[0.65rem] font-semibold tracking-[0.3em] text-gold">
          REALTY LLC
        </span>
      </span>
    </span>
  );
}
