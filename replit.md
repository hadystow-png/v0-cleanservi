# Cleaning Services App (نفذ ده)

An Arabic-language (RTL) cleaning services mobile app built with Expo + Expo Router. Runs on iOS, Android, and the web.

## Stack
- **Framework:** Expo SDK 55 + Expo Router (file-based routing)
- **UI:** React Native + React Native Web 0.21
- **React:** 19.2.0 (with matching `react-dom@19.2.0` for web)
- **Tabs navigation:** `@react-navigation/bottom-tabs` (pulled in via expo-router)
- **Language:** TypeScript
- **Package manager:** pnpm

## Project Layout
- `app/` — Expo Router screens
  - `_layout.tsx` — Root stack wrapped in `AppProvider` (RN `StatusBar` reflects current theme)
  - `index.tsx` — Redirects `/` to `/home`
  - `(tabs)/` — Bottom tab group (home, bookings, offers, messages, profile) — themed `NavigationContainer` keyed on theme
  - `booking.tsx`, `services.tsx`, `tracking.tsx`, `rating.tsx`, `addresses.tsx`, `edit-address.tsx` — Detail screens (all map-driven where relevant)
- `components/` — Reusable UI (Button, Card, ServiceCard, CleanerCard, ScreenHeader, StarRating, **AppMap**)
  - `AppMap.tsx` — Universal Leaflet map (CDN-loaded on web, native fallback). Supports markers, draggable center pin with `onLocationChange`, route polyline, light/dark CartoDB tiles
- `constants/` — `Colors.ts` (light/dark palettes, default = light), `translations.ts` (full ar/en dictionary), `mockData.ts`
- `context/`
  - `AppContext.tsx` — Unified provider (theme + i18n + addresses + location + booking state) persisted via `@react-native-async-storage/async-storage`. Uses `navigator.geolocation` on web with Nominatim reverse geocoding (no API key)
  - `BookingContext.tsx` — Backwards-compat re-export shim
- `assets/` — App icons, splash, placeholder image

## Theming, RTL & i18n
- Light/dark mode is toggled per-component via `useApp().colors`; both themes persist to AsyncStorage. The map tiles swap between CartoDB Positron (light) and Dark Matter (dark) automatically.
- RTL is handled per-component (`flexDir`, `textAlign`, `isRTL` from context) instead of `I18nManager.forceRTL` so the language switch is instant — no native reload required.
- All user-facing strings live in `constants/translations.ts` under `ar` and `en`. Use `t(key)` from `useApp()`.

## Maps & Location
- Real interactive maps via Leaflet 1.9.4 (CDN-injected once). No API key required.
- Geolocation: browser API on web, with graceful fallback to Riyadh (24.7136, 46.6753) when permission is denied or unavailable.
- Reverse geocoding: free Nominatim endpoint, language-aware (`accept-language=ar|en`).
- The address picker (`app/edit-address.tsx`) drags the map center as the pin, then resolves the address on `moveend`.

## Running in Replit
- Workflow `Start application` runs `npx expo start --web --port 5000 --host lan` on port 5000 (webview output).
- The Replit preview proxy serves the app via the public dev domain; Expo's metro dev server accepts proxied requests.

## Deployment
- Configured as a **static** deployment.
- Build: `npx expo export --platform web` → outputs to `dist/`.
- Public dir: `dist`.

## Notes from Import
- The repo originally contained leftover Next.js / v0 scaffolding (`next.config.mjs`, `postcss.config.mjs`, `styles/globals.css`, `components.json`). These were unused by the Expo app and were removed because Metro tried to evaluate the PostCSS config at bundle time and failed on the missing `@tailwindcss/postcss` dependency.
- `react-dom@19.2.0` was added to satisfy React Native Web's React-version-match requirement.
- Asset images (`assets/icon.png`, `assets/splash.png`, `assets/adaptive-icon.png`, `assets/favicon.png`, `assets/placeholder.png`) were generated as solid-color placeholders since the originals were not in the repo. Replace them with real artwork before publishing to the App Store.
