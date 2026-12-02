import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "../components/coming-soon";

export const Route = createFileRoute("/market-snapshot")({
  head: () => ({
    meta: [
      { title: "Market Snapshot | Keystone Signature Realty" },
      { name: "description", content: "A look at local Western Pennsylvania market conditions is coming soon." },
      { property: "og:title", content: "Market Snapshot | Keystone Signature Realty" },
      { property: "og:description", content: "A look at local Western Pennsylvania market conditions is coming soon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingSoon title="Market Snapshot" blurb="A look at local Western Pennsylvania market conditions is coming soon." />,
});
