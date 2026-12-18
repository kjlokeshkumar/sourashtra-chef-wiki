# Sourashtra Chef — Architecture & Tech Wiki

> **🌐 [Open the Interactive HTML5 Architecture Wiki →](https://kjlokeshkumar.github.io/sourashtra-chef-wiki/)**

**Sourashtra Chef** is a mobile-first kitchen companion for iOS and Android that scans your fridge and pantry with AI, curates 7-day authentic Sourashtra & Madurai meal plans, and builds a live **To Buy** shopping list.

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Mobile App** | **Expo (React Native)**, **React**, **TypeScript** | Cross-platform iOS & Android application |
| **Navigation & UI** | **Expo Router**, **Reanimated**, **AsyncStorage**, **Google Fonts** | Tab navigation, custom themes (`Classic 3D` & `Madurai Comedy`), offline cache, animations |
| **Device Capabilities** | Camera/photo picker, Apple & Google Sign-In, local notifications, on-device audio metering, OTA updates | Kitchen scanning, authentication, expiry reminders, cooker whistle counter |
| **Backend & Web** | **Next.js (App Router)**, **React**, **TypeScript** | Serverless REST APIs, landing page, legal & admin portals |
| **Database** | **Serverless PostgreSQL** | Users, inventory, dish preferences, and indexed event telemetry |
| **AI / Vision** | **Google Gemini Vision** | Fridge & pantry photo recognition and ingredient matching |
| **Auth & Security** | **OAuth (Google / Apple)** + **HMAC-SHA256 signed sessions** | Individual sign-in, session revocation, role-based admin access |
| **Testing** | **Node Test Runner** + **TypeScript strict checks** | Automated unit/integration tests and compile-time safety |

---

## Infra & Release Stack

| Component | Service / Platform | Role |
| :--- | :--- | :--- |
| **Source Control** | **Private Git Repository** | Monorepo for backend APIs and mobile app |
| **Web & API Hosting** | **Serverless Cloud Hosting + Daily Cron** | Auto-deploys backend APIs and scheduled stale-data cleanup |
| **Managed Database** | **Managed Serverless Postgres** | Cloud database hosting |
| **Mobile Cloud Builds** | **Expo EAS Build** | Cloud Linux/macOS runners producing signed Android `.aab` & iOS `.ipa` |
| **Mobile OTA Updates** | **Expo EAS Update** | Instant JS & asset updates pushed directly to installed apps |
| **App Distribution** | **Google Play Console** & **Apple App Store Connect** | Store releases, TestFlight, and app signing |

---

## Links
- **Website**: [fridge-inventory-one.vercel.app](https://fridge-inventory-one.vercel.app)
- **iOS App Store**: [Sourashtra Chef on App Store](https://apps.apple.com/app/sourashtra-chef/id6845915218)
- **Google Play Store**: [Sourashtra Chef on Google Play](https://play.google.com/store/apps/details?id=com.fridge.ai)
