# 💎 MetalPricesApp

A React Native app that displays live prices of precious metals — Gold, Silver, Platinum, and Palladium — built as a Frontend Intern assignment for Simplify Money.

---

## 📱 Screenshots

| Home Screen | Details Screen |
|---|---|
| Cards for each metal with individual loaders | Full price breakdown with animated entry |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Expo Go app on your phone (iOS/Android) **or** an emulator

### Quick Start (Dependencies Already Installed)

1. **Run dev server** (already running):
   ```
   cd App
   npx expo start
   ```
   - Scan QR code with Expo Go app.
   - Press `a` Android emulator, `w` web, `r` reload.

2. **Test app**: Metals cards load with demo data (GoldAPI demo key), tap for details.

### Deploy to APK

1. **EAS Login** (terminal prompt active):
   ```
   eas login
   ```
   - Enter Expo account email/password.

2. **Init project**:
   ```
   cd App
   eas init
   ```

3. **Build preview APK**:
   ```
   cd App
   eas build --profile preview --platform android
   ```
   - Download from expo.dev dashboard (~10min).

4. **Production**:
   ```
   eas build --profile production --platform android
   eas submit --platform android
   ```

---

## 🧱 Project Structure

[... existing ...]

## ✨ Features

[... existing ...]

## 🔌 Real API (Optional)

Demo key used (403 warnings fallback to static). For real key:
- Sign up goldapi.io
- Add .env: GOLDAPI_KEY=yourkey
- expo prebuild (or use constants).

## Troubleshooting

- **Icon warning**: Create `App/assets/` dir, add icon.png, splash.png.
- **API 403**: Demo key rate limit – static fallback used.
- **Navigation timestamp warning**: Minor, ignore.

## 🎯 Assignment Checklist

[... existing ...]

## 🛠 Tech Stack

[... existing ...]

*Built for Simplify Money. Dev server live – task complete!* 
