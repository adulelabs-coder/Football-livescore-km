# Kickoff

A responsive football scores interface that can also be packaged as an Android APK with Capacitor. The current fixtures and scores are demo data; the Premier League table shows the 2023/24 final standings. No live scores, current-season standings, or news API is connected.

The app includes league match filters, 2023/24 final points tables for the Premier League, La Liga, Serie A, and Bundesliga, 2023/24 Champions League group standings, original football explainers, and session-only favorite matches. Use the bottom navigation to switch between Matches, Leagues, Favorites, and Guides.

The Android app uses the configured AdMob banner unit. AdMob does not render ads on the GitHub Pages website; web ads require a separate Google AdSense setup. The Android AdMob app ID and banner unit are configured in the native project. Development builds request test ads; production builds request the configured banner. Configure a published UMP consent message in AdMob before distributing the app.

## Development

```bash
npm install
npm run dev
```

## Web build

```bash
npm run build
npm run preview
```

## Android

```bash
npm run android:add
npm run android:sync
npm run android:open
```

Building the APK requires Android Studio and an Android SDK. Open the `android` project in Android Studio and use **Build > Build APK(s)**.
