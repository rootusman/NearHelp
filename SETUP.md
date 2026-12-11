# Run NearHelp on an Android phone

How to set up a new Windows PC and run the app on a phone connected by USB. You don't need an emulator. Notes for macOS and Linux are at the end.

**You need**

- A phone with Android 7.0 or newer, and a USB cable that supports data (some only charge)
- About 20 GB of free disk space
- An internet connection (the first build downloads a lot)

## 1. Install the tools

| Tool | Version | Where |
|---|---|---|
| Node.js | 22.13 or newer 22.x, or 24.3 or newer 24.x | https://nodejs.org |
| JDK | 17 | https://adoptium.net/temurin/releases/?version=17 |
| Android Studio | Latest | https://developer.android.com/studio |

In the JDK installer, turn on **Set JAVA_HOME variable**.

## 2. Install the Android SDK

Open Android Studio and finish its setup wizard. Then go to **More Actions > SDK Manager** (or **Settings > Languages & Frameworks > Android SDK**).

1. **SDK Platforms** tab: select **Android API 37**.
2. **SDK Tools** tab: select **Show Package Details**, then select:
   - Android SDK Build-Tools **37.0.0**
   - NDK (Side by side) **27.1.12297006**
   - CMake **3.30.5**
   - Android SDK Platform-Tools
   - Android SDK Command-line Tools (latest)
   - Google USB Driver (only needed for Google Pixel phones)
3. Click **Apply** and accept the licences.

Note the **Android SDK Location** shown at the top of that window. You need it in the next step.

## 3. Set the environment variables

Run this in PowerShell. If your SDK is in a different folder, change the first line.

```powershell
$sdk = "$env:LOCALAPPDATA\Android\Sdk"
[Environment]::SetEnvironmentVariable("ANDROID_HOME", $sdk, "User")
$path = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$path;$sdk\platform-tools", "User")
```

Close **all** terminals and VS Code, open a new terminal, and check:

```powershell
node -v          # v22.13 or newer
java -version    # 17
adb version      # prints a version number
```

## 4. Copy the project

Copy the project folder to the new PC **without** these folders, which are created again on each PC:

- `node_modules`
- `android\.gradle`, `android\build`, `android\app\build`, `android\app\.cxx`

Use a short path without spaces, such as `C:\dev\NearHelp`. Long paths can make the Android build fail on Windows.

Then install the packages:

```powershell
cd C:\dev\NearHelp
npm ci
```

## 5. Prepare the phone

Menu names differ a little between brands.

1. Open **Settings > About phone** and tap **Build number** 7 times. This turns on Developer options.
2. Open **Settings > System > Developer options** and turn on **USB debugging**.
3. On Xiaomi, Redmi and POCO phones, also turn on **Install via USB**.
4. Connect the phone by USB, unlock it, and tap **Allow** when it asks about USB debugging.

Check that the PC sees it:

```powershell
adb devices
```

Your phone should be listed with the word `device` next to it:

```
List of devices attached
R58M12ABCDE    device
```

## 6. Run the app

Keep the phone connected and unlocked.

**Terminal 1** starts Metro, which sends the JavaScript code to the app. Leave it running.

```powershell
npm start
```

**Terminal 2** builds the app, installs it and opens it.

```powershell
adb reverse tcp:8081 tcp:8081
npm run android
```

The first build can take 10 minutes or more. Later builds are much faster. If the phone asks whether to install the app, accept.

### After the first time

If you only changed JavaScript or TypeScript code, you don't need to build again: connect the phone, run `npm start` and `adb reverse tcp:8081 tcp:8081`, and open NearHelp on the phone. Saved changes show up by themselves.

Run `npm run android` again after adding a package or changing anything in the `android` folder.

## 7. Try it

The app uses sample data, so no server or account is needed.

- **Phone sign-up or login:** enter any number with 7 to 15 digits. The code is always `123456`.
- **Email login:** any valid email address and any password work.
- **Skip** at the top right goes past sign-up.
- Nothing is saved: closing the app completely resets it.

## Install it without the PC

The app installed in step 6 needs Metro on the PC. To make a version that runs by itself:

```powershell
cd android
.\gradlew.bat assembleRelease
adb install -r app\build\outputs\apk\release\app-release.apk
```

You can also send that `.apk` file to another phone. It is signed with the debug key, so it is fine for testing but can't be published on Google Play.

## Problems

| Problem | What to do |
|---|---|
| `adb` is not recognized | Repeat step 3, then open a new terminal. |
| `adb devices` shows nothing | Try another cable or USB port, and set the phone's USB mode to **File transfer**. You may need your phone brand's USB driver. |
| Phone shows as `unauthorized` | Unlock it and tap **Allow**. If nothing appears, tap **Revoke USB debugging authorizations** in Developer options and reconnect. |
| `SDK location not found` | Check `ANDROID_HOME` (step 3), or create `android\local.properties` with one line, using your own path: `sdk.dir=C:/Users/YOUR_NAME/AppData/Local/Android/Sdk` |
| Licences not accepted | Install the missing package in SDK Manager (step 2) and accept its licence. |
| Wrong Java version | `java -version` must show 17. Check that `JAVA_HOME` points to JDK 17. |
| `Filename longer than 260 characters`, or CMake/ninja errors about paths | Move the project to a shorter path, such as `C:\dev\NearHelp`, and run `npm ci` again. |
| `INSTALL_FAILED_USER_RESTRICTED` | Turn on **Install via USB** (step 5) and accept the prompt on the phone. |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | An app signed with another key is installed. Run `adb uninstall com.nearhelp` and try again. |
| Red screen: `Unable to load script` | Check that `npm start` is running, run `adb reverse tcp:8081 tcp:8081`, and reopen the app. Run `adb reverse` again each time you reconnect the phone. |
| Several devices connected | Disconnect the others, or close any emulator. |
| Old code or strange errors | Stop Metro and run `npm start -- --reset-cache`. |
| Build still fails | Run `cd android`, then `.\gradlew.bat clean`, go back with `cd ..`, and build again. |

This command checks most of the setup and says what is missing:

```powershell
npx react-native doctor
```

It may also report a missing emulator. You can ignore that when you use a phone.

## Check the code

```powershell
npx tsc --noEmit   # types
npm run lint       # code style (10 style warnings are expected)
npm test           # taps through the main flows, no phone needed
```

## macOS and Linux

The steps are the same, except for these:

- **Environment variables:** add these lines to `~/.zshrc` or `~/.bashrc`. The SDK is usually in `~/Library/Android/sdk` on macOS and `~/Android/Sdk` on Linux.

  ```sh
  export ANDROID_HOME="$HOME/Library/Android/sdk"
  export PATH="$PATH:$ANDROID_HOME/platform-tools"
  ```

- **Gradle:** use `./gradlew` instead of `.\gradlew.bat`. If it says "permission denied", run `chmod +x android/gradlew` from the project folder.
- **USB driver:** not needed. On Linux you may need to set up `udev` rules for your phone.
