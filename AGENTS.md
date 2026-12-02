<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Launch date, Substack URL, socials and the waitlist-count threshold live in `src/config/site.ts`; components read from there so one edit changes the whole page.
- Theme tokens live in `src/styles.css`; the default surface is ink and the `.paper` and `.rose-field` classes re-scope the same semantic tokens (incl. the surface-aware `strike` colour), so components never hardcode colours.
- Public forms insert straight from the browser into insert-only tables (RLS: anon INSERT only, no SELECT); the waitlist total is exposed only via the `get_waitlist_count()` security-definer function, so visitors never read rows.
- Business rules (count threshold, countdown maths) are pure helpers in `src/lib/launch.ts` with tests beside them.
- Headshot uploads must go to `guest-headshots/uploads/<uuid>.<jpg|jpeg|png|webp|gif>`; the storage insert policy enforces this path so anon uploads cannot collide or overwrite.
- Public insert policies validate name/email/length in WITH CHECK (mirroring the zod limits in src/lib/schemas.ts); keep both in sync.
