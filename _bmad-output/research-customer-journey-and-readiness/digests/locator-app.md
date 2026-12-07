# Locator digest: `app/`

Commit: `9074ffa`. Search scope: `app/` only, at the pinned commit.

## 1. Public event discovery and detail

- `app/(public)/events/page.tsx:78 (EventsPage) @ 9074ffa` — reads session, resolves a signed-in customer's preferred country, fetches upcoming events, links cards to `/events/[id]`; `getPreferredCountry` at line 22 and `getUpcomingEvents` at line 50.
- `app/(public)/events/[id]/page.tsx:59 (EventDetailPage) @ 9074ffa` — loads detail and session, checks signup status for signed-in customers, renders event; `getEventDetail` at line 34 handles detail fetch and not-found cases.
- `app/page.tsx:1 (default re-export) @ 9074ffa` — maps `/` to the protected dashboard.

## 2. Login, sessions, protected pages

- `app/login/page.tsx:20 (LoginPage) @ 9074ffa` — reads session, redirects authenticated users, sanitizes requested redirect, renders a form bound to `loginAction` at line 41.
- `app/(protected)/layout.tsx:4 (ProtectedLayout) @ 9074ffa` — checks `getSession()` and redirects unauthenticated visitors to `/login?redirect=/`.
- `app/(protected)/page.tsx:57 (ProtectedDashboardPage) @ 9074ffa` — checks session, loads customer profile, signed-up events and upcoming events; includes logout forms at lines 75 and 103.
- `app/layout.tsx:22 (RootLayout) @ 9074ffa` — reads session and passes user to the shared Navbar at line 32.

## 3. Event signup

- `app/(public)/events/[id]/page.tsx:115 (EventDetailPage) @ 9074ffa` — binds `signUpAction` to event ID for authenticated users; unauthenticated users get no action binding.
- `app/(protected)/page.tsx:22 (EventCard) @ 9074ffa` — binds `signUpAction` to event ID for dashboard event cards, with call at line 50.
- Action implementation and Lambda/Supabase processing are outside this area.

## 4. Tests, CI, deployment

- No app-area files found for tests, CI workflows, or deployment/publishing code.
- Searches for test/spec/CI/deployment and Lambda/Serverless implementation terms found no relevant app-area hits.
