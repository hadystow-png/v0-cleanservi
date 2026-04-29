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
  - `_layout.tsx` — Root stack layout, enables RTL
  - `index.tsx` — Redirects `/` to `/home`
  - `(tabs)/` — Bottom tab group (home, bookings, offers, messages, profile)
  - `booking.tsx`, `services.tsx`, `tracking.tsx`, `rating.tsx` — Detail screens
- `components/` — Reusable UI components (Button, Card, ServiceCard, CleanerCard, ScreenHeader, StarRating)
- `constants/` — `Colors.ts`, `mockData.ts`
- `context/` — `BookingContext.tsx`
- `assets/` — App icons, splash, placeholder image (placeholders generated for the import)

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
