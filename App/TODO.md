yy# MetalPricesApp Deployment TODO

## Status: 🚀 Deploying - Plan Approved

### 1. Dev Run ✅ Complete & Live
   - npm install done
   - Metro bundler running, QR code ready
   - Scan with Expo Go → Gold/Silver etc cards load
   - Bundling success, minor icon warning ok

### 2. EAS CLI Setup ✅
   - `npm install -g eas-cli` complete
   - Ready for `eas login` (now running)
   - Enter Expo credentials in terminal/browser

### 3. EAS Init [ ]
   - `cd App; npx eas init`

### 4. Preview Build [ ]
   - `cd App; npx eas build --profile preview --platform android`
   - Wait for build (~10min), download APK from expo.dev

### 5. Test APK [ ]
   - Install APK on Android device
   - Verify metals prices load

### 6. Production (later) [ ]
   - `npx eas build --profile production --platform android`
   - `npx eas submit --platform android`

**Instructions:** Approve each command step-by-step. Start with dev run?

