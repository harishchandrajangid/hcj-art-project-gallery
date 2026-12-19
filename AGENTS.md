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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project conventions
- Keep finite migrated copy in `src/content` as original Markdown; ContentPage groups service/product content into panels, WebsitePage organizes Web Design into purposeful sections, and PortfolioPage renders project cards, preserving source wording with purpose-built layouts.
- Shared site navigation and footer render around the root Outlet so all migrated pages stay consistent.
- Preserve original public media with Lovable Asset pointers; use semantic color tokens in styles.css for the original flat pastel blocks and white page backgrounds.
- Keep a dedicated file route for each original public page to preserve navigation and shareable URLs.

- Keep image expansion in native dialogs and menu expansion in explicit button state, with keyboard dismissal and reduced-motion styling, so interactions remain accessible without extra dependencies.

- Render the enquiry world map from finite Natural Earth geometry with library-managed wheel/pinch zoom and pan; do not imply selected countries are office locations.
- Scroll reveals use IntersectionObserver after hydration, leave content visible without JavaScript, and respect reduced motion.

- Keep the original signature artwork as a high-priority absolute image behind the black homepage headline; match supplied original-site screenshots rather than introducing glass or editorial redesigns.
- Load the Netlify adapter only when `NETLIFY=true` and disable Lovable's Nitro target there, so Netlify publishes `dist/client` without changing Lovable's deployment runtime.

- Netlify builds copy finite preserved media from public/__l5e into the asset-pointer paths; never fetch WordPress sources during deployment because that site is closed.

- OriginalIcon uses preserved original Font Awesome glyphs, and finite portfolio appearance metadata lives alongside migrated content; this preserves original block symbols and colors without external runtime dependencies.
