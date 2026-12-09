// Permanent (301) redirects from the old Lofty site's addresses to the matching
// pages here, so Google keeps the old pages' ranking and visitors with old
// bookmarks or links land in the right place.

const EXACT: Record<string, string> = {
  "/evaluation": "/sell",
  "/myteam": "/about",
  "/reviews": "/about",
  "/contact": "/#contact",
  "/snapshot": "/market-snapshot",
  "/listing": "/buy",
  "/featured-listing": "/buy",
  "/sold-listing": "/buy",
};

const AGENTS: Record<string, string> = {
  "stacey-kovaly": "/stacey-kovaly",
  "jordan-jenkins": "/jordan-jenkins",
  "debra-monteleone": "/debra-monteleone",
  "brian-versetti-jr-": "/brian-versetti",
};

// Old town pages -> the county page that covers the town.
const TOWN_COUNTY: Record<string, string> = {
  "valencia-pa": "/butler-county",
  "butler-pa": "/butler-county",
  "e-butler-boro-pa": "/butler-county",
  "cranberry-twp-pa": "/butler-county",
  "adams-twp-pa": "/butler-county",
  "penn-twp---but-pa": "/butler-county",
  "gibsonia-pa": "/allegheny-county",
  "wexford-pa": "/allegheny-county",
  "pine-twp-pa": "/allegheny-county",
};

/** Returns the new path for an old address, or null when there is no match. */
export function legacyRedirect(pathname: string): string | null {
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (EXACT[path]) return EXACT[path];

  const parts = path.split("/").filter(Boolean);

  // /agents/Stacey-Kovaly/8887889
  if (parts[0] === "agents" && parts[1]) return AGENTS[parts[1]] ?? "/about";

  // /valencia-PA, /valencia-PA/listings, /pine-twp-PA/treesdale/market
  const county = parts[0] ? TOWN_COUNTY[parts[0]] : undefined;
  if (county) return parts.includes("listings") ? "/buy" : county;

  // Old single-home pages such as /115-lyon-ave
  if (parts.length === 1 && /^\d/.test(parts[0] ?? "")) return "/buy";

  return null;
}
