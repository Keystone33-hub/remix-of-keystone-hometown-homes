import { describe, expect, it } from "vitest";
import { robotsText, siteHead, sitemapXml } from "@/lib/site";

describe("Configured public site URLs", () => {
  it("omits domain-dependent tags and sitemap entries until configured", () => {
    expect(siteHead("/privacy", "")).toEqual({ links: [], meta: [] });
    expect(sitemapXml(["/privacy"], "")).not.toContain("<loc>");
    expect(robotsText("User-agent: *\nAllow: /\nSitemap: https://old.example/sitemap.xml\n", "")).toBe("User-agent: *\nAllow: /\n");
  });
  it("uses the configured domain and includes the privacy page", () => {
    const domain = "https://example.com";
    expect(siteHead("/privacy", domain)).toEqual({ links: [{ rel: "canonical", href: `${domain}/privacy` }], meta: [{ property: "og:url", content: `${domain}/privacy` }] });
    expect(sitemapXml(["/", "/privacy"], domain)).toContain("<loc>https://example.com/privacy</loc>");
    expect(robotsText("User-agent: *\nAllow: /\n", domain)).toContain("Sitemap: https://example.com/sitemap.xml");
  });
});