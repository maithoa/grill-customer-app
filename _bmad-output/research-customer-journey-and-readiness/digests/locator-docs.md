# Locator digest: `docs/`

Commit: `9074ffa`. Search scope: `docs/` only, at the pinned commit.

## 1. Public event discovery and detail

- `docs/deploy/runbook.md:87 (Smoke Test) @ 9074ffa` — manually browse events page and confirm the list renders at line 90. No event-detail flow documented.

## 2. Login, sessions, protected pages

- `docs/deploy/runbook.md:87 (Smoke Test) @ 9074ffa` — manually log in with valid customer account at line 91 and confirm dashboard reflects signup at line 93.
- `docs/supabase-setup.md:49 (RLS Model Assumption) @ 9074ffa` — `customer_events` ownership assumes authenticated JWT `auth_id` mapped to `customers.auth_id`; queries can be denied if claim is absent.
- No session handling or protected-page implementation documented here.

## 3. Event signup

- `docs/deploy/runbook.md:87 (Smoke Test) @ 9074ffa` — manually sign up, check dashboard, and verify browser calls to events/signups APIs with configured-origin CORS at lines 92–94.
- `docs/supabase-setup.md:11 (Apply Order) @ 9074ffa` and `:36 (Quick Verification Queries)` — apply migration before seed; verify `customer_events`; ownership-policy assumption appears at lines 49–54.
- No implementation trace from UI through actions/Lambda to Supabase write in `docs/`.

## 4. Tests, CI, deployment

- `docs/deploy/runbook.md:44 (Deploy Commands) @ 9074ffa` — deploy Events and Signups with Serverless; post-deploy checks for services, warm-up, and concurrency at lines 44–85.
- `docs/deploy/runbook.md:87 (Smoke Test) @ 9074ffa` — documents a manual customer-flow check.
- `docs/deploy/aws-params.md:5 (SSM Parameter Names) @ 9074ffa` — lists Supabase SSM parameters and commands to set/verify them at lines 21–58.
- No automated test commands or CI workflows found in `docs/`.
