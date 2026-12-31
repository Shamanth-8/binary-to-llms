# Changelog

One line per change, newest first.

- 2026-12-31: Thirteen language pages are now full courses on one page: Python, JavaScript, TypeScript, Java, C, C++, C#, Go, Rust, SQL, HTML, CSS and Bash. Each has lessons from zero to master's level, "Predict" questions, a project with folded solutions, and a tutor (diagnostic, skill map from 0 to 5, hints, surprise reviews, final test) based on Jane Street's socratic-tutor skill. New: `npm run check:code` runs the samples and compares them with the page. Removed the AWS Amplify settings, because the site is hosted on Vercel.

- 2026-12-29: The website is now a library you walk into. The entrance explains the project in 3D, and a working lift serves eleven topic floors. New: 73 language pages, 75 software field pages, and three guides (Start from zero, From zero to master's level, How to read a research paper). Every language and field climbs from beginner to master's level and ends with an ordered reading list; the papers were checked against Crossref and arXiv. The year-by-year tower moved to the History page.

- 2026-12-29: The library became a building you can walk into: a 3D tower with a lift in the lobby (one button per floor, showing its title and books), a room with a bookcase on every floor, and a story file for every year in content/floors/. The repository was tidied into content/, code/, web/, scripts/, site/ and docs/, with every link updated.

- 2026-12-29: New labels across the manual, chosen by Sham: M (main path), C (CS core), G (language guides, renamed from L01 to L05), T (tracks). Titles, timeline, README, glossary, topic list and code folders updated.

- 2026-12-28: Added Lesson 0: Setting up your computer (terminal, paths, 15 core commands, installs for Ubuntu, Fedora, Windows WSL2 and Mac, VS Code, venv, Git, reading errors) with check_setup.sh and check_setup.py in code/00-setup/.

- 2026-12-28: Checked the 2026 figures in lessons 20, 22 and 24 against their original sources (JetBrains, OpenAI, Bloomberg, GitHub Octoverse, Menlo Ventures, Epoch AI, Anthropic); corrected the MCP download figure, replaced the open-model ranking with Epoch's four-month gap, and dropped an unverified connector count.

- 2026-12-27: Expanded into a full CS manual: hands-on assembly, C and C++ (lessons 4 to 6, main path renumbered), CS core 1 to 11, language guides 1 to 5 (Java, Python, JS/TS, Rust, Go), tracks 1 to 13 (web to kernel, CUDA, ethical hacking, Blender), all with tested code in code/. README rebuilt; TOPICS.md backlog added.

- 2026-12-27: Guide completed: lessons 12 to 21 written (deep learning through the current AI era), README, timeline, glossary and PDFs added; cross-references in lessons 8 and 11 fixed.
- 2026-12-27: Lessons 1 to 11 written (binary through classic machine learning).
