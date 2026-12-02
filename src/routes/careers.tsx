import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "../components/coming-soon";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers | Keystone Signature Realty" },
      { name: "description", content: "Interested in joining a small brokerage with a family feel? Details are coming soon." },
      { property: "og:title", content: "Careers | Keystone Signature Realty" },
      { property: "og:description", content: "Interested in joining a small brokerage with a family feel? Details are coming soon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingSoon title="Careers" blurb="Interested in joining a small brokerage with a family feel? Details are coming soon." />,
});
