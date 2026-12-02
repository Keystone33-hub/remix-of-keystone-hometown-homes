import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "../components/coming-soon";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Keystone Signature Realty" },
      { name: "description", content: "Get to know Stacey and the Keystone Signature Realty family. This page is coming soon." },
      { property: "og:title", content: "About Us | Keystone Signature Realty" },
      { property: "og:description", content: "Get to know Stacey and the Keystone Signature Realty family. This page is coming soon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingSoon title="About Us" blurb="Get to know Stacey and the Keystone Signature Realty family. This page is coming soon." />,
});
