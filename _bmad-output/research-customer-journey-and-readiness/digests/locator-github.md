# Locator digest: `.github/`

Commit: `9074ffa`. Search scope: `.github/` only, at the pinned commit.

## 1–3. Customer flows

- No relevant `.github/` files found for public event/detail, login/session/protected pages, or signup data flow.

## 4. Tests, CI, deployment

- `.github/workflows/ci.yml:3 (CI workflow triggers) @ 9074ffa` — runs on pushes and pull requests targeting `dev`.
- `.github/workflows/ci.yml:31 (CI jobs) @ 9074ffa` — checks out, sets up Node.js, installs with `npm ci`, then runs `npm run lint` and `npm run build` at lines 31–47. No unit or E2E command appears in this workflow.
- `.github/workflows/deploy-lambdas.yml:3 (Deploy Lambdas triggers) @ 9074ffa` — triggered by `dev` push with path filter or manual dispatch with optional stage.
- `.github/workflows/deploy-lambdas.yml:41 (deployment stage) @ 9074ffa` — selects deployment stage.
- `.github/workflows/deploy-lambdas.yml:54 (AWS deployment) @ 9074ffa` — configures AWS credentials, validates Serverless secret, deploys events and signups from their respective directories at lines 54–78.
- `.github/agents/curpro-tester.agent.md:9 (Web Application Testing) @ 9074ffa` and `:54 (Issue Test Coverage Report)` — local Playwright/browser guidance; not a CI workflow.
