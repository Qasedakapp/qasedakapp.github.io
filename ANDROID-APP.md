# Qasedak Android app

This repository builds a standalone Android APK using Capacitor. The web application files are copied into the APK at build time, so the app has its own Android package, launcher icon, and installed application entry; it does not depend on the browser's PWA installation.

- Android application ID: `com.qasedak.app`
- Display name: `قاصدک`
- Web assets are bundled locally from `index.html`, `app.js`, `style.css`, and `icon.svg`.
- Existing Appwrite backend and user accounts remain unchanged.

Run **Build Qasedak Android APK** from GitHub Actions (or push a change to one of the watched app files). Download the `qasedak-android-apk` artifact from the completed workflow run. The debug APK is suitable for direct installation on Android devices; it is not a Play Store release.
