<!-- bmad:context -->
<!-- Verified 2026-12-07 against 6043af2e482530554a5124859efa1e929e6ffe17. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## grill-customers-app

Customer-facing Next.js 15 app for discovering grill events and standalone AWS Lambda services, backed by Supabase. Product scope is in `specs/grill-customers-app.prd.md`; deployment procedures are in `docs/deploy/runbook.md`.

## Policy

- Never commit credentials or hard-code production secrets in source or config; resolve deployed secrets from AWS SSM and use `.env.local` only for local development.
- Keep auth credentials owned by `grill-excercise`; use `AUTH_SERVICE_URL` at runtime rather than a hard-coded endpoint.
- Keep CORS restricted to the configured Amplify origins and session data server-side.
- Never hand-edit generated output (`.next/`, `node_modules/`, `.serverless/`); run the relevant build or deployment command.
- Do not treat `customer_events` RLS as authorization for requests made by the signups Lambda: its service-role client bypasses RLS, and the handler currently does not validate caller ownership. Track that as an unresolved security fix.

### Required agent workflow — mandatory for every repository task

Follow these steps in order; do not skip them or treat them as optional:
1. **Issue gate — before starting work:** identify the registered GitHub issue and its acceptance criteria. Treat `specs/issues/` and `specs/sprint-tracker.md` as supporting specifications, not the registration gate. If no GitHub issue exists, stop and ask the user to register one or authorize creating it. For a concrete defect found during review, register the GitHub issue and supporting local spec before delegating implementation.
2. **Branch — before editing:** create a dedicated `task/<short-task-name>` branch for the issue; do not implement on a shared base branch.
3. **Implement and test:** for behavior changes, provide both unit and E2E tests covering happy, unhappy, boundary, and relevant security cases at the appropriate layers. Include SQL-injection-style untrusted input where data/query boundaries are in scope; explicitly justify any non-applicable category.
4. **Test infrastructure:** if a suitable test harness is missing, update the registered issue's acceptance criteria to include minimal test setup before adding tooling, and wire the unit/E2E commands into CI.
5. **Verify and report:** run the applicable checks and report unit/E2E cases by category, test names, commands and results, plus justified N/A categories or blockers in the PR.
6. **Commit and open PR:** after applicable verification passes, create a detailed, human-readable commit referencing the issue and open a PR targeting `dev`, linked to the issue. Include a change summary and test report.
7. **Do not merge:** never merge the PR without explicit user approval.

## Where things are

- Frontend routes: `app/`; reusable UI: `components/`; shared clients, queries, sessions, and server actions: `lib/`. See each directory's `AGENTS.md` for its scoped rules.
- Lambda services: `services/events/` and `services/signups/`; see `services/AGENTS.md`.
- Database migrations and seed: `supabase/migrations/` and `supabase/seed.sql`; see `supabase/AGENTS.md`.
- Issue specifications and sprint context: `specs/issues/` and `specs/sprint-tracker.md`; register work in GitHub Issues first.

## Running and verifying

- Use Node.js 20 and npm; install with `npm ci`.
- Before completion, run `npm run lint` and `npm run build`; CI runs both.
- Configure AWS region explicitly for deployment; repository Serverless configs currently default to `eu-north-1`.

<!-- /bmad:context -->
