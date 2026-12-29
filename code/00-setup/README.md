# Code for Lesson 0: Setting up your computer

Two scripts that check every tool this manual uses. They only look: they **never install, remove or change anything**, and they always exit with 0. For each tool they print one line:

- `OK` and the tool's version, or
- `MISSING` and the exact install command for your system.

They detect Ubuntu and Debian (`apt`), Fedora and its relatives (`dnf`), macOS (`brew`), WSL, and plain Windows (`winget`, Python script only).

Tools checked: `git`, `python3`, `pip`, `venv`, `gcc`, `g++`, `make`, `gdb`, `nasm`, `node`, `code` (VS Code). On plain Windows the Python script checks `git`, Python, `pip`, `venv`, `node`, `code` and `wsl`, and tells you to run the bash script inside Ubuntu (WSL2) for the compilers.

## The files

| File | For | Run | What you should see |
|---|---|---|---|
| `check_setup.sh` | Linux, WSL, macOS | `bash check_setup.sh` | one `OK` or `MISSING` line per tool, then `Summary: N OK, M missing.` |
| `check_setup.py` | Windows (also works on Linux and macOS) | Windows: `py check_setup.py` · Linux and Mac: `python3 check_setup.py` | the same lines, plus a `wsl` line on Windows |

Run `bash check_setup.sh` rather than `./check_setup.sh`, so it works even if the file lost its "runnable" permission while being copied or unzipped.

## How they work

1. **Detect the system.** `uname -s` (bash) or `platform.system()` (Python) says Linux, Darwin (macOS) or Windows. On Linux they read `ID` and `ID_LIKE` from `/etc/os-release` to choose `apt` or `dnf`, and look for "microsoft" in `/proc/version` to spot WSL.
2. **Look for each tool** with `command -v` (bash) or `shutil.which` (Python), and if found, run it with `--version` (or `-v` for nasm) and print the first line.
3. **pip and venv** are checked through Python itself: `python3 -m pip --version`, and a real `python3 -m venv` made in a temporary folder that is deleted at once. Making one is the only sure test, because on Ubuntu without `python3-venv` the module exists but creating an environment fails.
4. **macOS safety:** on a Mac without Apple's Command Line Tools, `/usr/bin/git`, `gcc`, `make` and `python3` are stand-ins that pop up an installer window when run. So both scripts first ask `xcode-select -p`, and if the tools are absent they report those as MISSING without running them.
5. **Print a summary** and exit 0, whatever was found.

## What was tested

Tested on 28 December 2026 in a cloud machine running Ubuntu 24.04.5 (bash 5.2, Python 3.13):

- `bash check_setup.sh` and `python3 check_setup.py` on the real system: 10 OK, `code` MISSING (no VS Code there), exit code 0, about 5 seconds (most of it the venv test).
- A copy of each script pointed at a fake `/etc/os-release` with `ID=fedora`, and with `PATH` cut down so every tool is absent: the `dnf` hints (`gcc-c++`, `nodejs`, the VS Code repository note) print correctly, exit code 0.
- macOS simulated (fake `uname` printing Darwin and arm64, fake `xcode-select` that fails; for Python, `platform.system` patched to Darwin): the Command Line Tools note appears, the shims are not run, the Apple Silicon `gdb` and `nasm` notes print.
- Windows simulated for `check_setup.py` (`platform.system` patched to Windows): `winget` hints for VS Code, the `wsl` line and the WSL note for the compilers print.
- `shellcheck` 0.12.0: no warnings.

Not tested here: a real Mac, a real Windows machine or a real Fedora install (only simulated as above), and an installed VS Code, so the `code --version` line has not been seen in a real run.
