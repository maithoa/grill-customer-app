# Locator digest: `services/`

Commit: `9074ffa`. Search scope: `services/` only, at the pinned commit.

## 1. Public event discovery and detail

- `services/events/handler.ts:43 (listEvents) @ 9074ffa` — handles GET requests, filters by optional country, sorts by start time at lines 89–118. If `pathParameters.id` exists, queries one event and returns 404 when absent at lines 54–86.
- `services/events/serverless.yml:39 (events route) @ 9074ffa` — maps GET `/events`; no separate detail route appears in this service config.

## 2. Login, sessions, protected pages

- No login, session, or protected-page implementation found in `services/`.

## 3. Event signup

- `services/signups/handler.ts:36 (parseSignUpPayload) @ 9074ffa` — validates and trims customer/event IDs.
- `services/signups/handler.ts:65 (signUp) @ 9074ffa` — inserts into `customer_events` using Supabase service-role client at lines 97–102; returns 400 for invalid input, 409 for duplicates, and 201 on success at lines 83–130.

## 4. Tests, CI, deployment

- `services/events/package.json:6 (scripts) @ 9074ffa` and `services/signups/package.json:6 (scripts) @ 9074ffa` — define offline/deploy scripts.
- `services/events/serverless.yml:13 (provider) @ 9074ffa` — configures runtime, region, CORS, and SSM-backed Supabase settings; route declarations are at lines 39–42.
- `services/signups/serverless.yml:13 (provider) @ 9074ffa` — configures runtime, region, CORS, SSM-backed Supabase settings, and a five-minute warm-up schedule at lines 42–45.
- No test or CI paths found under `services/`.
