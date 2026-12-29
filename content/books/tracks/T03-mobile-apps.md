# Track T3: Mobile app development

**For:** anyone who has built a little web or Python code and wants to ship apps people install on Android and iPhone · **Before this:** [Lesson 9](../main-path/09-personal-computers-and-oop.md), [Lesson 10](../main-path/10-the-internet-and-the-web.md), [Lesson 13](../main-path/13-how-modern-software-is-built.md), and the notes API from [Track 2](T02-backend-and-apis.md) · **Time:** about 8 to 10 weeks at 1 to 2 hours a day to reach "can build and publish a simple app"

## What you'll be able to build

- A one-screen notes app in **Flutter** that loads data from your own API and adds new notes
- The same app in **React Native with Expo**, so you can compare the two big cross-platform options
- A reading-level understanding of native Android code in **Kotlin with Jetpack Compose**
- A clear plan for which mobile stack to learn first, and why
- The judgement to review AI-generated mobile code for the mistakes that only show up on real phones

---

## 1. How this field got here

| Year | What happened | Why it mattered |
|---|---|---|
| Late 1990s to 2000s | Nokia (Symbian), BlackBerry, Java ME apps, WAP web pages | Phones ran small apps, but each maker had its own system. Hard to build for, hard to sell |
| 2007 | **iPhone** | A full web browser and a multi-touch screen in a pocket. At launch, Apple pointed developers to web apps |
| 2008 | **App Store** (July) and the first **Android** phone, the HTC Dream (also sold as the T-Mobile G1) | Developers could sell native apps to millions of people. The "app economy" begins |
| 2008 to 2014 | Native development: **Objective-C** for iOS, **Java** for Android | Two separate codebases, two teams, for one product |
| 2009 onward | PhoneGap (later Apache Cordova), then Ionic (2013) | Wrap a web page in an app shell. One codebase, but often slow and not quite native-feeling |
| 2014 | Apple introduces **Swift** | A modern, safer language replaces Objective-C for new iOS code |
| 2015 | **React Native** (Facebook) | Write in JavaScript and React, but draw real native buttons and lists. Web developers could build apps |
| 2015 | The term **Progressive Web App (PWA)** | Websites that install to the home screen and work offline |
| 2017 | Google makes **Kotlin** an official Android language; **Flutter** appears as an alpha (1.0 in December 2018) | Kotlin replaces Java for new Android code. Flutter draws every pixel itself, so the UI looks the same everywhere |
| 2019 to 2021 | **SwiftUI** (2019) and **Jetpack Compose** (1.0 in 2021) | Both platforms move to "declarative" UI: describe what the screen should look like for the current state, like React |

The big pattern: **native vs cross-platform**. Native (Swift for iOS, Kotlin for Android) gives the best performance and the newest phone features, but means two codebases. Cross-platform (Flutter, React Native) gives one codebase for both, which is why most startups pick it. Kotlin Multiplatform, which lets Android and iOS apps share Kotlin code, is a newer middle path worth knowing about.

## 2. How AI changed it

- **Faster screens.** Copilots and agents write layouts, list screens, forms and API calls quickly in Flutter, React Native, SwiftUI and Compose.
- **Design to code.** Multimodal models ([Lesson 21](../main-path/21-multimodal-models.md)) can turn a screenshot or design mock into a first draft of a screen.
- **AI features in apps.** Apps now commonly add chat, voice, image understanding, smart replies and summaries. Some run on the phone itself (Apple's on-device models, Google's Gemini Nano on some Android phones, or open models via TensorFlow Lite and similar runtimes, see [Lesson 23](../main-path/23-open-vs-closed-models-and-running-locally.md)); most call a cloud API through your back end.
- **Agents and build errors.** Mobile builds produce long, cryptic errors (Gradle on Android, CocoaPods and Xcode on iOS). AI tools are good at explaining them.

What still needs a human:

- **Real devices.** Generated code often works in the simulator and fails on a cheap Android phone with little memory, a slow network, a notch, or a different screen size. Most users in India are on mid-range Android phones, so test on one.
- **Platform rules.** Permissions, background limits, battery use, and App Store and Play Store review policies change often. AI tools can be out of date on them.
- **Keys and data.** Anything inside the app package can be extracted. An LLM or payment key in the app is a leaked key. It belongs on your server.
- **Product feel.** Smooth scrolling, sensible loading and error states, and offline behaviour are judgement calls.

## 3. The stack today

| Layer | Popular choices | What a fresher should pick first |
|---|---|---|
| Approach | Cross-platform or native | **Cross-platform** first: one codebase, both stores |
| Cross-platform framework | Flutter (Dart), React Native (JavaScript or TypeScript), Kotlin Multiplatform | **React Native with Expo** if you already do web and React; **Flutter** if mobile is your main goal |
| Native Android | Kotlin, Jetpack Compose, Android Studio | Learn Kotlin second if you want Android roles |
| Native iOS | Swift, SwiftUI, Xcode (needs a Mac) | Only if you have a Mac and target iOS roles |
| Talking to a server | `http` or `dio` (Flutter), `fetch` or Axios (React Native), Retrofit or Ktor (Kotlin) | The simplest one for your framework |
| Local storage | SharedPreferences, AsyncStorage, SQLite, Hive, Room | Key-value storage first, SQLite when you need queries |
| Back end for the app | Your own API, Firebase, Supabase | **Your own FastAPI** from [Track 2](T02-backend-and-apis.md), and Firebase for quick prototypes |
| Testing and release | Emulators, real phones, Play Console, TestFlight | **Android emulator plus one real Android phone**, then the Play Store (it accepts apps from Windows or Linux) |

**Our direct recommendation for you:** start with **React Native using Expo**. Your web JavaScript carries over, React skills also count for web jobs, and Expo lets you run the app on your own phone in minutes without Android Studio. If you'd rather specialise in mobile, choose **Flutter** instead: it's very popular with Indian startups, and its single rendering engine means fewer "works on one phone, broken on another" surprises. Either way, learn enough Kotlin to read native Android code.

## 4. Roadmap

**Stage 1: Mobile basics (1 week).** How apps differ from websites: installed packages, app lifecycle (open, background, killed), permissions, screen sizes and densities, touch targets. Install the tools and run a "hello world" on an emulator and on your phone.

**Stage 2: Language and UI (2 to 3 weeks).** For Expo: modern JavaScript or TypeScript, React components, `useState`, `useEffect`, `View`, `Text`, `FlatList`, `StyleSheet`, Flexbox layout. For Flutter: Dart basics, widgets, `StatelessWidget` vs `StatefulWidget`, `Column`, `Row`, `ListView`, Material components.

**Stage 3: Data from the network (1 to 2 weeks).** Calling a REST API, JSON parsing, loading, error and empty states, pull-to-refresh. Build project 1 or 2 below against your own API.

**Stage 4: Navigation and state (2 weeks).** Multiple screens (Expo Router, React Navigation, or Flutter's `Navigator` and `go_router`), passing data between screens, app-wide state (Context or Zustand; Provider or Riverpod in Flutter), forms.

**Stage 5: Device features (1 to 2 weeks).** Camera, location, notifications, local storage and offline mode, secure storage for tokens.

**Stage 6: Ship it (1 to 2 weeks).** App icons and splash screens, building a release, signing, Play Store listing, privacy policy, crash reporting, analytics. Put one app on the Play Store, even if it's small.

---

## 5. Build along (a): a notes app in Flutter

Both apps in this track talk to the FastAPI notes API from [Track 2](T02-backend-and-apis.md). Start it first, listening on all network interfaces so a phone can reach it:

```bash
cd code/tracks/T02-backend/01-fastapi-notes
source .venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000
```

**Which address the app should use:** on the Android emulator, `10.0.2.2` is the emulator's name for your computer, so use `http://10.0.2.2:8000`. On a real phone, use your laptop's Wi-Fi IP address (find it with `ip addr` on Linux or `ipconfig` on Windows), with both on the same Wi-Fi. `localhost` on a phone means the phone itself, which is the most common beginner mistake.

**Setup:**

```bash
flutter create notes_app
cd notes_app
flutter pub add http
# replace lib/main.dart with code/tracks/T03-mobile/01-flutter-notes/lib/main.dart
flutter run
```

**Note:** this code could not be run where it was written (no Flutter SDK or phone there). It uses only standard Flutter Material widgets and the `http` package; if `flutter analyze` warns about anything on your version, fix it as a learning exercise.

`01-flutter-notes/lib/main.dart`

```dart
// One-screen Flutter app that lists and adds notes using the
// FastAPI notes API from Track 2 (code/tracks/T02-backend/01-fastapi-notes).
//
// Setup:  flutter create notes_app && cd notes_app && flutter pub add http
//         then replace lib/main.dart with this file and run: flutter run
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

// Android emulator: 10.0.2.2 means "the computer running the emulator".
// iOS simulator or desktop: use http://127.0.0.1:8000
// Real phone: use your laptop's Wi-Fi IP, e.g. http://192.168.1.5:8000
const String apiBase = 'http://10.0.2.2:8000';

void main() => runApp(const NotesApp());

class Note {
  final int id;
  final String title;
  final String body;

  Note({required this.id, required this.title, required this.body});

  factory Note.fromJson(Map<String, dynamic> json) => Note(
        id: json['id'] as int,
        title: json['title'] as String,
        body: (json['body'] ?? '') as String,
      );
}

class NotesApp extends StatelessWidget {
  const NotesApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Notes',
      theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
      home: const NotesScreen(),
    );
  }
}

class NotesScreen extends StatefulWidget {
  const NotesScreen({super.key});

  @override
  State<NotesScreen> createState() => _NotesScreenState();
}

class _NotesScreenState extends State<NotesScreen> {
  late Future<List<Note>> _notes;

  @override
  void initState() {
    super.initState();
    _notes = fetchNotes();
  }

  Future<List<Note>> fetchNotes() async {
    final res = await http.get(Uri.parse('$apiBase/notes'));
    if (res.statusCode != 200) {
      throw Exception('Server said ${res.statusCode}');
    }
    final List<dynamic> data = jsonDecode(res.body);
    return data.map((j) => Note.fromJson(j as Map<String, dynamic>)).toList();
  }

  Future<void> addNote(String title) async {
    final res = await http.post(
      Uri.parse('$apiBase/notes'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'title': title}),
    );
    if (res.statusCode != 201) {
      throw Exception('Could not save (${res.statusCode})');
    }
    setState(() => _notes = fetchNotes()); // reload the list
  }

  Future<void> showAddDialog() async {
    final controller = TextEditingController();
    final title = await showDialog<String>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('New note'),
        content: TextField(
          controller: controller,
          autofocus: true,
          decoration: const InputDecoration(hintText: 'Title'),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(context, controller.text.trim()),
            child: const Text('Save'),
          ),
        ],
      ),
    );
    if (title == null || title.isEmpty) return;
    try {
      await addNote(title);
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context)
          .showSnackBar(SnackBar(content: Text(e.toString())));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('My notes')),
      body: RefreshIndicator(
        onRefresh: () async {
          setState(() => _notes = fetchNotes());
          try {
            await _notes;
          } catch (_) {
            // FutureBuilder below shows the error message.
          }
        },
        child: FutureBuilder<List<Note>>(
          future: _notes,
          builder: (context, snapshot) {
            // Spinner only on first load; on refresh keep showing old notes.
            if (snapshot.connectionState == ConnectionState.waiting &&
                !snapshot.hasData) {
              return const Center(child: CircularProgressIndicator());
            }
            if (snapshot.hasError) {
              return ListView(children: [
                Padding(
                  padding: const EdgeInsets.all(24),
                  child: Text('Could not load notes.\n${snapshot.error}'),
                ),
              ]);
            }
            final notes = snapshot.data!;
            if (notes.isEmpty) {
              return ListView(children: const [
                Padding(
                  padding: EdgeInsets.all(24),
                  child: Text('No notes yet. Tap + to add one.'),
                ),
              ]);
            }
            return ListView.builder(
              itemCount: notes.length,
              itemBuilder: (context, i) => ListTile(
                leading: const Icon(Icons.note_outlined),
                title: Text(notes[i].title),
                subtitle: notes[i].body.isEmpty ? null : Text(notes[i].body),
              ),
            );
          },
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: showAddDialog,
        child: const Icon(Icons.add),
      ),
    );
  }
}
```

**What to notice:**

- **Everything is a widget.** The app, the screen, the list, each row and even padding are widgets nested inside each other.
- **`StatefulWidget` plus `setState`.** When `_notes` changes, `setState` tells Flutter to call `build` again and redraw. Same idea as `render()` in the [Track 1](T01-web-development.md) to-do app.
- **`FutureBuilder`** handles the three states every network screen needs: loading (spinner), error (message) and data (list). Never skip the error state on mobile; networks fail all the time.
- **`Note.fromJson`** turns loose JSON into a typed Dart object, so a typo in a field name fails loudly in one place.
- **`if (!mounted) return;`** checks the screen still exists after an `await`, because the user may have left it while the request was running.

## 6. Build along (b): the same app in React Native with Expo

**Setup:**

```bash
npx create-expo-app@latest notes-app --template blank
cd notes-app
# replace App.js with code/tracks/T03-mobile/02-expo-notes/App.js and set API_BASE
npx expo start      # scan the QR code with the Expo Go app on your phone
```

**Note:** this file was syntax-checked and its logic tested with a stand-in for the phone components, but it was not run on a real phone where it was written.

`02-expo-notes/App.js`

```javascript
// One-screen React Native (Expo) app: list and add notes using the
// FastAPI notes API from Track 2 (code/tracks/T02-backend/01-fastapi-notes).
//
// Setup:  npx create-expo-app@latest notes-app --template blank
//         cd notes-app, replace App.js with this file, then: npx expo start
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// Expo Go on a real phone: use your laptop's Wi-Fi IP, e.g. http://192.168.1.5:8000
// Android emulator: http://10.0.2.2:8000   iOS simulator: http://127.0.0.1:8000
const API_BASE = "http://192.168.1.5:8000";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadNotes() {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/notes`);
      if (!res.ok) throw new Error(`Server said ${res.status}`);
      setNotes(await res.json());
      setError("");
    } catch (e) {
      setError(`Could not load notes: ${e.message}`);
    } finally {
      setLoading(false);
    }
  }

  async function addNote() {
    const clean = title.trim();
    if (!clean) return;
    try {
      const res = await fetch(`${API_BASE}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: clean }),
      });
      if (res.status !== 201) throw new Error(`Server said ${res.status}`);
      setTitle("");
      loadNotes();
    } catch (e) {
      setError(`Could not save: ${e.message}`);
    }
  }

  useEffect(() => {
    loadNotes(); // runs once, when the screen first appears
  }, []);

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>My notes</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="New note title"
          value={title}
          onChangeText={setTitle}
          onSubmitEditing={addNote}
        />
        <Button title="Add" onPress={addNote} />
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {loading && notes.length === 0 ? <ActivityIndicator style={{ marginTop: 24 }} /> : null}

      <FlatList
        data={notes}
        keyExtractor={(item) => String(item.id)}
        refreshing={loading}
        onRefresh={loadNotes}
        ListEmptyComponent={!loading ? <Text>No notes yet.</Text> : null}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            {item.body ? <Text>{item.body}</Text> : null}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, paddingTop: 48, backgroundColor: "#f8fafc" },
  heading: { fontSize: 28, fontWeight: "700", marginBottom: 12 },
  row: { flexDirection: "row", gap: 8, alignItems: "center", marginBottom: 12 },
  input: { flex: 1, borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 8, padding: 10 },
  error: { color: "#b91c1c", marginBottom: 8 },
  card: { backgroundColor: "white", padding: 14, borderRadius: 10, marginBottom: 10 },
  title: { fontWeight: "600", fontSize: 16 },
});
```

**What to notice:**

- **It's React.** `useState` and `useEffect` work exactly as on the web. The difference is the building blocks: `View` instead of `div`, `Text` instead of `p`, `TextInput` instead of `input`, and all text must sit inside `Text`.
- **`FlatList`** only renders the rows on screen, so it stays fast with thousands of notes. Pull down to refresh comes free with `refreshing` and `onRefresh`.
- **Styles are JavaScript objects** with Flexbox layout, but columns are the default direction on mobile, not rows.
- **Compare with Flutter:** same screen, same API, similar length. The choice between them is about your skills and team, not about what's possible.

## 7. Native Android in Kotlin: a reading example

You don't need to build this now, but you should be able to read it. This is the same list-and-add screen in **Kotlin with Jetpack Compose**, Android's modern native UI toolkit. In a real project you'd create it in Android Studio and fetch notes with a library like Retrofit or Ktor inside a `ViewModel`. This snippet is for reading only; it has no project folder.

```kotlin
data class Note(val id: Int, val title: String)

@Composable
fun NotesScreen(notes: List<Note>, onAdd: (String) -> Unit) {
    var title by remember { mutableStateOf("") }

    Column(modifier = Modifier.padding(16.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            OutlinedTextField(
                value = title,
                onValueChange = { title = it },
                label = { Text("New note") },
                modifier = Modifier.weight(1f)
            )
            Button(onClick = { if (title.isNotBlank()) onAdd(title.trim()); title = "" }) {
                Text("Add")
            }
        }
        LazyColumn {
            items(notes) { note ->
                Text(note.title, modifier = Modifier.padding(vertical = 8.dp))
            }
        }
    }
}
```

**What to notice:** `@Composable` functions describe the UI for the current state, `remember { mutableStateOf("") }` holds state across redraws, and `LazyColumn` is Compose's version of `FlatList` or `ListView.builder`. Once you know one declarative UI framework, the others read almost the same. SwiftUI on iOS follows the same idea too.

---

## 8. Working with AI tools in this field

**Prompts that get good mobile code:**

- Name the framework and version and the target: "Flutter 3 with Material 3, Android first. Use the `http` package only."
- Ask for all three states: "Show a loading spinner, an error message with a Retry button, and an empty state."
- Give real constraints: "Must work on a 5.5-inch Android phone with 3 GB RAM and a slow 4G connection."
- Paste the full build error (Gradle, Xcode or Metro) with the command you ran.
- Ask it to explain platform rules: "Which Android permissions does this need, and what changes on Android 13 and later?" Then check the answer against the official docs, because these rules change.

**Reviewing generated mobile code:**

- Run it on a real, ordinary Android phone, not only the emulator. Rotate the screen, turn on airplane mode, and use a large system font.
- Check `pubspec.yaml` or `package.json` for packages you didn't ask for. Prefer well-maintained packages with many users.
- Look for keys and secrets in the code. Anything in the app can be pulled out of the installed package.
- Check every permission it added to `AndroidManifest.xml` or `Info.plist`. Asking for more than you need hurts trust and can fail store review.

**Security pitfalls:**

- **API keys in the app** (LLM, maps, payments). Put them behind your own server.
- **Tokens in plain storage.** Use secure storage (`flutter_secure_storage`, Expo SecureStore, Android Keystore) for login tokens.
- **Plain `http://`** outside local testing. Use HTTPS for anything real.
- **Trusting the app.** Your server must check everything, because anyone can call your API directly or modify the app.
- **Logging personal data** to the console or crash reports.

See [Track 8](T08-ethical-hacking-and-cybersecurity.md) for how attackers look at apps and APIs.

## 9. Jobs and next steps

**Role names freshers apply for in India:** Flutter Developer, React Native Developer, Android Developer, iOS Developer, Mobile App Developer, Software Engineer or SDE-1 (mobile), and mobile development internships. Many startups list Flutter or React Native; banks, fintech, e-commerce and big consumer companies also hire native Android (Kotlin) developers.

**What your portfolio should show:**

- At least one app **published on the Play Store** (or a downloadable APK with a demo video), not just a GitHub repo.
- Clean loading, error, empty and offline states. Reviewers will turn off the Wi-Fi.
- An app backed by your own API ([Track 2](T02-backend-and-apis.md)) with sign-in and secure token storage.
- One app using a device feature (camera, location or notifications) and one with an AI feature that keeps its key on the server.
- A README with screenshots, a short screen recording, the stack, how to run it, and which parts were AI-assisted.

**Next steps:** add a second screen to your app (note details with edit and delete), add sign-in using Track 2's auth project and store the token securely, then publish to the Play Store. After that, try the other framework for a weekend, and read some Kotlin.

---

## Key terms

- **Native app**: built with the platform's own language and tools (Swift for iOS, Kotlin for Android)
- **Cross-platform**: one codebase for both platforms (Flutter, React Native)
- **Widget / component / composable**: the building block of a screen in Flutter, React Native and Jetpack Compose
- **Declarative UI**: describe what the screen looks like for the current state and let the framework redraw it
- **Emulator / simulator**: a virtual phone on your computer for testing
- **`10.0.2.2`**: the Android emulator's address for your computer
- **APK / AAB**: Android app files; the Play Store uses the AAB format for uploads
- **Expo**: tools and services that make React Native easier to start, run and build
- **Permissions**: user approval an app needs for camera, location, notifications and similar
- **Secure storage**: encrypted on-device storage for tokens and secrets

## Check yourself

1. Your app works on the emulator with `http://10.0.2.2:8000` but shows "Could not load notes" on your real phone. Give two likely causes and how to fix each.
2. What is the main trade-off between native and cross-platform development? When would you choose native?
3. In the Flutter app, what does `FutureBuilder` do, and why is the error state important on mobile?
4. An AI tool put your LLM API key directly into `App.js`. Why is that a problem even if the code isn't public on GitHub, and what should you do instead?

**Back to:** [README](../../reference/contents.md)
