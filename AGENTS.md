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
- Keep finite migrated copy in `src/content` as original Markdown; ContentPage groups service/product content into panels and PortfolioPage renders project cards, preserving source wording with purpose-built layouts.
- Shared site navigation and footer render around the root Outlet so all migrated pages stay consistent.
- Preserve original public media with Lovable Asset pointers; use semantic color tokens in styles.css for the white theme and gradient accents.
- Keep a dedicated file route for each original public page to preserve navigation and shareable URLs.

- Keep image expansion in native dialogs and menu expansion in explicit button state, with keyboard dismissal and reduced-motion styling, so interactions remain accessible without extra dependencies.

- Render the enquiry world map from finite Natural Earth geometry with library-managed wheel/pinch zoom and pan; do not imply selected countries are office locations.
- Scroll reveals use IntersectionObserver and Web Animations without mutating React-owned attributes, keeping hydration stable, content visible without JavaScript, and reduced motion respected.

- Keep the selected homepage photo as a high-priority absolute image behind transparent copy; share glass CSS tokens across surfaces with an opaque fallback for browsers without backdrop filtering.
- Animate navigation glass lenses with CSS pseudo-elements, not item dimensions, to avoid layout shifts; support focus, active pages, expanded Products and reduced motion.
- Use uploaded landscape asset images as fixed decorative subpage backdrops with a light readability veil; keep the editorial homepage photo separate and select backgrounds deterministically from the route.
- Scope photographic homepage styling under agriculture-home and the transparent original header under home-header, so subpage layouts stay unchanged.
- Use clear-glass refraction tokens over landscape backdrops; animate control reflections only during interaction and disable motion for reduced-motion users, keeping text stable and readable.

- Use PageBanner for all subpage introductions so white oversized title banners and their Explore more anchors stay consistent.
- Screenshot-matched homepage sections use reference-* classes and Alice typography; lime/dark circular-arrow buttons supersede older glass controls where the reference specifies them.
