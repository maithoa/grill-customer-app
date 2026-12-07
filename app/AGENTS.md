<!-- bmad:context -->
<!-- Verified 2026-12-07 against 3587a12ef83ab59c78067cc17539e1d7d8fcef19. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## Frontend routes

Use Next.js App Router in `app/`.

- Protect `/` and keep `/events/**` public; preserve `/events/[id]` as the login redirect target.
- Use React Server Components, server actions, and `lib/session.ts`; do not add Zustand or Context for auth state.
- Use `@/*` imports and the existing strict TypeScript configuration; do not weaken `tsconfig.json`.
- Store the iron-session cookie with `httpOnly`, `secure` in production, and `sameSite=strict`.
- Run `npm run dev:app` for the Next.js app.

<!-- /bmad:context -->
