# Building the iPhone app from Windows

There is no Mac, so the iPhone app is built in the cloud by **Codemagic** (codemagic.io), which runs the
build on a Mac for us. `codemagic.yaml` in the repo root says what to do. The free plan gives 500 Mac
minutes a month; one build takes roughly 10 to 15 minutes.

Why not `eas build` (Expo)? EAS is made for Expo / React Native projects. This app is Capacitor and uses
Swift Package Manager, not CocoaPods, and EAS's iOS build runs Expo and CocoaPods steps that don't fit it.

The build only **uploads** to App Store Connect. Submitting for review is always a manual button there.

## One-time setup

### 1. Apple Developer: register the bundle ID
developer.apple.com > Certificates, Identifiers & Profiles > Identifiers > **+** > App IDs > App.
Description `I Wrote Today`, Bundle ID **Explicit** `com.emmaberat.iwrotetoday`. Tick no capabilities
(local notifications need none; **do not** tick Push Notifications). Register.

### 2. Reuse the existing distribution certificate (do not make a new one)
EAS already made an Apple Distribution certificate for the team this year. Codemagic needs a copy of it with
its private key, as a `.p12` file:

1. In the folder of the **other** (Expo) app: `npx eas-cli credentials -p ios`
2. Pick the production profile, then **credentials.json: Download credentials from EAS to credentials.json**
   (wording may differ slightly).
3. This writes `credentials.json` and a `.p12` file (usually under `credentials/ios/`). The `.p12` password is
   in `credentials.json` (`distributionCertificate.password`).
4. Keep both somewhere private. Never commit them to any repo.

### 3. Apple Developer: make the App Store provisioning profile
Profiles > **+** > Distribution > **App Store Connect** > App ID `com.emmaberat.iwrotetoday` > pick the
certificate EAS made (the newest Apple Distribution one) > name it `I Wrote Today App Store` > Generate.

### 4. App Store Connect: API key for Codemagic
appstoreconnect.apple.com > Users and Access > **Integrations** > App Store Connect API > Team Keys > **+**.
Name `Codemagic`, access **App Manager**. Download the `.p8` file (only possible once) and note the
**Issuer ID** and **Key ID**.

### 5. Codemagic
1. Sign up at codemagic.io (sign in with GitHub is easiest).
2. **Add application** > pick GitHub > `emmaberat/iwrotetoday` (or "Other" with the public URL
   `https://github.com/emmaberat/iwrotetoday.git`). Choose **codemagic.yaml** as the configuration.
3. Team settings > **Team integrations** > **Developer Portal** > Manage keys > Add key. Name it exactly
   `iwrotetoday-asc-key`, enter the Issuer ID and Key ID, upload the `.p8`.
4. Team settings > **codemagic.yaml settings** > **Code signing identities**:
   - **iOS certificates**: upload the `.p12` from step 2 with its password.
   - **iOS provisioning profiles**: **Fetch profiles**, tick `I Wrote Today App Store`, Download selected.

## Each build

1. Bump the version if it's a new release: Xcode settings live in `ios/App/App.xcodeproj/project.pbxproj`
   (`MARKETING_VERSION`). The build number is set automatically.
2. Codemagic > the app > **Start new build** > branch `main`, workflow **iPhone app to TestFlight**.
3. When it's green, the build appears in App Store Connect > the app > TestFlight after Apple processes it
   (5 to 30 minutes). Add yourself as an internal tester and install it on an iPhone with the TestFlight app.

## Notes

- The app is iPhone-only (`TARGETED_DEVICE_FAMILY = 1`), so only iPhone screenshots are required. It still
  runs on iPads in iPhone mode. iPad support can be added in a later version; it can't be removed once
  released.
- `ITSAppUsesNonExemptEncryption` is `false` in `Info.plist`, so there's no export-compliance question per build.
