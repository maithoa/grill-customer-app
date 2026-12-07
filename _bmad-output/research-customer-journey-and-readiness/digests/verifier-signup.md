# Verifier digest: signup ownership

Commit: `9074ffa`. Validation: normal.

- `ref=[3]` — **verified**. The Lambda creates a Supabase client from `SUPABASE_SERVICE_ROLE_KEY` and inserts `customer_events` directly. Its handler validates request body shape but does not validate caller or use an authenticated identity. RLS expects an authenticated JWT mapped to `customers.auth_id`, so it does not authorize the Lambda caller. Citations: `services/signups/handler.ts:22-34 (getSupabaseEnv) @ 9074ffa`; `services/signups/handler.ts:65-103 (signUp) @ 9074ffa`; `lib/actions/signUpAction.ts:17-48 (signUpAction) @ 9074ffa`; `supabase/migrations/20260505_sprint1_init.sql:69-103 (customer_events RLS) @ 9074ffa`.
