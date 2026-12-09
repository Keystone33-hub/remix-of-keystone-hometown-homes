import { createFileRoute, redirect } from "@tanstack/react-router";

// The class coupons now live on the Careers page. Old links and bookmarks go there.
export const Route = createFileRoute("/re-class-coupons")({
  beforeLoad: () => {
    throw redirect({ href: "/careers#class-coupons", statusCode: 301 });
  },
});
