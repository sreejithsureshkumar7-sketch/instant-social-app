# InstaNext Social App

Intermediate Instagram-style social media app project.

## Features
- Login / Signup demo
- Feed with image/video upload
- Stories UI
- Reels UI
- Chat UI
- Profile page
- Like button
- Dark mode
- LocalStorage database demo
- Capacitor Android ready setup

## Run on computer
```bash
npm install
npm run start
```

## Build web app
```bash
npm run build
```

## Android / Play Store APK Setup
1. Install Node.js and Android Studio.
2. Open this folder in VS Code.
3. Run:
```bash
npm install
npm run android:init
npm run android:open
```
4. Android Studio opens the Android project.
5. Click Build > Generate Signed Bundle / APK.
6. Choose Android App Bundle (.aab) for Play Store.
7. Create a keystore and build release.
8. Upload the `.aab` file in Google Play Console.

## Important
This is a demo project. For real users, add Firebase Auth, Firestore, Firebase Storage and proper privacy policy.
