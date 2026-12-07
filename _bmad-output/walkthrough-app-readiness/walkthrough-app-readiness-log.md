# Review log: app-readiness

Target: current grill-customers-app repository and implementation

<!--
Append-only record of outcomes/decisions.
Main purpose: persisted context for resuming or analyzing
the review process. You're writing this log for consumption
by another LLM session.

Record decisions, edits, and test results. Link to large results
rather than copying them here. This is NOT a transcript or internal
deliberation. The review narrative owns review blocks and their statuses.
-->

## 1 — Intent — accepted

Session: 74247bb7-e6c3-4baa-8cb6-a4fa2764cf62 · Timestamp: 2026-12-07T11:20:46+02:00

- Action: Presented the app purpose and product goal from the approved PRD.
- Result: User accepted the intent block; walkthrough continues to broad strokes.
- Evidence: `specs/grill-customers-app.prd.md` sections 1–4.
- Open: None.

## 2 — Broad strokes — accepted

Session: 74247bb7-e6c3-4baa-8cb6-a4fa2764cf62 · Timestamp: 2026-12-07T11:30:47+02:00 · Revision: 3587a12ef83ab59c78067cc17539e1d7d8fcef19

- Action: Presented the application's main customer journey and service boundaries.
- Result: User accepted. The incorrect root `dev:all` invocation was replaced in frontend guidance with `npm run dev:app`.
- Evidence: `package.json`; `app/AGENTS.md`.
- Open: Root-level `dev:all` still invokes a service-specific Serverless command without a root config.

## 3 — Public event discovery and details — accepted

Session: 74247bb7-e6c3-4baa-8cb6-a4fa2764cf62 · Timestamp: 2026-12-07T11:30:47+02:00 · Revision: 3587a12ef83ab59c78067cc17539e1d7d8fcef19

- Action: Presented public event listing and detail behavior.
- Result: User accepted and requested that the missing detail route be documented.
- Evidence: `services/events/serverless.yml` registers only `GET /events`; `services/events/handler.ts` contains ID-based logic; follow-up recorded in `specs/grill-customers-app.prd.md`.
- Open: Detail route is not registered or verified end to end.

## 4 — Login and dashboard — accepted

Session: 74247bb7-e6c3-4baa-8cb6-a4fa2764cf62 · Timestamp: 2026-12-07T11:30:47+02:00 · Revision: 3587a12ef83ab59c78067cc17539e1d7d8fcef19

- Action: Presented the login/session/dashboard slice.
- Result: User accepted and requested that the session-secret fallback be documented.
- Evidence: `lib/session.ts`; follow-up recorded in `specs/grill-customers-app.prd.md`.
- Open: Production secret validation and Amplify configuration remain unverified.

## 5 — Sign-up flow and authorization — accepted

Session: 74247bb7-e6c3-4baa-8cb6-a4fa2764cf62 · Timestamp: 2026-12-07T11:30:47+02:00 · Revision: 3587a12ef83ab59c78067cc17539e1d7d8fcef19

- Action: Presented optimistic UI, server action, Lambda write path, and the RLS/service-role boundary.
- Result: User accepted; no additional move requested.
- Evidence: `components/events/SignUpButton.tsx`; `lib/actions/signUpAction.ts`; `services/signups/handler.ts`; `supabase/migrations/20260505_sprint1_init.sql`; authorization follow-up in `specs/grill-customers-app.prd.md`.
- Open: Signups Lambda does not validate caller ownership before using the service-role client.

## 6 — Deployment and operational readiness — accepted

Session: 74247bb7-e6c3-4baa-8cb6-a4fa2764cf62 · Timestamp: 2026-12-07T11:30:47+02:00 · Revision: 3587a12ef83ab59c78067cc17539e1d7d8fcef19

- Action: Presented CI/deployment pathways and current operational gaps.
- Result: User accepted and requested documenting the findings as a future issue candidate.
- Evidence: `.github/workflows/ci.yml`; `.github/workflows/deploy-lambdas.yml`; `package.json`; `docs/deploy/runbook.md`; `docs/deploy/aws-params.md`; follow-up added to `specs/grill-customers-app.prd.md`.
- Open: Reconcile AWS region documentation, resolve CI lint failures, define automated coverage, and verify Amplify configuration and production smoke checks.

## Periphery — accepted

Session: 74247bb7-e6c3-4baa-8cb6-a4fa2764cf62 · Timestamp: 2026-12-07T11:30:47+02:00 · Revision: 3587a12ef83ab59c78067cc17539e1d7d8fcef19

- Action: Presented external dependencies and deployment controls beyond the main customer-facing slices.
- Result: User accepted and chose to wrap up.
- Evidence: `lib/actions/signUpAction.ts`; `services/events/serverless.yml`; `services/signups/serverless.yml`; `docs/deploy/runbook.md`; `specs/grill-customers-app.prd.md`.
- Open: No live AWS/Amplify deployment was verified; production readiness remains blocked by documented follow-ups.
