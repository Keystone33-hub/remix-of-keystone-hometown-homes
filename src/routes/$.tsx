import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { legacyRedirect } from "@/lib/legacy-redirects";

// Catch-all: old Lofty addresses get a permanent redirect; anything else is a 404.
export const Route = createFileRoute("/$")({
  beforeLoad: ({ location }) => {
    const target = legacyRedirect(location.pathname);
    if (target) throw redirect({ href: target, statusCode: 301 });
    throw notFound();
  },
});
