/* ==========================================================================
   MARKET SNAPSHOT DATA: Stacey, this is the only part you need to edit.
   ==========================================================================
   Each month:
     1. Set lastUpdated to the date you're updating (e.g. "December 5, 2026").
     2. Set month to the month the numbers describe (e.g. "November 2026").
     3. For each county, type your numbers between the quotes, exactly as they
        should appear:
          medianPrice  → median sale price, e.g. "$285,000"
          homesSold    → number of homes sold that month, e.g. "412"
          daysOnMarket → average days on market, e.g. "27"
   Leave a value as "" (empty quotes) and that spot shows "Coming soon".
   ========================================================================== */

export const MARKET_DATA = {
  lastUpdated: "", // e.g. "December 5, 2026"
  month: "", // e.g. "November 2026"

  counties: [
    { name: "Allegheny", medianPrice: "", homesSold: "", daysOnMarket: "" },
    { name: "Butler", medianPrice: "", homesSold: "", daysOnMarket: "" },
    { name: "Beaver", medianPrice: "", homesSold: "", daysOnMarket: "" },
    { name: "Westmoreland", medianPrice: "", homesSold: "", daysOnMarket: "" },
    { name: "Washington", medianPrice: "", homesSold: "", daysOnMarket: "" },
    { name: "Mercer", medianPrice: "", homesSold: "", daysOnMarket: "" },
    { name: "Lawrence", medianPrice: "", homesSold: "", daysOnMarket: "" },
    { name: "Armstrong", medianPrice: "", homesSold: "", daysOnMarket: "" },
  ],
};
