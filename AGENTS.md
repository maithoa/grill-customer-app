<!-- bmad:context -->
<!-- Verified 2026-12-07 against 3587a12ef83ab59c78067cc17539e1d7d8fcef19. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## grill-customers-app

Customer-facing Next.js 15 app for discovering grill events and standalone AWS Lambda services, backed by Supabase. Product scope is in `specs/grill-customers-app.prd.md`; deployment procedures are in `docs/deploy/runbook.md`.

## Policy

- Never commit credentials or hard-code production secrets in source or config; resolve deployed secrets from AWS SSM and use `.env.local` only for local development.
- Keep auth credentials owned by `grill-excercise`; use `AUTH_SERVICE_URL` at runtime rather than a hard-coded endpoint.
- Keep CORS restricted to the configured Amplify origins and session data server-side.
- Never hand-edit generated output (`.next/`, `node_modules/`, `.serverless/`); run the relevant build or deployment command.
- Do not treat `customer_events` RLS as authorization for requests made by the signups Lambda: its service-role client bypasses RLS, and the handler currently does not validate caller ownership. Track that as an unresolved security fix.

## Where things are

- Frontend routes: `app/`; reusable UI: `components/`; shared clients, queries, sessions, and server actions: `lib/`. See each directory's `AGENTS.md` for its scoped rules.
- Lambda services: `services/events/` and `services/signups/`; see `services/AGENTS.md`.
- Database migrations and seed: `supabase/migrations/` and `supabase/seed.sql`; see `supabase/AGENTS.md`.

## Running and verifying

- Use Node.js 20 and npm; install with `npm ci`.
- Before completion, run `npm run lint` and `npm run build`; CI runs both and no test script is currently defined.
- Configure AWS region explicitly for deployment; repository Serverless configs currently default to `eu-north-1`.

<!-- /bmad:context -->
