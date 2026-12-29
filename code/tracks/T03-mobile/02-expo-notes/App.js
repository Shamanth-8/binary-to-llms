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
