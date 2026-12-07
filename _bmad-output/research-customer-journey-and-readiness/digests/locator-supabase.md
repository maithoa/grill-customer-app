# Locator digest: `supabase/`

Commit: `9074ffa`. Search scope: `supabase/` only, at the pinned commit.

## 1. Public event discovery and detail

- `supabase/migrations/20260505_sprint1_init.sql:33 (public.events table) @ 9074ffa` — event UUID, name, location, banner, tagline, description, country, and times; requires `end_time > start_time`.
- `supabase/seed.sql:17 (event seed) @ 9074ffa` — inserts five sample events and upserts their details.
- No event listing/detail query or explicit public-read policy appears in the scoped files.

## 2. Login, sessions, protected pages

- `supabase/migrations/20260505_sprint1_init.sql:16 (public.customers table) @ 9074ffa` — customer record with unique integer `auth_id`, profile fields, and timestamps.
- `supabase/migrations/20260505_sprint1_init.sql:71 (customer_events_select_own policy) @ 9074ffa` — maps JWT `auth_id` claim to `customers.auth_id` for signup-row reads.
- No login, cookie/session, or protected-page flow appears in Supabase SQL.

## 3. Event signup

- `supabase/migrations/20260505_sprint1_init.sql:54 (public.customer_events table) @ 9074ffa` — customer/event foreign keys, signup timestamp, composite primary key.
- `supabase/migrations/20260505_sprint1_init.sql:69 (customer_events ownership policies) @ 9074ffa` — authenticated access is checked against the customer mapped from JWT `auth_id`; insert uses `WITH CHECK`, while update checks existing and resulting rows.
- `supabase/seed.sql:36 (signup seed) @ 9074ffa` — inserts sample customer/event associations and upserts timestamps.
- UI, server actions, and Lambda code are outside this search area.

## 4. Automated tests, CI, deployment

- `supabase/migrations/20260505_sprint1_init.sql:1 (initial schema migration) @ 9074ffa` — schema migration; no test, CI, or deployment runner is present.
- `supabase/seed.sql:1 (seed data) @ 9074ffa` — seed data; no test, CI, or deployment runner is present.
- Searches found no relevant test/CI/deployment paths under `supabase/`.
