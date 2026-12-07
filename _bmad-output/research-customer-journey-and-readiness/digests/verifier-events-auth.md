# Verifier digest: event route and session secret

Commit: `9074ffa`. Validation: normal.

- `ref=[1]` — **verified**. The handler reads an ID path parameter and the detail page fetches `/events/${id}`, but Serverless config declares only `GET /events`. Citations: `services/events/handler.ts:54-86 (listEvents) @ 9074ffa`; `services/events/serverless.yml:39-42 (listEvents.events) @ 9074ffa`; `app/(public)/events/[id]/page.tsx:34-40 (getEventDetail) @ 9074ffa`.
- `ref=[2]` — **verified**. Missing or shorter-than-32-character secret selects the development fallback; the selection has no `NODE_ENV` condition. Citation: `lib/session.ts:14-18 (sessionPassword) @ 9074ffa`.
