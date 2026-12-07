<!-- bmad:context -->
<!-- Verified 2026-12-07 against 3587a12ef83ab59c78067cc17539e1d7d8fcef19. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## Components

Keep reusable UI under `components/`.

- Prefer server-rendered components; add `'use client'` only for browser interactions.
- Read data through `lib/queries/` and perform writes through `lib/actions/`; do not initialize Supabase directly in components.
- Preserve optimistic signup feedback and rollback on failure in `SignUpButton`.

<!-- /bmad:context -->
