import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "../components/coming-soon";

export const Route = createFileRoute("/buy")({
  head: () => ({
    meta: [
      { title: "Buy a Home | Keystone Signature Realty" },
      { name: "description", content: "Home-buying help across Western Pennsylvania is on its way. In the meantime, give us a call." },
      { property: "og:title", content: "Buy a Home | Keystone Signature Realty" },
      { property: "og:description", content: "Home-buying help across Western Pennsylvania is on its way. In the meantime, give us a call." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingSoon title="Buy a Home" blurb="Home-buying help across Western Pennsylvania is on its way. In the meantime, give us a call." />,
});
