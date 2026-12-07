---
title: 'Codebase research: customer journey and readiness'
type: codebase
ask: |-
  Before we move forward to revamp the app, is this working today?
repository: '/Users/thoanguyen/Documents/UpSkills/grill-customers-app'
commit: '9074ffab6896e911a409f5627d57216022d9aaa0'
branch: 'dev'
status: complete
validation: 'normal'
claims: {verified: 5, unverified: 0, overturned: 0}
created: '2026-12-07'
updated: '2026-12-07'
---

# Codebase research: customer journey and readiness

## Questions

1. How does public event discovery and the event-detail flow work?
2. How are login, sessions, and protected customer pages handled?
3. How does event sign-up flow from the UI through server actions, Lambda, and Supabase?
4. What automated test, CI, and deployment code paths exercise or publish these customer-facing flows?

## 1. How does public event discovery and the event-detail flow work?

The public events page reads the optional session and resolves a signed-in customer's country; a failed country lookup removes the country filter. (`app/(public)/events/page.tsx:22-48 (getPreferredCountry) @ 9074ffa`)

It requests events from the Events API; a non-OK API response renders an empty list. Each returned event links to `/events/{id}`. (`app/(public)/events/page.tsx:50-81 (getUpcomingEvents, EventsPage) @ 9074ffa`; `app/(public)/events/page.tsx:99-109 (EventsPage) @ 9074ffa`)

The Events Lambda accepts GET requests, optionally filters by country, and sorts by start time; this handler path does not exclude past events. (`services/events/handler.ts:43-48 (listEvents) @ 9074ffa`; `services/events/handler.ts:89-101 (listEvents) @ 9074ffa`)

A separate Supabase helper selects upcoming events, but the public page does not call it. (`lib/queries/events.ts:47-61 (getHotUpcomingEvents) @ 9074ffa`)

The Next.js event-detail page fetches `/events/{id}` and renders a not-found page for a 404 or invalid event payload. It throws for other non-OK responses. Although the Events Lambda handler contains ID-parameter lookup logic, the Lambda's Serverless configuration declares only `GET /events`. Therefore, the deployed Lambda route does not expose the detail API path that the page requests. (`app/(public)/events/[id]/page.tsx:34-62 (getEventDetail, EventDetailPage) @ 9074ffa`; `services/events/handler.ts:54-86 (listEvents) @ 9074ffa`; `services/events/serverless.yml:39-42 (listEvents.events) @ 9074ffa`)

## 2. How are login, sessions, and protected customer pages handled?

The login page submits credentials to `loginAction`, which posts to `AUTH_SERVICE_URL`'s customer-login endpoint and validates required response fields. (`app/login/page.tsx:20-41 (LoginPage) @ 9074ffa`; `lib/actions/loginAction.ts:25-58 (loginAction) @ 9074ffa`)

The action stores the returned user in the session and redirects to a sanitized path; invalid input or an unsuccessful response returns the user to login with an error. (`lib/actions/loginAction.ts:58-84 (loginAction) @ 9074ffa`)

The session cookie is `HTTP-only`, is secure in production, and uses `sameSite: 'strict'`. If `SESSION_SECRET` is absent or shorter than 32 characters, the code selects a development fallback without conditioning that choice on `NODE_ENV`. (`lib/session.ts:14-31 (sessionOptions, getSession) @ 9074ffa`)

Middleware permits `/events…` paths, redirects unauthenticated `/` requests to login, and redirects cookie-present login requests to `/`. Protected layout and dashboard also verify `session.user`; the dashboard looks up a customer by the session ID, throws on query error, and displays a missing-profile state when no customer exists. (`middleware.ts:6-29 (isPublicPath, middleware) @ 9074ffa`; `app/(protected)/layout.tsx:4-9 (ProtectedLayout) @ 9074ffa`; `app/(protected)/page.tsx:57-88 (ProtectedDashboardPage) @ 9074ffa`; `lib/queries/customers.ts:12-25 (getCustomerByAuthId) @ 9074ffa`)

The database migration makes `customers.auth_id` unique and defines signup-row ownership policies using the JWT `auth_id` claim. (`supabase/migrations/20260505_sprint1_init.sql:16-24 (public.customers) @ 9074ffa`; `supabase/migrations/20260505_sprint1_init.sql:73-85 (customer_events_select_own) @ 9074ffa`)

## 3. How does event sign-up flow from the UI through server actions, Lambda, and Supabase?

The event detail checks session and customer state before binding the event ID to `signUpAction`. (`app/(public)/events/[id]/page.tsx:59-72 (EventDetailPage) @ 9074ffa`; `app/(public)/events/[id]/page.tsx:111-116 (EventDetailPage) @ 9074ffa`)

Dashboard cards also bind the event ID to the action. (`app/(protected)/page.tsx:46-51 (EventCard) @ 9074ffa`)

`SignUpButton` gives unauthenticated users an event-specific login link; for authenticated users it shows optimistic signup state and rolls back with an error if the action fails. (`components/events/SignUpButton.tsx:39-52 (SignUpButton) @ 9074ffa`; `components/events/SignUpButton.tsx:74-109 (handleSignUp) @ 9074ffa`)

The server action rejects invalid event IDs, requires a session and customer profile, then POSTs customer and event IDs to `/signups`. (`lib/actions/signUpAction.ts:17-48 (signUpAction) @ 9074ffa`)

On success, the server action revalidates the dashboard and event page. (`lib/actions/signUpAction.ts:59-69 (signUpAction) @ 9074ffa`)

The Signups Lambda validates the request shape and inserts the IDs into `customer_events`. (`services/signups/handler.ts:36-55 (parseSignUpPayload) @ 9074ffa`; `services/signups/handler.ts:96-103 (signUp) @ 9074ffa`)

The signup table has customer/event foreign keys and a composite primary key. (`supabase/migrations/20260505_sprint1_init.sql:54-60 (customer_events) @ 9074ffa`)

The Lambda is initialized with `SUPABASE_SERVICE_ROLE_KEY` and writes the submitted IDs, but its handler does not validate caller identity or ownership. The migration's insert policy scopes access by matching authenticated JWT `auth_id` to a customer record; the handler path does not attach or validate a caller JWT, so the source contains no explicit ownership check before the write. Whether the configured service-role client bypasses that database policy depends on Supabase behavior outside this source-only run. (`services/signups/handler.ts:22-34 (getSupabaseEnv) @ 9074ffa`; `services/signups/handler.ts:65-103 (signUp) @ 9074ffa`; `lib/actions/signUpAction.ts:17-48 (signUpAction) @ 9074ffa`; `supabase/migrations/20260505_sprint1_init.sql:89-103 (customer_events_insert_own) @ 9074ffa`)

Malformed payloads return 400, non-POST requests return 405, duplicate signups return 409, and other insertion or handler errors return 500. (`services/signups/handler.ts:36-63 (parseSignUpPayload, isDuplicateSignUpError) @ 9074ffa`; `services/signups/handler.ts:68-94 (signUp) @ 9074ffa`; `services/signups/handler.ts:105-145 (signUp) @ 9074ffa`)

The server action maps failed responses and fetch errors to failure results. (`lib/actions/signUpAction.ts:50-74 (signUpAction) @ 9074ffa`)

## 4. What automated test, CI, and deployment code paths exercise or publish these customer-facing flows?

The CI workflow runs `npm ci`, `npm run lint`, and `npm run build`; the root npm scripts define no test command. A repository search found no recognized test files or test-runner configuration, and the two Lambda packages expose only `offline` and `deploy` scripts. (`.github/workflows/ci.yml:40-47 (steps) @ 9074ffa`; `package.json:5-13 (scripts) @ 9074ffa`; `services/events/package.json:5-7 (scripts) @ 9074ffa`; `services/signups/package.json:5-7 (scripts) @ 9074ffa`)

Lambda deployment is triggered by pushes to `dev` or `master` affecting service paths, or by manual dispatch with a selected stage. (`.github/workflows/deploy-lambdas.yml:4-10 (push) @ 9074ffa`; `.github/workflows/deploy-lambdas.yml:11-19 (workflow_dispatch) @ 9074ffa`)

The workflow configures AWS credentials and deploys both services. (`.github/workflows/deploy-lambdas.yml:41-58 (Determine stage) @ 9074ffa`; `.github/workflows/deploy-lambdas.yml:72-78 (deploy steps) @ 9074ffa`)

Amplify installs dependencies, builds Next.js, and publishes `.next`; its build file contains no test or lint step. These files define deployment paths, not evidence that a live deployment succeeded. (`amplify.yml:2-13 (frontend) @ 9074ffa`)

The deployment runbook's customer-flow smoke check is manual: browse events, log in, sign up, verify dashboard reflection, and inspect API/CORS responses. It is not an automated CI test. (`docs/deploy/runbook.md:87-95 (Smoke Test) @ 9074ffa`)

During this assessment, `npm run build` passed and `npm run lint` failed on four errors in the excluded BMad hook file: three `no-require-imports` and one `no-assign-module-variable`. The checked worktree tree matched the pinned `dev` tree; see [local check record](./digests/local-checks.md).

## Where the answers meet

The dashboard and signup action both use `getCustomerByAuthId` to map the session user ID to a customer profile; the query filters on `auth_id` and throws on Supabase query errors. (`app/(protected)/page.tsx:64-88 (ProtectedDashboardPage) @ 9074ffa`; `lib/actions/signUpAction.ts:17-32 (signUpAction) @ 9074ffa`; `lib/queries/customers.ts:12-25 (getCustomerByAuthId) @ 9074ffa`)

## Open questions

- The source and workflow files do not establish whether the current Amplify site, Events Lambda, Signups Lambda, auth service, or Supabase environment is reachable. Which deployed environment and URLs should be used for a live smoke test, and are test credentials available?
- The repository source does not establish whether Supabase applies the `customer_events` ownership policy to the configured service-role client. This requires provider-level documentation or an authorized runtime check.

## Prior documents

- “Grill Customers App — walkthrough”: `_bmad-output/walkthrough-app-readiness/walkthrough-app-readiness.md`. This is a follow-up assessment; its contents are not evidence for this report.

To check staleness later, rerun `anchors` for this report without `--at`; it will show which cited files changed since commit `9074ffab6896e911a409f5627d57216022d9aaa0`.
