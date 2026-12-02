import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "../components/coming-soon";

export const Route = createFileRoute("/re-class-coupons")({
  head: () => ({
    meta: [
      { title: "RE Class Coupons | Keystone Signature Realty" },
      { name: "description", content: "Real estate class coupons are coming soon. Call us to ask about current offers." },
      { property: "og:title", content: "RE Class Coupons | Keystone Signature Realty" },
      { property: "og:description", content: "Real estate class coupons are coming soon. Call us to ask about current offers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ComingSoon title="RE Class Coupons" blurb="Real estate class coupons are coming soon. Call us to ask about current offers." />,
});
