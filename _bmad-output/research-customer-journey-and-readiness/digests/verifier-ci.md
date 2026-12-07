# Verifier digest: CI and deployment

Commit: `9074ffa`. Validation: normal.

- `ref=[4]` — **verified**. CI runs install, lint, and build, but no unit or E2E command. Root npm scripts define no test command. Pinned-tree search found no recognized test files or runner configuration. Citations: `.github/workflows/ci.yml:40-47 (steps) @ 9074ffa`; `package.json:5-13 (scripts) @ 9074ffa`.
- `ref=[5]` — **verified**. Lambda deploy triggers on `dev`/`master` service-path pushes or manual dispatch, determines stage, and deploys both services. The workflow does not establish that deployment succeeded. Citations: `.github/workflows/deploy-lambdas.yml:3-19 (triggers) @ 9074ffa`; `.github/workflows/deploy-lambdas.yml:41-52 (Determine stage) @ 9074ffa`; `.github/workflows/deploy-lambdas.yml:72-78 (deploy steps) @ 9074ffa`.
