# Talent One (single-file web build)

The Talent One CRM as one self-contained HTML file: Tailwind via CDN, plain
JavaScript, no build step. It is the rebuilt version of the "CRM prototype demo"
and runs from any static host or straight from disk.

**Status: front end only.** Every record on screen is sample data held in memory.
There is no backend, sign-in or network call yet, and changes are lost on reload
(only layout preferences and the theme are kept, in `localStorage`).

## Run it

Open `index.html` in a browser, or serve the folder so the install icons,
manifest and splash screens work too:

```bash
npx serve apps/web-static      # or any static file server
```

## What's in the folder

| File | What |
| --- | --- |
| `index.html` | The whole app: design tokens, markup and script |
| `favicon.svg`, `favicon.ico` | IMFORCE logo favicon |
| `apple-touch-icon.png`, `icon-*.png` | Home screen and install icons (same files as `apps/web/public`) |
| `manifest.webmanifest` | Install metadata (relative paths, so it works under any sub-path) |
| `splash/` | iOS launch screens |

## How the script is organised

Sections, in order: config (`AI_MODELS`, roles, identities, Talente), state,
selectors (the only way views read data, already filtered to the signed-in
identity), renderers (one per view), actions, event delegation, utilities, boot.

- **Identities:** Recruitment, Sales, HR, Manager, CEO and IT Admin. Manager and CEO
  share the Management menu and are told apart by work email.
- **No inline handlers.** Every control uses `data-action` / `data-change` /
  `data-form` with a single delegated listener. Only IDs travel in attributes.
- **AI models** are set in `AI_MODELS` at the top of the script; the AI & backend
  page reads them from there.
- **Demo mode:** the role switcher and Manager/CEO email picker sit in a labelled
  "Demo mode" bar. In production the role comes from sign-in.

## Before going live

- Tailwind's Play CDN is meant for prototypes and logs a console warning. For
  production, compile the CSS once with the Tailwind CLI (the colour tokens are in
  the `tailwind.config` block in `<head>`) and replace the CDN script with the
  generated stylesheet.
- Serve it with security headers from the host (Content-Security-Policy,
  `X-Content-Type-Options`, `Referrer-Policy`).
- Replace the sample data in `data` with calls to the backend. Keep the selectors:
  role filtering in the browser is for display only; the backend (row-level
  security) must enforce it.
