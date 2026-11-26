# Kadai

Meet new people over chai at tea shops and cafés in Chennai.

## Stack

- Expo (React Native) with Expo Router, for one codebase on Android and iPhone
- Google Maps through react-native-maps and expo-location
- Supabase for phone sign-in, the database, chat, and notifications (not wired up yet)

## Run it

```bash
npm install
npm test            # distance and filter logic, no device needed
npx expo start      # then open in Expo Go, or an emulator
```

## Status

| Area | State |
| --- | --- |
| Distance, radius, time-window, and sort logic (`lib/geo.js`) | Written, 12 tests passing |
| Discover screen: list, map, dropdown, time filter (`app/index.js`) | Written, not yet run on a device |
| Map and plan cards (`components/`) | Written, not yet run on a device |
| Location permission (`expo-location`) | Stubbed: uses the T. Nagar area centre |
| Create plan, plan detail, chat, My plans, profile | Not started. Links from Discover point to routes that don't exist yet |
| Sign-in (phone OTP) | Not started |
| Supabase backend, schema, PostGIS distance query | Not started |
| Safety: block, report, moderation queue | Not started |

## Known gaps before first run

- Package versions in `package.json` are not verified against Expo's compatibility list. Run `npx expo install --fix` once to align them.
- The Expo Router routes `/plans/new` and `/plans/[id]` are referenced but not created yet.
- Mock data only. Real plans will come from Supabase.
