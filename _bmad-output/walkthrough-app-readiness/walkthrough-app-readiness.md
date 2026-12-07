# Grill Customers App — walkthrough

Target: the current repository implementation and its readiness for the product goal in `specs/grill-customers-app.prd.md`.

## Block 1 — Intent [x]

The Grill Customers App gives customers a way to log in through the existing `grill-excercise` service, discover public grill events, sign up, and view a personalized dashboard. Its goal is a production-parity, interview-ready Next.js application hosted on AWS, backed by Supabase and standalone Events and Signups Lambdas.

Source: approved PRD, `specs/grill-customers-app.prd.md`.

## Block 2 — Broad strokes [x]

The current app covers the main customer journey across the Next.js frontend, the existing auth service, the Events Lambda, the Signups Lambda, and Supabase. The implementation and deployment guidance must be read service-by-service; root `npm run dev:all` invokes a Serverless command from the repo root, where no Serverless config exists. The frontend guidance points to `npm run dev:app` instead.

## Block 3 — Public event discovery and details [x]

The public event list is served by the Events Lambda. The detail page expects `GET /events/{id}` and the handler has ID-based logic, but the Serverless config only registers `GET /events`; the detail route is therefore a documented implementation follow-up, not a working deployed route.

## Block 4 — Login and dashboard [x]

The login flow uses the existing auth service and a server-side iron-session cookie; the dashboard is customer-specific. Session cookie options include `httpOnly`, production `secure`, and `sameSite=strict`. However, `lib/session.ts` has a hard-coded development-secret fallback even in production, so production readiness requires fail-closed secret validation and confirmation of the Amplify environment setting.

## Block 5 — Sign-up flow and authorization [x]

The sign-up button shows optimistic feedback and rolls back on server-action failure. The server action checks the session/profile before sending customer and event IDs to the Signups Lambda. That Lambda writes through a service-role Supabase client, which bypasses RLS; it does not currently enforce that the caller owns the customer ID. Authorization remains an unresolved readiness gap; no handler/security redesign was undertaken in this walkthrough.

## Block 6 — Deployment and operational readiness [x]

CI runs lint and build, and a separate GitHub Actions workflow deploys both Lambdas using AWS OIDC. Amplify setup and smoke checks are documented as manual steps. The latest recorded build passed, but lint failed on four errors in the BMad-managed `tea-enforce.cjs`; no test script exists. The deploy runbook uses `eu-north-1`, while `docs/deploy/aws-params.md` says `ap-southeast-2`, conflicting with the Serverless defaults. These items are recorded as an unresolved deployment-readiness follow-up in the PRD.

## Slices [x]

Accepted slices: public event discovery/details, login/dashboard, and the signup write path. The event-detail route and signup ownership checks are not complete; the session-secret fallback is also unresolved.

## Periphery [x]

Login depends on the external `grill-excercise` service via `AUTH_SERVICE_URL`. Lambda deployment depends on AWS OIDC/IAM permissions and SSM parameters. CORS allowlists require updates and redeployment if Amplify domains change. Events concurrency and the Signups-only warm-up schedule are configured with documented post-deploy checks. No live AWS/Amplify environment was verified. The app is not yet production-ready while the route, signup authorization, session-secret, CI lint, and deployment documentation gaps remain open.
