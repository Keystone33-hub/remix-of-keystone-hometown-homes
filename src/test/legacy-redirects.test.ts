import { describe, expect, it } from "vitest";
import { legacyRedirect } from "@/lib/legacy-redirects";

describe("legacyRedirect", () => {
  it.each([
    ["/evaluation", "/sell"],
    ["/myteam", "/about"],
    ["/snapshot", "/market-snapshot"],
    ["/contact", "/#contact"],
    ["/agents/Stacey-Kovaly/8887889", "/stacey-kovaly"],
    ["/agents/Jordan-Jenkins/8893786", "/jordan-jenkins"],
    ["/agents/Debra-Monteleone/8893785", "/debra-monteleone"],
    ["/agents/Brian-Versetti-Jr-/8936625", "/brian-versetti"],
    ["/valencia-PA", "/butler-county"],
    ["/gibsonia-PA/market", "/allegheny-county"],
    ["/wexford-PA/listings", "/buy"],
    ["/pine-twp-PA/treesdale/market", "/allegheny-county"],
    ["/penn-twp---but-PA/listings", "/buy"],
    ["/115-lyon-ave", "/buy"],
    ["/sold-listing/", "/buy"],
  ])("sends %s to %s", (from, to) => expect(legacyRedirect(from)).toBe(to));

  it("returns null for unknown addresses", () => {
    expect(legacyRedirect("/not-a-page")).toBeNull();
  });
});
