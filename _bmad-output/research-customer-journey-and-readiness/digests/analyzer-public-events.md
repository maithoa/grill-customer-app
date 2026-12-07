# Analyzer digest: public event flow

Commit: `9074ffa`. Question: How does public event discovery and the event-detail flow work?

- **Load-bearing — discovery:** `EventsPage` reads the optional session, looks up the customer's country by `auth_id`, and requests `/events` with that country when available; failed country lookup falls back to no country filter, and non-OK API response produces an empty list. (`app/(public)/events/page.tsx:22-48,50-81 (getPreferredCountry, getUpcomingEvents, EventsPage) @ 9074ffa`)
- The page renders each result as an `EventCard` linked to `/events/{id}`. (`app/(public)/events/page.tsx:99-109 (EventsPage) @ 9074ffa`)
- The Lambda accepts only GET (otherwise 405), queries events optionally filtered by country, and orders them by start time; it does not filter past events. (`services/events/handler.ts:43-48,89-101 (listEvents) @ 9074ffa`)
- A separate Supabase helper filters to future events, but the discovery page does not call it. (`lib/queries/events.ts:47-61 (getHotUpcomingEvents) @ 9074ffa`)
- **Load-bearing — detail:** `EventDetailPage` fetches event and session concurrently. A 404 or payload without an ID calls `notFound()`; other non-OK responses throw. (`app/(public)/events/[id]/page.tsx:34-62 (getEventDetail, EventDetailPage) @ 9074ffa`)
- For signed-in users, it resolves the customer and checks signup records; the detail view renders the event and signup control. (`app/(public)/events/[id]/page.tsx:65-117 (EventDetailPage) @ 9074ffa`)
- Unsigned users get an event-specific login return link; signed-in signup feedback is optimistic and rolls back on unsuccessful action. (`components/events/SignUpButton.tsx:15-17,39-53,74-92 (buildLoginHref, SignUpButton) @ 9074ffa`)
- **Route caveat:** the Lambda handler supports an `id` path parameter, but the events Serverless config declares only GET `/events`; no `/events/{id}` route appears there. (`services/events/handler.ts:54-86 (listEvents) @ 9074ffa`; `services/events/serverless.yml:32-43 (events route) @ 9074ffa`)
