# Lesson M0: Setting up your computer

**For:** complete beginners · **Before this:** nothing · **Time to read:** about 45 minutes (plus install time)

## What you'll learn

- What a terminal and a shell are, and why programmers still type commands
- The 15 commands you need on day one, with a short practice session
- How paths work: absolute and relative, `~`, `.` and `..`
- How to install the toolchain this manual uses on Linux (Ubuntu, Debian, Fedora), Windows (WSL2 with Ubuntu) and Mac (Homebrew)
- VS Code and a few useful extensions
- Python with `venv` and `pip`, and why you never `pip install` into the system
- Git: set your name, make your first repository, commit and read the log
- How to read an error message and search for it
- How the manual's `code/` folder is laid out, and how to run an example
- What the shell really does when you press Enter: PATH, fork, exec and exit codes
- Build along: a script that checks your whole setup and tells you what is missing

---

## 1. How this field got here

In the 1960s and 1970s a **terminal** was a physical machine: a keyboard and a printer (a **teletype**), later a keyboard and a screen, wired to a big shared computer. You typed a line, the computer typed back. The famous DEC **VT100** video terminal came out in 1978, and the terminal app on your laptop still imitates it. That is why Linux calls terminals "tty", short for teletype.

> **Real-life example:** A bank's IT team in 2026 still logs in to servers over SSH and types commands in a terminal that behaves like a 1978 VT100. The habits you learn today are the same ones they use.

| Year | Milestone |
|---|---|
| 1971 | The first Unix shell (the Thompson shell) |
| 1979 | The **Bourne shell** (`sh`), by Stephen Bourne, ships with Unix Version 7 |
| 1989 | **Bash** ("Bourne Again SHell"), by Brian Fox for the GNU project; it became the Linux default |
| 1991 | Linux; package managers like Debian's `apt` and Red Hat's RPM follow in the 1990s |
| 2005 | **Git**, written by Linus Torvalds to manage the Linux kernel's code |
| 2008 | GitHub opens; Python 3.0 is released; `pip` appears |
| 2009 | **Homebrew** brings a package manager to the Mac; Node.js is released |
| 2012 | Python 3.3 adds **`venv`** to the standard library |
| 2015 | Microsoft releases **VS Code** |
| 2016, 2020 | **WSL** puts Linux inside Windows; **WSL2** (a real Linux kernel in a light virtual machine) becomes generally available in 2020 |
| 2019 | macOS switches its default shell from Bash to **zsh** |

The tools look old because they *are* old, and they lasted because they work: every cloud server, Docker container and GPU cluster you will meet is driven from a shell.

> **Level 1: Beginner.** Sections 2 to 4. You can open a terminal, move around folders and use the 15 everyday commands without looking them up.

## 2. The terminal and the shell

Two words that people mix up:

> **Real-life example:** A data analyst gets 200 CSV files from a client. Renaming them by hand takes an hour; one shell loop does it in a second. That gap is why the terminal is worth learning.

- The **terminal** is the window. It shows text and sends your key presses on. Examples: GNOME Terminal on Fedora and Ubuntu, Terminal or iTerm2 on Mac, Windows Terminal on Windows.
- The **shell** is the program running inside that window. It reads the line you type, works out what you mean, runs it and shows the result. Examples: **bash** (Linux default), **zsh** (Mac default), PowerShell (Windows).

When the shell is waiting, it shows a **prompt**, something like:

```
sham@fedora:~$
```

That reads "user `sham` on computer `fedora`, currently in `~` (your home folder), `$` means an ordinary user". In this manual a line starting with `$` is something you type (without the `$`); lines without it are output.

Every command has the same shape:

```
ls   -l       /etc
^    ^        ^
|    option   argument (what to work on)
command (the program to run)
```

Options change *how* a command works (`-l` means "long format"). Arguments say *what* it works on. Short options use one dash (`-l`), long ones use two (`--help`).

Keys that save hours:

| Key | What it does |
|---|---|
| **Tab** | Completes a command or file name. Press twice to see choices. Use it constantly: it prevents typos. |
| **Up / Down arrows** | Step through commands you typed before |
| **Ctrl+C** | Stops the running program (it does *not* copy in a terminal) |
| **Ctrl+Shift+C / Ctrl+Shift+V** | Copy and paste in most Linux terminals (Cmd+C / Cmd+V on Mac) |
| **Ctrl+R** | Search your past commands; type a few letters, press Enter to run |
| **Ctrl+L** | Clears the screen (same as `clear`) |

Why type at all when there are mouse-driven apps? Because a typed command can be **repeated**, **saved in a script**, **sent to a remote machine** and **combined** with other commands. You cannot email someone a mouse click.

## 3. Paths: where you are

Files live in a **tree** of folders (Linux people say **directories**). The top of the tree is the **root**, written `/`.

> **Real-life example:** "File not found" is the most common error new developers hit, and nine times out of ten the file exists: the program was run from a different folder, so the relative path pointed somewhere else.

```
/                      the root
├── home/
│   └── sham/          your home folder, also written ~
│       ├── code/
│       │   └── hello-repo/
│       └── notes.txt
├── etc/               system settings
├── usr/
│   └── bin/           most installed programs live here
└── tmp/               temporary files, wiped on reboot
```

A **path** is the address of a file in that tree.

- An **absolute path** starts at the root, so it always means the same file: `/home/sham/notes.txt`.
- A **relative path** starts from wherever you are now (your **current working directory**). If you are in `/home/sham`, the relative path `code/hello-repo` means `/home/sham/code/hello-repo`.

Four shortcuts:

| Symbol | Means | Example |
|---|---|---|
| `~` | your home folder | `cd ~` goes home from anywhere |
| `.` | the folder you are in | `./check_setup.sh` runs a file from here |
| `..` | the folder one level up | `cd ..` goes up one level; `../..` goes up two |
| `/` | the root (at the start), or the separator between folders | `/usr/bin/python3` |

Two rules that prevent most beginner pain:

1. **Names are case sensitive** on Linux. `Notes.txt` and `notes.txt` are different files. (Mac is usually not case sensitive, Windows is not; Linux servers are, so build the habit.)
2. **Avoid spaces in names.** The shell splits on spaces, so `cd My Projects` tries to go to `My`. Either quote it (`cd "My Projects"`) or, better, name things `my-projects`.

On Windows the paths look different (`C:\Users\Sham\notes.txt`, with backslashes). Inside WSL you are on Linux, so you use `/home/sham/...`, and your Windows C: drive appears at `/mnt/c`.

**Try it yourself.** You are in `/home/sham/code`. Where does each of these point?

1. `../notes.txt` *(Answer: /home/sham/notes.txt, because `..` goes up to /home/sham)*
2. `./hello-repo` *(Answer: /home/sham/code/hello-repo)*
3. `~/../..` *(Answer: /, because ~ is /home/sham, then up to /home, then up to the root)*

## 4. The 15 commands a beginner needs

| # | Command | Stands for | What it does | Example |
|---|---|---|---|---|
| 1 | `pwd` | print working directory | Shows where you are | `pwd` |
| 2 | `ls` | list | Lists files; `-l` long form, `-a` include hidden files, `-h` human sizes | `ls -lah` |
| 3 | `cd` | change directory | Moves you to another folder | `cd ~/code` |
| 4 | `mkdir` | make directory | Makes a folder; `-p` makes parents too | `mkdir -p a/b/c` |
| 5 | `touch` | | Makes an empty file (or updates its time) | `touch notes.txt` |
| 6 | `cp` | copy | Copies a file; `-r` for a folder | `cp a.txt b.txt` |
| 7 | `mv` | move | Moves **or renames** | `mv old.txt new.txt` |
| 8 | `rm` | remove | Deletes files; `-r` folders. **Read the warning below.** | `rm b.txt` |
| 9 | `cat` | concatenate | Prints a whole file | `cat notes.txt` |
| 10 | `less` | | Scrolls through a long file: Space next page, `/word` search, `q` quit | `less /etc/os-release` |
| 11 | `echo` | | Prints text; with `>` it writes a file, with `>>` it appends | `echo hi > a.txt` |
| 12 | `which` | | Shows which program a command runs | `which python3` |
| 13 | `man` / `--help` | manual | The built-in manual (`q` to quit), or a short help text | `man ls`, `ls --help` |
| 14 | `history` | | Lists the commands you typed | `history` |
| 15 | `clear` | | Clears the screen | `clear` |

> **Real-life example:** On your first day at a job you will be asked to clone a repository, look around it, and run something. `cd`, `ls`, `cat`, `grep` and `git` cover almost all of that first hour.

Two symbols from row 11 are worth learning now. `>` **redirects** a command's output into a file, replacing what was there. `>>` adds to the end instead. You will use them all the time, for example `python3 train.py > log.txt`.

> **Warning about `rm`.** The terminal has **no recycle bin**. `rm` deletes immediately and for good. `rm -r folder` deletes a folder and everything in it. Before pressing Enter on any `rm`, read the line twice. Use `rm -i` (asks before each file) while you are learning, use `rmdir` for empty folders, and be extra careful with `sudo rm` and with `*` (for example `rm *` deletes every file in the current folder). Never run an `rm` command you copied from a website or a chatbot without understanding every word of it.

`which` deserves one more line. When you type `python3`, the shell looks through a list of folders called your **PATH** (see it with `echo $PATH`) and runs the first `python3` it finds. `which python3` tells you which one that is. If you ever see `command not found`, either the program is not installed or its folder is not on your PATH.

On a Mac, many commands come from BSD Unix rather than GNU, so `--help` sometimes does not work; `man` always does.

### Practice session

Type these yourself (do not paste; your fingers need the practice). Output is shown under each command.

```bash
$ cd ~
$ pwd
/home/sham
$ mkdir practice
$ cd practice
$ touch notes.txt
$ echo "Hello from the terminal" > hello.txt
$ echo "Second line" >> hello.txt
$ ls
hello.txt  notes.txt
$ ls -l
total 4
-rw-r--r-- 1 sham sham 36 Dec 28 08:01 hello.txt
-rw-r--r-- 1 sham sham  0 Dec 28 08:01 notes.txt
$ cat hello.txt
Hello from the terminal
Second line
$ cp hello.txt copy.txt
$ mv copy.txt renamed.txt
$ mkdir old
$ mv renamed.txt old/
$ cd old
$ pwd
/home/sham/practice/old
$ ls ..
hello.txt  notes.txt  old
$ cd ..
$ rm -i old/renamed.txt
rm: remove regular file 'old/renamed.txt'? y
$ rmdir old
$ which python3
/usr/bin/python3
$ history | tail -5
$ clear
```

`ls -l` shows, from left: permissions (`rw-` = read and write for you), owner, group, size in bytes (36: count the letters plus two newline characters), date, name. `history | tail -5` uses a **pipe** (`|`): it sends the output of `history` into `tail`, which keeps the last five lines. Pipes are how small commands combine into big ones.

> **Level 2: Confident.** Sections 5 to 11. You can install the full toolchain on your own system and keep each Python project in its own environment.

## 5. The toolchain: what you install and why

| Tool | What it is | Used in |
|---|---|---|
| **VS Code** | A free code editor with a built-in terminal | Everywhere |
| **Git** | Saves snapshots of your code and syncs them | Everywhere; Lesson 13 in depth |
| **Python 3**, `venv`, `pip` | The language, its isolated environments, its package installer | Lessons 11, 14 to 23, the Python guide |
| **gcc**, **g++** | The GNU C and C++ compilers | Lessons 5 and 6, kernel and CUDA tracks |
| **make** | Rebuilds programs from a `Makefile` | Lessons 4 to 6 |
| **gdb** | The GNU debugger: pause a program and look inside | Lessons 4 and 5 |
| **nasm** | An x86-64 assembler | Lesson 4 |
| **Node.js** (with `npm`) | JavaScript outside the browser | The web track and the JavaScript guide |

> **Real-life example:** A new hire's laptop is "set up" when they can run the team's code. Teams write the toolchain down (often as a script) so a new person is productive on day one instead of day five.

Two words you will see in every install guide:

- A **package manager** is an app store for the terminal. It downloads a program, installs what it depends on, and updates it later. Ubuntu and Debian use `apt`, Fedora uses `dnf`, Mac uses Homebrew (`brew`), Windows has `winget`.
- **`sudo`** ("superuser do") runs one command as the administrator. It asks for *your* password. While you type it, **nothing appears on screen**, not even dots. That is normal; type it and press Enter.

Pick the section for your computer below, then jump to section 9.

## 6. Linux: Ubuntu, Debian and Fedora

### Ubuntu and Debian

> **Real-life example:** Most of the servers that run websites, cloud services and AI training clusters run Linux, so the package commands you type here are the ones you will type on a production server.

```bash
sudo apt update                       # refresh the list of available packages
sudo apt upgrade                      # bring what you have up to date
sudo apt install git build-essential gdb nasm python3 python3-pip python3-venv nodejs npm
```

`build-essential` is a bundle containing `gcc`, `g++` and `make`. For VS Code, the simplest way on Ubuntu is `sudo snap install code --classic`; or download the `.deb` file from the VS Code website and run `sudo apt install ./code_*.deb` in the folder where it saved.

The `nodejs` in Ubuntu's own list can be a few versions behind. It is fine for this manual. If a later lesson needs a newer one, a tool called **nvm** (Node Version Manager) installs any version in your home folder.

### Fedora

Fedora (what Sham uses) ships new versions of everything and is a close cousin of Red Hat Enterprise Linux, which runs many company servers.

```bash
sudo dnf upgrade --refresh            # refresh and update everything
sudo dnf install git gcc gcc-c++ make gdb nasm python3 python3-pip nodejs
```

Note the names differ from Ubuntu: the C++ compiler package is `gcc-c++`, and `venv` already comes inside Fedora's `python3`.

VS Code on Fedora comes from Microsoft's own package repository. Add the repository once, then install like any other package (these lines are Microsoft's published instructions; if they ever change, the VS Code website's Linux setup page has the current ones):

```bash
sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc
echo -e "[code]\nname=Visual Studio Code\nbaseurl=https://packages.microsoft.com/yumrepos/vscode\nenabled=1\nautorefresh=1\ntype=rpm-md\ngpgcheck=1\ngpgkey=https://packages.microsoft.com/keys/microsoft.asc" | sudo tee /etc/yum.repos.d/vscode.repo > /dev/null
dnf check-update
sudo dnf install code
```

Line 1 trusts Microsoft's signing key so `dnf` can check the package was not tampered with; line 2 tells `dnf` where VS Code lives. From then on `sudo dnf upgrade` updates VS Code too.

## 7. Windows: WSL2 with Ubuntu, step by step

This manual is written for Linux, because that is what servers, Docker, CUDA clusters and most tutorials use. On Windows you get a real Ubuntu inside Windows with **WSL2** (Windows Subsystem for Linux, version 2). You need Windows 10 version 2004 or later, or Windows 11.

> **Real-life example:** Many companies hand out Windows laptops but deploy to Linux servers. WSL2 lets developers on those laptops work in the same Linux environment the servers use.

1. Click Start, type **PowerShell**, right-click it and choose **Run as administrator**.
2. Type `wsl --install` and press Enter. This turns on WSL2 and downloads Ubuntu.
3. **Restart** the computer when it asks.
4. After the restart an Ubuntu window opens (or open **Ubuntu** from the Start menu). Wait for it to finish, then choose a **Linux username** (lowercase, no spaces) and a **password**. The password does not show while you type. This is your Linux account, separate from your Windows login; remember the password, `sudo` will ask for it.
5. Check you got version 2. In PowerShell: `wsl -l -v`. The VERSION column should say `2`. If it says 1, run `wsl --set-version Ubuntu 2`.
6. Inside the Ubuntu window, follow the **Ubuntu** commands in section 6. Everything else in this manual now works as written.
7. Install **VS Code on Windows** (not inside Ubuntu), from the VS Code website or with `winget install --id Microsoft.VisualStudioCode -e` in PowerShell. In VS Code, install the **WSL** extension (section 9). Now, in the Ubuntu window, typing `code .` opens VS Code on Windows, connected to your Linux files.

Three tips that save a lot of confusion:

- **Keep your code in the Linux home folder** (`~/code`), not under `/mnt/c/...`. Linux tools work on Linux files many times faster.
- To see your Linux files in Windows File Explorer, run `explorer.exe .` from Ubuntu.
- If `wsl --install` complains about virtualisation, it must be switched on in your computer's firmware settings (BIOS or UEFI, usually reached by pressing a key like F2 or Del at startup). Look for "Intel VT-x", "AMD-V" or "SVM".

If you want to check the Windows side before WSL is ready, run `py check_setup.py` from the `code/00-setup/` folder in PowerShell (section 14).

## 8. Mac: Homebrew

1. Open **Terminal** (press Cmd+Space, type Terminal). The shell is **zsh**; everything in this manual works the same in zsh, except that your settings file is `~/.zshrc` instead of `~/.bashrc`.
2. Install Apple's **Command Line Tools**, which give you `git`, `make` and a C compiler:

> **Real-life example:** Startups often give engineers MacBooks. The first thing most of them run is the Homebrew install line, then a list of `brew install` commands from the team's setup notes.

   ```bash
   xcode-select --install
   ```

3. Install **Homebrew**, the Mac package manager. This is the install command published on Homebrew's own website:

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

   At the end it prints "Next steps": two lines that add `brew` to your PATH. Copy and run them. On Apple Silicon Macs Homebrew lives in `/opt/homebrew`, on Intel Macs in `/usr/local`.

4. Install the rest:

   ```bash
   brew install python node nasm
   brew install --cask visual-studio-code
   ```

5. Open VS Code, press Cmd+Shift+P, type **Shell Command: Install 'code' command in PATH** and press Enter. Now `code .` works from Terminal.

Three things are different on a Mac:

- `gcc` on a Mac is really **Apple clang** under another name. For the C and C++ lessons that makes no difference.
- **Apple Silicon (M1, M2, M3 and later) is ARM, not x86-64.** The C, C++, Python and JavaScript in this manual run fine. But the x86-64 assembly in **Lesson 4** will not run, and an ARM Linux virtual machine will not help either, because the chip is still ARM. Use a cloud Linux machine with an Intel or AMD processor, or a virtual machine app that *emulates* x86-64 (it works, slowly).
- **gdb does not run on Apple Silicon.** Use **lldb**, which came with the Command Line Tools. Its commands are close to gdb's (`breakpoint set`, `run`, `next`, `print`).

## 9. VS Code and a few extensions

Learn three things on day one:

> **Real-life example:** In a developer survey you will usually find VS Code at or near the top of the most-used editors list, so tutorials, teammates and screenshots will often assume it.

- **Open a folder, not a file**: File, Open Folder, or `code .` from the terminal. VS Code then understands your whole project.
- The **built-in terminal**: press Ctrl+` (the key under Esc). It opens a shell already in your project folder.
- The **Command Palette**: Ctrl+Shift+P (Cmd+Shift+P on Mac). Type what you want ("format document", "change theme") instead of hunting through menus.

A few extensions, all made by Microsoft, are enough to start. Install them from the Extensions panel (the four-squares icon on the left) or from the terminal:

```bash
code --install-extension ms-python.python                # Python: run, debug, pick your venv
code --install-extension ms-vscode.cpptools              # C and C++: highlighting, debugging with gdb
code --install-extension ms-vscode-remote.remote-wsl     # Windows only: work inside WSL
```

Every extension can read your files, so add others only as lessons need them, and only well-known ones.

## 10. Your workspace folder

Pick one place for all your code and stick to it. This manual assumes `~/code`:

> **Real-life example:** When something breaks, the first question a mentor asks is "where is the code?" One tidy `~/code` folder means you can always answer in one line.

```bash
mkdir -p ~/code
cd ~/code
```

Put this manual itself there too, as `~/code/binary-to-llms`: unzip it into `~/code`, or if you have it on GitHub, `git clone` it from inside `~/code`. Each project you start gets its own folder next to it, for example `~/code/hello-repo`. One folder per project, each with its own Git history and its own Python environment, keeps things from tangling.

## 11. Python with venv and pip

`pip` installs Python packages such as `numpy` or `requests`. The trap: if you install into the system's Python, different projects fight over versions, and you can break tools that your operating system itself depends on. So since around 2023, Ubuntu, Debian and Homebrew's Python refuse, with this error:

> **Real-life example:** Two projects on one laptop need different versions of the same library: an old course project pins pandas 1.x, a new one needs pandas 2.x. Separate virtual environments let both run.

```
error: externally-managed-environment
```

The fix is a **virtual environment** (venv): a private folder with its own copy of Python and its own packages, one per project.

```bash
cd ~/code/hello-repo
python3 -m venv .venv            # make it (once per project)
source .venv/bin/activate        # switch it on (every new terminal)
python --version                 # inside a venv, plain "python" works
pip install requests             # goes into .venv only
pip freeze > requirements.txt    # write down exact versions
deactivate                       # switch it off
```

When a venv is active, your prompt starts with `(.venv)`. On Windows outside WSL the activate line is `.venv\Scripts\activate`; if PowerShell refuses to run it, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once.

Someone else (or you, on another laptop) rebuilds the same environment with `pip install -r requirements.txt`. The `.venv` folder itself is never shared or committed; it is easy to rebuild and large.

> **Level 3: Advanced.** Sections 12 to 14. You track your work with Git, read errors calmly and find your way around any project's folders.

## 12. Git: set up, then your first repository

Git takes **snapshots** of a folder. Each snapshot is a **commit**: the files as they were, plus who made it, when and why. You can go back to any commit, see what changed, and later share the history with others (GitHub is a website that hosts Git repositories).

> **Real-life example:** A student deletes a working function the night before a demo. With Git, `git log` and `git restore` bring it back in seconds; without it, the work is gone.

Tell Git who you are, once per computer. Git writes this into every commit:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

Use the email you will use on GitHub. The last line names your first branch `main`, the modern default.

Now make a repository:

```bash
$ mkdir -p ~/code/hello-repo && cd ~/code/hello-repo
$ git init
Initialized empty Git repository in /home/sham/code/hello-repo/.git/
$ echo 'print("Hello from my first repo")' > hello.py
$ git status --short
?? hello.py
$ git add hello.py
$ git commit -m "Add hello.py"
[main (root-commit) 5c22b08] Add hello.py
 1 file changed, 1 insertion(+)
 create mode 100644 hello.py
$ echo "print('second line')" >> hello.py
$ git diff
@@ -1 +1,2 @@
 print("Hello from my first repo")
+print('second line')
$ git commit -am "Print a second line"
$ git log --oneline
fd6722d Print a second line
5c22b08 Add hello.py
```

What each step means:

| Command | Meaning |
|---|---|
| `git init` | Make this folder a repository (creates a hidden `.git` folder holding the history) |
| `git status` | What changed since the last commit? `??` means "Git is not tracking this file yet" |
| `git add file` | Put this change in the **staging area**: "include it in the next snapshot" |
| `git commit -m "msg"` | Take the snapshot, with a message saying *why* |
| `git commit -am "msg"` | Add every already-tracked changed file and commit, in one step |
| `git diff` | Show what changed but is not yet staged |
| `git log --oneline` | The history, newest first; the short codes (`fd6722d`) are commit IDs |

The three places a change lives in Git, and the commands that move it:

```mermaid
flowchart LR
    W[Working folder: files you edit] -- git add --> S[Staging area: the next snapshot]
    S -- git commit --> R[Repository: saved history]
    R -- git restore file --> W
    R -- git log --> L[Read the history]
```

The two-step add then commit exists so you can choose exactly what goes into each snapshot. Write messages that complete the sentence "This commit will...": "Add hello.py", "Fix off-by-one in loop".

Finally, tell Git what never to save. Make a file called `.gitignore`:

```
.venv/
__pycache__/
*.o
```

Lesson 13 and a later Bash and Git lab go much further: branches, merging, conflicts, pull requests.

## 13. Reading an error message, and searching for it

An error is the computer telling you exactly what it did not understand. Here are four you will meet this week.

> **Real-life example:** Senior engineers are not people who never see errors. They read the last line, find the file and line number, and search the exact message in quotes, so a fix takes minutes instead of hours.

**1. The shell cannot find a program.**

```
bash: lsx: command not found
```

A typo, or the tool is not installed, or not on your PATH. Check spelling, then `which name`.

**2. A file or folder is not where you said.**

```
cat: missing.txt: No such file or directory
```

Run `pwd` and `ls`: you are usually in a different folder than you think, or the name's case is different.

**3. A compiler error.** Here a semicolon is missing at the end of line 2:

```
bad.c: In function 'main':
bad.c:3:5: error: expected ',' or ';' before 'return'
    3 |     return x;
      |     ^~~~~~
```

The format is `file:line:column: error: message`. The compiler noticed the problem at line 3, column 5, but the mistake is at the end of line 2. Compilers often report where they got confused, which is just *after* the real mistake, so look at the line before too. And **fix the first error first**: one mistake can cause twenty more messages below it.

**4. A Python traceback.**

```
Traceback (most recent call last):
  File "/home/sham/bad.py", line 2, in <module>
    print(nums[3])
          ~~~~^^^
IndexError: list index out of range
```

**Read it from the bottom up.** The last line is the error type and message (`IndexError`: you asked for item 3 of a three-item list, whose items are 0, 1 and 2). Above it is the exact file, line and code. In a long traceback, look for the lowest line that names *your* file; lines inside libraries are usually just the messengers.

**Permission denied** usually means a script is not marked as runnable (run it as `bash script.sh`, or `chmod +x script.sh` once) or you are touching a system folder. Do not "fix" it with `sudo` until you know why.

When you cannot fix it yourself, search well:

1. **Copy the stable part** of the message: the error type and the words, not your own file names, paths, line numbers or memory addresses. Search `"expected ';' before"` gcc, not `/home/sham/bad.c:3:5`.
2. **Put the exact phrase in quotes** and add the tool name (gcc, python, git, npm).
3. **Check the date and version** of what you find. An answer from 2014 may be about a tool that has changed.
4. Check the obvious: are you in the right folder (`pwd`)? Is your venv active? Did you save the file?

If you ask a person, or an AI assistant, include: what you ran, what you expected, what happened (the **full** error text, pasted as text, not a photo), what you already tried, and your system and versions (`check_setup.sh` prints them). 

**Try it yourself.** Python prints this. What is wrong, and which line do you open?

```text
Traceback (most recent call last):
  File "/home/sham/code/report.py", line 7, in <module>
    total = price * quantity
NameError: name 'quantity' is not defined
```

*(Answer: open report.py at line 7. The variable `quantity` was never created before that line, often because of a typo such as `quantitiy = 3` earlier or because it was defined inside a function.)*

## 14. How the manual's `code/` folder is laid out

Every runnable example in this manual lives in `code/`, in a folder named after its lesson, and every folder has a `README.md` saying how to run each file and what output to expect.

> **Real-life example:** Open-source projects follow the same idea: a predictable folder layout and a README in each folder, so a stranger can find and run an example without asking anyone.

```
binary-to-llms/
├── README.md                   start here: reading orders
├── 00-setting-up-your-computer.md
├── 01-binary-...md  to  24-...md   the main path
├── cs-core/                    C01 to C11: CS theory (algorithms, networks, compilers...)
├── languages/                  L01 to L05: Java, Python, JavaScript and TypeScript, Rust, Go
├── tracks/                     T01 to T13: web, games, security, kernel, CUDA, Blender...
└── code/
    ├── 00-setup/               this lesson: check_setup.sh, check_setup.py
    ├── 04-assembly/            Lesson 4
    ├── 05-c/                   Lesson 5
    ├── 06-cpp/                 Lesson 6
    ├── cs-core/C01-math/ ...   one folder per CS core topic
    ├── languages/G01-java/ ... one folder per language guide
    └── tracks/T01-web/ ...     one folder per track
```

To run any example, the pattern is always the same: go to its folder, read its README, run the command it gives.

```bash
$ cd ~/code/binary-to-llms/code/05-c
$ cat README.md | less          # read how to run things (q to quit)
$ make 01_hello
gcc -std=c17 -Wall -Wextra -g 01_hello.c -o 01_hello
$ ./01_hello
Hello, world!
```

`./01_hello` means "the program called `01_hello` in *this* folder". The `./` is needed because the current folder is not on your PATH, which is a safety feature: it stops a file someone left in a folder from pretending to be a real command.

Experiment in a copy (`cp -r 05-c ~/code/my-c-practice`) so the original stays clean.

> **Level 4: Master's and PhD level.** Sections 15 and 16. You know what the shell actually does when you press Enter, and you use AI tools safely.

## 15. How AI is changing it

AI assistants now live in editors and terminals: they explain errors, suggest commands and write setup scripts. That is a real speed-up. Three rules keep it safe:

> **Real-life example:** A developer pastes an AI-suggested install command that names a package which does not exist on the official index; an attacker has registered that name. Checking the name on the project's own page would have stopped it.

- **Read before you run.** A suggested command runs with your permissions. Be most careful with `rm`, `sudo`, `chmod`, anything piped into a shell (`curl ... | bash`), and anything you cannot explain word by word. The Homebrew line in section 8 is an example of a pipe-into-shell you can trust, because it comes from the project's own site.
- **Check package names.** AI tools sometimes invent package names that sound right. Attackers have started publishing malware under such made-up names, hoping someone installs them. Install only packages whose name you have confirmed on the project's own page.
- **Still learn the basics.** If you can read the error yourself, you can tell when the AI's explanation is wrong.

---

## 16. Under the hood: what happens when you press Enter

Typing `python3 hello.py` and pressing Enter looks like one step. The shell actually does several, and knowing them explains many confusing errors.

1. **Read and split.** The shell reads the line and splits it into words on spaces, after expanding things like `~`, `$HOME` and `*.py`. This is why a folder name with a space breaks a command.
2. **Find the program.** If the first word is not a shell built-in (such as `cd`), the shell looks for a file with that name in each folder listed in the `PATH` variable, in order. `command -v python3` shows which one it found. "command not found" means no folder in `PATH` had it.
3. **Make a new process.** On Linux and Mac the shell calls `fork()`, which makes a copy of itself, and the copy calls `execve()` to replace itself with the program. The new process inherits the current folder and the environment variables, which is why activating a venv (which edits `PATH`) changes which `python3` runs.
4. **Wait and report.** The shell waits for the program to finish and stores its **exit code** in `$?`: 0 means success, anything else is an error. Scripts and CI systems decide what to do next from that number.

```mermaid
flowchart TD
    A[You press Enter] --> B[Shell expands ~, variables and wildcards]
    B --> C{Built-in command?}
    C -- yes --> D[Shell runs it itself, e.g. cd]
    C -- no --> E[Search each folder in PATH]
    E --> F[fork: copy the shell]
    F --> G[execve: become the program]
    G --> H[Program runs, exits with a code]
    H --> I[Shell stores the code in $?]
```

> **Real-life example:** A student activates a virtual environment in one terminal, then runs the project in a second terminal and gets "No module named pandas". The second terminal never had its `PATH` changed, so it found the system `python3`. `command -v python3` in each terminal shows the difference.

**Try it yourself.** Run these and explain the output.

```bash
echo "PATH has $(echo "$PATH" | tr ':' '\n' | wc -l) folders"
command -v ls
ls /no/such/folder; echo "exit code: $?"
true; echo "exit code: $?"
```

*(Answer: the first line counts the folders the shell searches. `command -v ls` prints where `ls` lives, usually /usr/bin/ls. Listing a missing folder fails with exit code 2 on GNU ls, and `true` always succeeds with 0.)*

**Research questions.** How do shells such as Bash, Zsh and fish differ in how they expand words, and why do those differences cause security bugs? How do container runtimes use the same fork and exec steps to start isolated processes?

---

## Build along

All code is in [`code/00-setup/`](../../../code/00-setup/). It holds two scripts that check every tool this manual uses. They only look: they never install, remove or change anything. Each tool gets one line, `OK` with its version, or `MISSING` with the exact install command for *your* system (they detect Ubuntu and Debian, Fedora, macOS, WSL and Windows).

On Linux, WSL or Mac:

```bash
$ cd ~/code/binary-to-llms/code/00-setup
$ bash check_setup.sh
From binary to LLMs: setup check
System: Ubuntu 24.04.5 LTS (package manager: apt)

  [ OK      ] git      git version 2.43.0
  [ OK      ] python3  Python 3.13.18
  [ OK      ] pip      pip 24.0
  [ OK      ] venv     python3 -m venv works
  [ OK      ] gcc      gcc (Ubuntu 13.3.0-6ubuntu2~24.04.2) 13.3.0
  [ OK      ] g++      g++ (Ubuntu 13.3.0-6ubuntu2~24.04.2) 13.3.0
  [ OK      ] make     GNU Make 4.3
  [ OK      ] gdb      GNU gdb (Ubuntu 15.1-1ubuntu1~24.04.1) 15.1
  [ OK      ] nasm     NASM version 2.16.01
  [ OK      ] node     v22.24.0
  [ MISSING ] code     install: sudo snap install code --classic  (or the .deb from the VS Code site)

Summary: 10 OK, 1 missing.
Run the install commands above, open a new terminal, and run this script again.
This script installed nothing.
```

That is a real run on a cloud Ubuntu machine with no editor installed. Your versions will differ. On Windows before WSL is ready, run `py check_setup.py` in PowerShell from the same folder: it checks Git, Python, Node.js, VS Code and WSL, and tells you to run `check_setup.sh` inside Ubuntu for the compilers.

Then finish your setup in five steps:

1. Run the checker. Install whatever it lists as missing. Run it again until everything says OK (Mac users: `gdb` and, for Lesson 4, `nasm` can stay as they are; see section 8).
2. Make `~/code`, and put this manual in `~/code/binary-to-llms`.
3. Make `~/code/hello-repo`, `git init` it, add a `.gitignore` with `.venv/` in it.
4. In it, make one tiny program per language and run each:

   ```bash
   echo 'print("hello from Python")' > hello.py && python3 hello.py
   printf '#include <stdio.h>\nint main(void) { printf("hello from C\\n"); return 0; }\n' > hello.c
   gcc -Wall -Wextra hello.c -o hello && ./hello
   echo 'console.log("hello from Node")' > hello.js && node hello.js
   ```

5. Commit the source files (not the compiled `hello`), then check with `git log --oneline`:

   ```bash
   echo "hello" >> .gitignore
   git add .gitignore hello.py hello.c hello.js
   git commit -m "Hello in three languages"
   ```

If all five work, your computer is ready for the rest of the manual.

## Key terms

- **Terminal / shell / prompt**, **bash / zsh / PowerShell**
- **Command / option / argument**, **tab completion**
- **Directory**, **root (`/`)**, **home (`~`)**, **current working directory**
- **Absolute path / relative path**, **`.` and `..`**
- **Redirect (`>`, `>>`)**, **pipe (`|`)**, **PATH**
- **Package manager** (`apt`, `dnf`, `brew`, `winget`), **`sudo`**
- **WSL2**, **Homebrew**, **Command Line Tools**, **Apple Silicon (ARM)**
- **Toolchain**: compiler, debugger, assembler, build tool
- **Virtual environment (venv)**, **`pip`**, **`requirements.txt`**
- **Repository**, **commit**, **staging area**, **`.gitignore`**, **branch `main`**
- **Error message**, **traceback**, **`file:line:column`**

## Check yourself

1. You are in `/home/sham/code/project`. What absolute path does each of these mean: `./src`, `../notes.txt`, `~/Downloads`?

<details><summary>Answer</summary>

`./src` is `/home/sham/code/project/src` (a folder inside where you are). `../notes.txt` is `/home/sham/code/notes.txt` (`..` goes up one level to `code`). `~/Downloads` is `/home/sham/Downloads`, because `~` is always your home folder, wherever you are.

</details>

2. What is the difference between the terminal and the shell? Which shell do you get by default on Fedora, and which on a new Mac?

<details><summary>Answer</summary>

The terminal is the window that shows text and passes your keys on. The shell is the program inside it that reads each command, runs it and prints the result. Fedora (like most Linux systems) starts **bash**; macOS has used **zsh** by default since 2019.

</details>

3. Why should you create a virtual environment instead of running `pip install` into the system Python? Give the commands to create and switch on a venv on Linux.

<details><summary>Answer</summary>

Different projects need different package versions, and the operating system's own tools depend on the system Python, so installing there causes version fights and can break the system (which is why many systems now refuse with `externally-managed-environment`). A venv gives each project its own private Python and packages. Create it with `python3 -m venv .venv` and switch it on with `source .venv/bin/activate`; `deactivate` switches it off.

</details>

4. gcc says `bad.c:3:5: error: expected ';' before 'return'`. Where do you look first, and what would you type into a search engine if you could not fix it?

<details><summary>Answer</summary>

Look at line 3, column 5, **and the end of line 2**: the compiler reports where it got confused, which is just after the real mistake (here a missing `;` at the end of line 2). Fix the first error before the others. To search, copy the stable part in quotes and add the tool name, for example `"expected ';' before" gcc`, leaving out your own file name and line numbers.

</details>

## Try this next

1. **Folder scavenger hunt.** In one command, make `~/practice/hunt/a/b/c` (hint: `mkdir -p`). Make a file in each level with `touch`. Move the deepest file up to `hunt` with `mv` using `..` paths only. Draw the tree on paper, then check with `ls -R ~/practice/hunt`. Finally delete the whole thing with `rm -ri ~/practice/hunt` and answer each question it asks.
2. **Make the shell yours.** Open `~/.bashrc` (Linux and WSL) or `~/.zshrc` (Mac) in VS Code with `code ~/.bashrc`, add the line `alias ll='ls -lah'` at the end, save, then run `source ~/.bashrc`. Now `ll` works. Use `type ll` to see what it really runs.
3. **Break it and get it back.** In `hello-repo`, delete every line of `hello.py` and save. Run `git status` and `git diff` and read what they say. Then bring the file back with `git restore hello.py`. Now you know why commits matter: nothing committed is ever really lost.

## Go deeper (MTech / PhD level)

- **The Linux Command Line** by William Shotts: a complete, free book that takes you from these 15 commands to writing real shell scripts, permissions, processes and regular expressions. https://linuxcommand.org
- **Pro Git** by Scott Chacon and Ben Straub: the standard Git book, free online; its "Git Internals" chapter shows how commits, trees and blobs are stored, which makes every Git command make sense. https://git-scm.com/book
- **The Missing Semester of Your CS Education** (MIT): short lectures on the shell, editors, Git, debugging and the command-line environment that most degree courses never teach. https://missing.csail.mit.edu
- **The UNIX Programming Environment** by Brian Kernighan and Rob Pike: the 1984 classic on the Unix way of thinking, small tools joined with pipes, from the people who built it.
- **Advanced Programming in the UNIX Environment** by W. Richard Stevens and Stephen Rago: what the shell is actually doing underneath, with files, processes, signals and terminals at the system-call level. Read it alongside Lesson 8 and the kernel track.

**Previous:** [README](../../reference/contents.md) · **Next:** [Lesson 1: Binary, the language of on and off](01-binary-the-language-of-on-and-off.md)
