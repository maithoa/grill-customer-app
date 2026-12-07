<!-- bmad:context -->
<!-- Verified 2026-12-07 against 3587a12ef83ab59c78067cc17539e1d7d8fcef19. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## Backend

Maintain each Lambda independently under `services/events/` and `services/signups/`.

- Use Node.js 20.x and the Serverless Framework; run commands from the relevant service directory.
- Run `npx serverless offline --stage local` in `services/events/` on port 3001 or `services/signups/` on port 4200.
- Keep events Lambda provisioned concurrency at 10 and reserved concurrency at 200.
- Keep signups Lambda in the shared concurrency pool: do not add reserved concurrency, and keep its signups-only 5-minute warm-up schedule.
- Keep CORS limited to the configured Amplify dev and master origins.
- Use SSM for deployed-stage Supabase secrets; allow environment overrides only for local development, and never hard-code service-role keys.

<!-- /bmad:context -->
