# Track 3 code: Mobile apps

Code for [Track 3: Mobile app development](../../../content/books/tracks/T03-mobile-apps.md).

Both apps do the same thing: one screen that lists notes and adds a note, talking to the
**FastAPI notes API from Track 2** (`../T02-backend/01-fastapi-notes`). Start that API first:

```bash
cd ../T02-backend/01-fastapi-notes
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

`--host 0.0.0.0` lets your phone or emulator reach it. Your phone and laptop must be on the same Wi-Fi.

| Folder | What it is |
|---|---|
| `01-flutter-notes/lib/main.dart` | Flutter (Dart) version |
| `02-expo-notes/App.js` | React Native version using Expo |

## Which address to use for the API

| Where the app runs | API address |
|---|---|
| Android emulator | `http://10.0.2.2:8000` (the emulator's name for your computer) |
| iOS simulator, desktop, web | `http://127.0.0.1:8000` |
| A real phone | `http://<your laptop's Wi-Fi IP>:8000`, for example `http://192.168.1.5:8000` (find it with `ip addr` on Linux, `ipconfig` on Windows) |

Change `apiBase` in `main.dart` or `API_BASE` in `App.js` to match.

## Run the Flutter app

1. Install Flutter and Android Studio (for the Android emulator) by following the official guide at docs.flutter.dev.
2. Create a project and add the `http` package:

```bash
flutter create notes_app
cd notes_app
flutter pub add http
```

3. Replace `notes_app/lib/main.dart` with `01-flutter-notes/lib/main.dart`.
4. Start an emulator (or plug in a phone with USB debugging on) and run `flutter run`.

## Run the Expo (React Native) app

1. Install the **Expo Go** app on your phone from the Play Store or App Store.
2. Create a project:

```bash
npx create-expo-app@latest notes-app --template blank
cd notes-app
```

3. Replace `notes-app/App.js` with `02-expo-notes/App.js` and set `API_BASE`.
4. Run `npx expo start` and scan the QR code with Expo Go.

## If it can't reach the API

- Check the API works in your phone's browser first: open `http://<laptop-ip>:8000/health`.
- Your laptop firewall may block port 8000. Allow it for your home network.
- Android blocks plain `http://` in release builds. For local testing only, you can allow it by adding `android:usesCleartextTraffic="true"` to the `<application>` tag in the Android manifest. Use HTTPS for anything real.

## How this code was checked (and what was not)

- **Not run here.** The machine that wrote this has no Flutter SDK, Android emulator or phone, so neither app was run.
- `App.js` was syntax-checked as JSX with esbuild, then its logic was rendered in Node with React 18's test renderer, a stand-in for the `react-native` components and a fake API: the list loads, adding a note shows it at the top, and a network failure shows the error line. This is not the same as running it on a phone.
- `main.dart` was written against the standard Flutter Material widgets and the `http` package, and reviewed by hand. If `flutter analyze` shows a warning on your Flutter version, fix it or ask an AI tool to explain it.
- The API both apps call was tested (see `../T02-backend/README.md`).
- The Kotlin and Jetpack Compose snippet in the track is for reading only; it has no project folder here.
