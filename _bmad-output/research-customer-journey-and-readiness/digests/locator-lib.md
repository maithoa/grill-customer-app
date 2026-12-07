# Locator digest: `lib/`

Commit: `9074ffa`. Search scope: `lib/` only, at the pinned commit.

## 1. Public event discovery and detail

- `lib/queries/events.ts:47 (getHotUpcomingEvents) @ 9074ffa` — queries upcoming events, orders by start time, and applies a result limit; the module defines `EventSummary` at line 3.
- `lib/supabase.ts:22 (supabase) @ 9074ffa` — creates or reuses the Supabase client used by the event query.
- No event-by-ID/detail query was located in `lib/`.

## 2. Login, sessions, protected pages

- `lib/actions/loginAction.ts:25 (loginAction) @ 9074ffa` — posts credentials to the auth service, handles errors, saves returned user in session, redirects.
- `lib/actions/logoutAction.ts:6 (logoutAction) @ 9074ffa` — destroys session and redirects to login.
- `lib/session.ts:20 (sessionOptions) @ 9074ffa` — configures iron-session cookie; `getSession` at line 31 accesses it and `sanitizeRedirectPath` at line 35 handles redirect paths.
- `lib/queries/customers.ts:12 (getCustomerByAuthId) @ 9074ffa` — loads a customer profile by auth ID.
- No protected-page guard was located in `lib/`.

## 3. Event signup

- `lib/actions/signUpAction.ts:17 (signUpAction) @ 9074ffa` — checks session, resolves customer, posts signup data to signups service, handles response outcomes, and revalidates paths.
- `lib/queries/customers.ts:12 (getCustomerByAuthId) @ 9074ffa` — resolves the customer record used by the action.
- `lib/supabase.ts:22 (supabase) @ 9074ffa` — shared Supabase client used by customer lookup.
- No Lambda handler or direct Supabase signup write was located in `lib/`.

## 4. Tests, CI, deployment

- No test, CI, or deployment code paths were located in `lib/`.
