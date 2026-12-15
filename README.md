# Talent One

Imforce's internal recruitment CRM.

| Folder | What | Run |
| --- | --- | --- |
| `apps/web` | React web app, also the Tauri desktop app (`src-tauri/`) | `npm run dev` (browser), `npm run desktop` (window) |
| `apps/mobile` | React Native phone app (Expo) | `npm start`, then scan the QR code with Expo Go |
| `packages/shared` | Plain TypeScript types and sample data used by both apps | nothing to run |

Each app has its own `package.json`: run `npm ci` inside the app's folder first.
See each folder's README for details.
