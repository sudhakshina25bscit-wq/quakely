# QUAKELY

QUAKELY is a responsive earthquake safety and disaster preparedness application built with Express, browser JavaScript, Firebase Authentication/Cloud Firestore (optional), the USGS earthquake feed, and Leaflet/OpenStreetMap.

## Run locally

1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Run `npm start`.
4. Open [http://localhost:3000](http://localhost:3000).

Without Firebase settings, registration and sign-in use a local account stored in this browser. Local mode is for evaluation and personal use; it does not sync to another device. Do not reuse a sensitive password in local mode.

## Android app

The Android app packages the existing `public/` UI with Capacitor. Install Node.js 24 or newer, JDK 21, and the Android SDK, then run:

```sh
npm install
npm run android:build
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. Android builds include Firebase web configuration from `.env` when present; without it, the app keeps the existing local-account mode. Earthquake feeds in the APK use the same USGS feed directly, while the website continues to use the Express API proxy.

## Firebase setup

1. Create a Firebase project and register a web app.
2. Enable Email/Password in **Authentication → Sign-in method**.
3. Create a **Cloud Firestore** database.
4. Copy `.env.example` to `.env` and fill in the Firebase web app values.
5. Apply [firestore.rules](./firestore.rules) in the Firebase console or deploy it with the Firebase CLI.
6. Restart the server. Authenticated users' app data syncs to their own `userData/{uid}` Firestore document.

Firebase web API configuration is intended to be public; protect data with Firestore Security Rules. The included rules allow each signed-in user to access only their own record. Admin dashboard visibility requires a trusted Firebase Authentication custom claim (`admin: true`). Assign claims only from a trusted environment using the Firebase Admin SDK; the app does not expose a client-side admin promotion path.

## Features

- Responsive workspace dashboard, English/Tamil navigation, profile and local/cloud data persistence.
- Live USGS GeoJSON earthquake feeds (hour/day/week/month), event list and interactive Leaflet map.
- Before/during/after guidance, offline-cached core application and safety guide, emergency SOS sharing, contacts, household plan, kit checklist, and user-saved gathering points.
- Learning center, magnitude guide, interactive safety quiz, notifications, and custom-claim gated admin overview.

SOS sharing opens the user's messaging/share UI for confirmation; it never sends messages silently. The app does not claim that suggested or user-saved places are officially verified shelters. Emergency numbers and safety guidance can vary by location; follow local emergency-management instructions.

## External services

- Live seismic events: [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php)
- Map library: [Leaflet](https://leafletjs.com/)
- Map tiles: [OpenStreetMap](https://www.openstreetmap.org/copyright)
- Firebase SDK and services (optional)
