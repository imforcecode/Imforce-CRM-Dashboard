# Shared (`@shared/*`)

Plain TypeScript that every Talent One app imports: the web app and Tauri desktop
shell (`apps/web`) and the React Native mobile app (`apps/mobile`).

| File | What |
| --- | --- |
| `src/roles.ts` | Role ids and labels, which tabs each role may open, demo users |
| `src/mock.ts` | Sample records for every screen. Nothing here is real |

Rules for this folder:

- No dependencies and no DOM, React Native or Node code, so both bundlers can use it as-is.
- No secrets, keys or real personal data. When the backend arrives, shared types
  for Supabase rows can live here too; credentials never do.

Each app maps `@shared/*` to `packages/shared/src/*` (Vite alias + tsconfig in
`apps/web`, Metro + tsconfig in `apps/mobile`), so there is no install step.
