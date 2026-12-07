# Analyzer digest: event signup flow

Commit: `9074ffa`. Question: How does event sign-up flow from the UI through server actions, Lambda, and Supabase?

## Call flow

1. Event detail checks session; for a signed-in user with a customer profile it reads existing signups to set initial state, then binds `signUpAction` to the event ID. Dashboard cards bind the same action. (`app/(public)/events/[id]/page.tsx:59-72,111-116 (EventDetailPage) @ 9074ffa`; `app/(protected)/page.tsx:46-51 (EventCard) @ 9074ffa`; `lib/queries/events.ts:19-44 (getCustomerSignedUpEvents) @ 9074ffa`)
2. Signed-out users get a login link returning to the event. Signed-in click sets optimistic state and calls action; unsuccessful result rolls back and displays error. (`components/events/SignUpButton.tsx:39-52,74-109 (SignUpButton, handleSignUp) @ 9074ffa`)
3. Server action rejects blank/non-string event ID, requires session user, and looks up that user's customer by `auth_id`; missing session/profile returns failure. Customer query errors throw. (`lib/actions/signUpAction.ts:17-32 (signUpAction) @ 9074ffa`; `lib/queries/customers.ts:12-25 (getCustomerByAuthId) @ 9074ffa`)
4. Action POSTs `{ customerId, eventId }` to `${SIGNUPS_API_BASE_URL}/signups`, defaulting base URL to `http://localhost:4200`; success revalidates `/` and event page. Serverless maps POST `/signups` to handler. (`lib/actions/signUpAction.ts:34-48,59-69 (signUpAction) @ 9074ffa`; `services/signups/serverless.yml:32-46 (signUp route) @ 9074ffa`)
5. Handler parses body and inserts `customer_id` and `event_id` into `customer_events`; table has foreign keys and composite primary key. (`services/signups/handler.ts:36-55,96-103 (parseSignUpPayload, signUp) @ 9074ffa`; `supabase/migrations/20260505_sprint1_init.sql:54-60 (customer_events) @ 9074ffa`)

## Rejections and errors

- Malformed JSON or missing/non-string/blank IDs produce 400; non-POST method produces 405; missing method returns 200 “Warm.” (`services/signups/handler.ts:36-54,68-94 (parseSignUpPayload, signUp) @ 9074ffa`)
- Duplicate-key or duplicate-message insert errors produce 409; other insert errors and caught exceptions produce 500. (`services/signups/handler.ts:57-63,105-145 (isDuplicateSignUpError, signUp) @ 9074ffa`)
- The action maps 409 and other unsuccessful responses to failure results, and catches fetch errors as a network-error result. (`lib/actions/signUpAction.ts:50-74 (signUpAction) @ 9074ffa`)

## Authorization boundary

- **Load-bearing:** Migration's authenticated insert policy requires JWT `auth_id` to match customer profile. The action sends only `Content-Type` and the two IDs. The inspected handler path contains no caller-identity or ownership validation; its client uses the service-role key, with anon-key fallback. RLS does not authorize service-role requests. (`supabase/migrations/20260505_sprint1_init.sql:89-103 (customer_events_insert_own) @ 9074ffa`; `lib/actions/signUpAction.ts:38-48 (signUpAction) @ 9074ffa`; `services/signups/handler.ts:22-34,96-103 (getSupabaseEnv, signUp) @ 9074ffa`)
- Targeted searches for `Authorization`, JWT, or ownership checks found none in the button/action/handler request path. (`lib/actions/signUpAction.ts:22-32 (signUpAction) @ 9074ffa`; `services/signups/handler.ts:36-54,96-103 (parseSignUpPayload, signUp) @ 9074ffa`)
