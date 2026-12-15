# Talent One (web + desktop)

Talent One is Imforce's internal recruitment CRM. This folder holds the React app,
which runs in the browser and inside the Tauri desktop shell (`src-tauri/`).

**Status: UI shell only.** Everything on screen is sample data from
`src/data/mock.ts`. There is no backend, sign-in or network call yet.

## Run it

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint
npm run build      # type check (strict) + production build
npx tauri dev      # desktop app (needs Rust)
```

## Where things are

| Path | What |
| --- | --- |
| `src/data/roles.ts` | Top tabs, each role's side panel, and which tabs each role may open |
| `src/data/mock.ts` | Sample records for every screen |
| `src/components/layout/` | Top bar (role tabs) and side panel (Account at the bottom) |
| `src/components/RecordTable.tsx` | Table card with Add, View, Edit and Delete ("Are you sure?" + Undo) |
| `src/components/Leaderboard.tsx` | Names only. Read-only for Recruitment and Sales, full CRUD for Manager and Super-manager |
| `src/components/AccessCheckDialog.tsx` | Shown when a greyed-out tab is clicked. Requests a per-person, time-limited grant from IT Admin (no shared password) |
| `src/components/AskTalente.tsx` | The "Ask Talente" chatbot button, on every screen |
| `src/pages/` | Screens. Anything not designed yet shows a "designed next" card |

## Security notes

- Role locks in this UI are cosmetic. The real rules belong in Supabase RLS,
  including expiry of `access_grants`.
- No secrets in the repo or the bundle. Supabase URL and anon key will come from
  `VITE_*` env vars that are not committed.
- Fonts are bundled (`@fontsource`), so the Tauri CSP can stay `'self'` only.
- The "Preview as another role" switch on the Account page and the
  "Demo: approve now" button in the access dialog are for demos and must be
  removed when sign-in is connected.
