// Owner: set this to the real published domain, with no trailing slash.
export const SITE_URL: string = "https://keystonesignaturerealty.com";

// Home search (HouseJet). Opens in a new tab; HouseJet keeps its own search leads.
export const HOME_SEARCH_URL = "https://staceykovaly.housejet.com/search";

export function siteHead(path: string, baseUrl = SITE_URL) {
  const url = baseUrl ? `${baseUrl}${path}` : "";
  return {
    links: url ? [{ rel: "canonical", href: url }] : [],
    meta: url ? [{ property: "og:url", content: url }] : [],
  };
}

export function sitemapXml(paths: string[], baseUrl = SITE_URL) {
  const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const entries = baseUrl ? paths.map((path) => `  <url><loc>${escape(`${baseUrl}${path}`)}</loc></url>`).join("\n") : "";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

export function robotsText(existing: string, baseUrl = SITE_URL) {
  const rules = existing.replace(/^Sitemap:.*(?:\r?\n|$)/gmi, "").trimEnd();
  return `${rules}\n${baseUrl ? `\nSitemap: ${baseUrl}/sitemap.xml\n` : ""}`;
}