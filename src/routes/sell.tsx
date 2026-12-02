import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "../components/coming-soon";

export const Route = createFileRoute("/sell")({
  head: () => ({
    meta: [
      { title: "Sell Your Home | Keystone Signature Realty" },
      { name: "description", content: "Our seller resources are on the way. In the meantime, call us to talk about your move." },
      { property: "og:title", content: "Sell Your Home | Keystone Signature Realty" },
      { property: "og:description", content: "Our seller resources are on the way. In the meantime, call us to talk about your move." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingSoon title="Sell Your Home" blurb="Our seller resources are on the way. In the meantime, call us to talk about your move." />,
});
