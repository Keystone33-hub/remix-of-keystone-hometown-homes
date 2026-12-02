import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "../components/coming-soon";

export const Route = createFileRoute("/mortgage-calculator")({
  head: () => ({
    meta: [
      { title: "Mortgage Calculator | Keystone Signature Realty" },
      { name: "description", content: "An easy monthly-payment calculator is coming soon." },
      { property: "og:title", content: "Mortgage Calculator | Keystone Signature Realty" },
      { property: "og:description", content: "An easy monthly-payment calculator is coming soon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingSoon title="Mortgage Calculator" blurb="An easy monthly-payment calculator is coming soon." />,
});
