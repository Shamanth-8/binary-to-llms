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
