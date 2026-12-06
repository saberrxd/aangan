# Aangan app (Expo)

The parent app, built milestone by milestone from the [prototype](../prototype/). Expo SDK 58, Expo Router, TypeScript. Sample data only for now.

## Run it on your phone

```sh
npm install
npx expo start --lan
```

Install **Expo Go** (SDK 58) on the Android phone, connect it to the same Wi-Fi, and scan the QR code or enter `exp://<laptop-ip>:8081`.

## Check it

```sh
npm test            # DIGIPIN and search logic (Node 22.18+ runs the .ts files directly)
npx tsc --noEmit    # types
npx expo lint       # lint
```

## Where things are

| Path | What |
|---|---|
| `src/app/` | Screens (Expo Router: every file is a route; `(tabs)/` is the tab bar) |
| `src/components/` | Shared UI: text, buttons, chips, cards, the address search |
| `src/lib/` | Theme, saved state, text helper, DIGIPIN, places search |
| `src/data/` | Sample nannies and the home sections (mirrors the planned `home_sections` table) |
| `src/locales/` | English and Hindi text, generated from the prototype |
| `tests/` | Unit tests |

Milestones and the reasons behind each choice are in [`docs/decisions.md`](../docs/decisions.md). Scaffolded with `create-expo-app` (MIT, Expo); `AGENTS.md` comes from that template.
