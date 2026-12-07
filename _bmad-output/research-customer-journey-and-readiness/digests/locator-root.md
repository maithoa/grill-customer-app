# Locator digest: top-level files

Commit: `9074ffa`. Search scope: top-level files only, at the pinned commit.

## 1. Public event discovery and detail

- No top-level implementation found for fetching/rendering event listings or details.
- `middleware.ts:6 (isPublicPath) @ 9074ffa` treats paths starting `/events` as public; `middleware.ts:14 (middleware) @ 9074ffa` lets them through. This is access handling, not the event flow.

## 2. Login, sessions, protected pages

- No top-level login/session implementation found.
- `middleware.ts:4 (SESSION_COOKIE_NAME) @ 9074ffa` names the cookie; `middleware.ts:10 (middleware)` checks it; lines 18–23 redirect cookie-present `/login` requests to `/`; lines 26–29 redirect unauthenticated `/` requests to `/login` with redirect parameter.
- `package.json:17 (dependencies) @ 9074ffa` lists `iron-session`; `.env.local.example:6 (auth service URL) @ 9074ffa` names the auth-service URL variable.

## 3. Event signup

- No top-level UI, server action, Lambda handler, or Supabase signup flow found.
- `package.json:11 (scripts) @ 9074ffa` provides local Lambda, combined dev, and Lambda deploy commands; `package.json:16 (dependencies) @ 9074ffa` lists Supabase client.

## 4. Tests, CI, deployment

- `package.json:5 (scripts) @ 9074ffa` defines build/lint, local development, and Lambda deployment scripts; no test script appears there.
- `amplify.yml:3 (frontend phases) @ 9074ffa` installs with `npm ci`, runs `npm run build`, and publishes `.next`; it shows no test or lint step.
- No top-level test implementation found.
