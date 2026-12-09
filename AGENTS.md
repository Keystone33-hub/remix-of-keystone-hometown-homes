<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Shared header/footer live in src/components and wrap <Outlet /> in __root.tsx; nav items come from src/components/nav-links.ts so menu and footer stay in sync.
- Brand colors are tokens (navy, gold, bronze, cream, --gradient-gold) in src/styles.css; use them, never raw hex in components.
- Contact form submissions are validated with a shared zod schema (src/lib/contact-schema.ts) and inserted server-side into contact_submissions; the table has no anon access so leads stay private.
- Every LeadForm uses the shared lead schema and server-side insert, preserving page-specific answers in details, so success cannot silently discard an inquiry.
- Leaf head metadata and build-time static SEO files use src/lib/site.ts; omit domain-dependent URLs until SITE_URL is configured, and derive sitemap paths from content route files to prevent stale domains.
