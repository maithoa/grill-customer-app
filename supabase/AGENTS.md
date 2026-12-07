<!-- bmad:context -->
<!-- Verified 2026-12-07 against 3587a12ef83ab59c78067cc17539e1d7d8fcef19. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## Database

- Keep schema changes in `supabase/migrations/` and seed data in `supabase/seed.sql`.
- Preserve the `customers`, `events`, and `customer_events` relationships.
- Keep `customer_events` ownership policies aligned with the authenticated `auth_id` claim and `customers.auth_id` mapping.

<!-- /bmad:context -->
