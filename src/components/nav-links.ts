export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/buy", label: "Buy" },
  { to: "/sell", label: "Sell" },
  { to: "/about", label: "About" },
  { to: "/careers", label: "Careers" },
  { to: "/re-class-coupons", label: "RE Class Coupons" },
  { to: "/mortgage-calculator", label: "Mortgage Calculator" },
  { to: "/market-snapshot", label: "Market Snapshot" },
  { to: "/communities", label: "Communities" },
] as const;

/** Main menu: About first, sub-pages tucked under their parent. */
export const menu: { to: string; label: string; sub?: { to: string; label: string }[] }[] = [
  { to: "/about", label: "About" },
  {
    to: "/buy",
    label: "Buy",
    sub: [
      { to: "/buy", label: "Buy a home" },
      { to: "/mortgage-calculator", label: "Mortgage calculator" },
    ],
  },
  { to: "/sell", label: "Sell" },
  { to: "/communities", label: "Communities" },
  { to: "/market-snapshot", label: "Market Snapshot" },
  {
    to: "/careers",
    label: "Careers",
    sub: [
      { to: "/careers", label: "Join our team" },
      { to: "/re-class-coupons", label: "RE class coupons" },
    ],
  },
];

/**
 * Social profiles: paste each full profile address between the quotes.
 * Until then the icons show as placeholders and aren't clickable.
 */
export const socials = [
  { name: "Facebook", url: "https://www.facebook.com/HelpingYouBuildYourDreamsOneHomeAtATime" },
  { name: "Instagram", url: "https://www.instagram.com/keystonesignaturerealty" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/stacey-kovaly-204109402" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UC4US_DiH_DxhUPK434J2WbA" },
] as const;

export const counties = [
  "Allegheny",
  "Butler",
  "Beaver",
  "Westmoreland",
  "Washington",
  "Mercer",
  "Lawrence",
  "Armstrong",
] as const;
