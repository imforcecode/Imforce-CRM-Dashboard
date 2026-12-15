# Talent One (mobile)

React Native app built with Expo (SDK 58). It shows each role's Home on a phone,
using the same sample data and roles as the web app (`packages/shared`).

**Status: UI shell only.** Sample data, no sign-in, no network calls.

## Try it on your phone

```bash
npm ci
npm start          # prints a QR code
```

1. Install **Expo Go** from the App Store or Play Store.
2. Phone and computer on the same Wi-Fi. If they can't see each other
   (office Wi-Fi often blocks this), run `npx expo start --tunnel` instead.
3. Scan the QR code (Camera app on iPhone, Expo Go on Android).
4. Edit any file in `src/` or `packages/shared/src/` and the phone reloads.

Emulators: `npm run android` (Android Studio) or `npm run ios` (Xcode, macOS only).

## Checks

```bash
npm run typecheck
npx expo export --platform android   # full bundle, catches import errors
```

## Where things are

| Path | What |
| --- | --- |
| `src/App.tsx` | Header, role tabs (demo role switcher) and the scrolling Home |
| `src/HomeScreens.tsx` | Each role's Home, cut down for a phone |
| `src/components.tsx` | Card, stat tiles, record list, badge |
| `src/theme.ts` | Colours copied from the web app |
| `metro.config.js` | Lets Metro read `../../packages/shared` |

## Security notes

- Same rules as the web app: role locks here are cosmetic, the real rules will
  be Supabase RLS. The role tabs are a demo switcher and must go before launch.
- No secrets in the repo or the bundle. When the backend lands, the Supabase URL
  and anon key come from `EXPO_PUBLIC_*` env vars in an uncommitted `.env.local`.
- App id is `za.co.imforce.talentone`, the same as the desktop app.
