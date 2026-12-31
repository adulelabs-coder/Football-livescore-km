# Kickoff

A responsive football scores interface that can also be packaged as an Android APK with Capacitor. The current fixtures and scores are demo data; the Premier League table shows the 2023/24 final standings. No live scores, current-season standings, or news API is connected.

The app includes league match filters, a Premier League standings view, and session-only favorite matches. Use the bottom navigation to switch between Matches, Leagues, Favorites, and News.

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
