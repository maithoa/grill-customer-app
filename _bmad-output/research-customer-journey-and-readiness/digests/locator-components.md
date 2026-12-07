# Locator digest: `components/`

Commit: `9074ffa`. Search scope: `components/` only, at the pinned commit.

## 1. Public event discovery and detail

- `components/events/EventCard.tsx:25 (EventCard) @ 9074ffa` — renders event banner, country, name, tagline, location, and formatted start/end times at lines 29 and 33–39; no event-detail link in the component.
- `components/events/SignUpButton.tsx:19 (SignUpButton) @ 9074ffa` — provides the detail-facing signup control; unauthenticated users get a sign-in link returning to `/events/${eventId}` at lines 15–16 and 39–49.

## 2. Login, sessions, protected pages

- `components/layout/Navbar.tsx:6 (NavbarProps) @ 9074ffa` — accepts an optional `SessionUser`; `Navbar` displays user identity and a `logoutAction` form when present, otherwise a `/login` link at lines 10 and 23–36.
- `components/events/SignUpButton.tsx:15 (buildLoginHref) @ 9074ffa` — builds the event-specific login return URL.

## 3. Event signup

- `components/events/SignUpButton.tsx:19 (SignUpButton) @ 9074ffa` — receives event ID, authentication state, initial signup state, and injected `signUpAction` at lines 8–12. It optimistically updates signup state, calls the action, rolls back and displays an error on failure, or confirms signup on success at lines 25–31, 74–92, and 106–113. This is the UI handoff only.

## 4. Tests, CI, deployment

- No component files found for test, CI, or deployment paths.
- Searches found no component-level Lambda/Supabase signup handling or session/protected-page implementation beyond Navbar display.
