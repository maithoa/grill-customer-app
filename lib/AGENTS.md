<!-- bmad:context -->
<!-- Verified 2026-12-07 against 3587a12ef83ab59c78067cc17539e1d7d8fcef19. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## Shared frontend modules

Keep shared clients, queries, sessions, and server actions under `lib/`.

- Initialize Supabase through `lib/supabase.ts`; route reads through `lib/queries/`.
- Keep auth session reads and writes server-side through `lib/session.ts` and iron-session.
- Implement mutations through `lib/actions/`; use `AUTH_SERVICE_URL` for auth-service requests.

<!-- /bmad:context -->
