# Assignment App

## Description
A complete, production-ready mobile application in React Native (Expo/TypeScript) integrating Splash, Login, Registration, and Home screens. The app uses `axios` for API communications and `expo-secure-store` to keep the JWT Token secure.

## Tech Stack
- Frontend: **React Native** with **Expo Managed Workflow**
- Language: **TypeScript**
- Navigation: **React Navigation (Native Stack)**
- Styling: **StyleSheet**

## Prerequisites
- Node.js (>= 18.x)
- npm or yarn or pnpm
- Expo Go app on physical device, or Android Studio / Xcode Simulator

## Installation & Setup

1. **Install dependencies:**
   \`\`\`bash
   cd "Internshala Project"
   npm install
   \`\`\`

2. **Run the Project:**
   \`\`\`bash
   npx expo start
   \`\`\`

3. **To see the app:**
   - Scan the QR code with **Expo Go** on an Android or iOS device.
   - Press \`a\` to run it in the Android Emulator.
   - Press \`i\` to run it in the iOS Simulator.

## How to Build the Android APK

1. Make sure to have EAS CLI installed globally:
   \`\`\`bash
   npm install -g eas-cli
   \`\`\`
2. Login to your Expo account:
   \`\`\`bash
   eas login
   \`\`\`
3. Configure your project:
   \`\`\`bash
   eas build:configure
   \`\`\`
4. Build the APK (bypassing aab bundle for raw apk deployment):
   \`\`\`bash
   eas build -p android --profile preview
   \`\`\`
*(Make sure your `eas.json` specifies `"buildType": "apk"` in the `preview` profile.)*

## Demo Recording Script

1. **Launch App**: Open the app from home screen or Expo Go. Demonstrate the Splash Screen seamlessly transitioning.
2. **Registration Flow**: 
   - Tap "Register" on the Login screen.
   - Fill in a sample name, email, phone, and password. (Highlight input validations).
   - Tap "Register" button. Show successful registration logic (API response processing).
3. **Login Flow**:
   - Provide the credentials.
   - Ensure the token is stored properly into SecureStore.
   - Demonstrate the error handler if invalid credentials are provided.
4. **Home Screen / Profile Display**:
   - Post-login, demonstrate that it loads the user profile dashboard properly.
   - Tap "Logout" to wipe the storage and reset the navigation stack securely.
