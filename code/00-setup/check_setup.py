"""check_setup.py: checks that the tools this manual uses are installed.

It only looks. It never installs, removes or changes anything.
For each tool it prints OK (with the version) or MISSING (with the command
that installs it on your system). It always exits with 0.

This is the same check as check_setup.sh, written in Python so that it also
runs on plain Windows, where bash may not exist yet:

    Windows:        py check_setup.py      (or: python check_setup.py)
    Linux / macOS:  python3 check_setup.py

On Windows, the C, C++, gdb and nasm parts of this manual are meant to run
inside WSL2 with Ubuntu (Lesson 0, section 7). So on Windows this script
checks the Windows-side tools (Git, Python, Node.js, VS Code, WSL) and tells
you to run check_setup.sh inside Ubuntu for the rest.

Needs Python 3.8 or newer. Uses only the standard library.
"""

import platform
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


# ---------- 1. Work out which system we are on ----------

def read_os_release():
    """Return the key=value pairs of /etc/os-release as a dict (Linux only)."""
    info = {}
    path = Path("/etc/os-release")
    if path.is_file():
        for line in path.read_text(errors="replace").splitlines():
            if "=" in line and not line.startswith("#"):
                key, value = line.split("=", 1)
                info[key] = value.strip().strip('"')
    return info


def detect_system():
    """Return (name for printing, package manager, is_wsl)."""
    system = platform.system()
    if system == "Windows":
        return "Windows " + platform.release(), "winget", False
    if system == "Darwin":
        return "macOS " + platform.mac_ver()[0], "brew", False
    if system == "Linux":
        info = read_os_release()
        words = (info.get("ID", "") + " " + info.get("ID_LIKE", "")).split()
        if "debian" in words or "ubuntu" in words:
            pkg = "apt"
        elif "fedora" in words or "rhel" in words or "centos" in words:
            pkg = "dnf"
        else:
            pkg = "unknown"
        try:
            is_wsl = "microsoft" in Path("/proc/version").read_text().lower()
        except OSError:
            is_wsl = False
        return info.get("PRETTY_NAME", "Linux"), pkg, is_wsl
    return system or "unknown", "unknown", False


OS_NAME, PKG, IS_WSL = detect_system()
IS_ARM_MAC = PKG == "brew" and platform.machine() == "arm64"

WSL_ONLY = "use WSL2: these run inside Ubuntu (Lesson 0, section 7), then run check_setup.sh there"

# ---------- 2. The install hint for each tool ----------

HINTS = {
    "apt": {
        "git": "sudo apt install git",
        "python3": "sudo apt install python3",
        "pip": "sudo apt install python3-pip",
        "venv": "sudo apt install python3-venv",
        "gcc": "sudo apt install build-essential",
        "g++": "sudo apt install build-essential",
        "make": "sudo apt install build-essential",
        "gdb": "sudo apt install gdb",
        "nasm": "sudo apt install nasm",
        "node": "sudo apt install nodejs npm",
        "code": ("install VS Code on Windows, add the WSL extension, then reopen Ubuntu"
                 if IS_WSL else
                 "sudo snap install code --classic  (or the .deb from the VS Code site)"),
    },
    "dnf": {
        "git": "sudo dnf install git",
        "python3": "sudo dnf install python3",
        "pip": "sudo dnf install python3-pip",
        "venv": "sudo dnf install python3  (venv is part of Fedora's python3)",
        "gcc": "sudo dnf install gcc",
        "g++": "sudo dnf install gcc-c++",
        "make": "sudo dnf install make",
        "gdb": "sudo dnf install gdb",
        "nasm": "sudo dnf install nasm",
        "node": "sudo dnf install nodejs",
        "code": "add Microsoft's VS Code repository (Lesson 0, section 6), then: sudo dnf install code",
    },
    "brew": {
        "git": "xcode-select --install  (Apple's Command Line Tools)",
        "python3": "brew install python",
        "pip": "brew install python  (pip and venv come with it)",
        "venv": "brew install python  (pip and venv come with it)",
        "gcc": "xcode-select --install  (Apple's Command Line Tools)",
        "g++": "xcode-select --install  (Apple's Command Line Tools)",
        "make": "xcode-select --install  (Apple's Command Line Tools)",
        "gdb": ("gdb does not run on Apple Silicon; use lldb (comes with xcode-select --install)"
                if IS_ARM_MAC else
                "brew install gdb  (or use lldb from xcode-select --install)"),
        "nasm": "brew install nasm  (Lesson 4 still needs x86-64 Linux: use a VM or cloud machine)",
        "node": "brew install node",
        "code": ("brew install --cask visual-studio-code, then in VS Code run "
                 "'Shell Command: Install code command in PATH'"),
    },
    "winget": {
        "git": "winget install --id Git.Git -e",
        "python3": "winget install --id Python.Python.3.12 -e",
        "pip": "reinstall Python from python.org and keep 'pip' ticked",
        "venv": "reinstall Python from python.org (venv is part of it)",
        "node": "winget install --id OpenJS.NodeJS.LTS -e",
        "code": "winget install --id Microsoft.VisualStudioCode -e",
        "wsl": "open PowerShell as Administrator and run: wsl --install  (then restart)",
        "gcc": WSL_ONLY, "g++": WSL_ONLY, "make": WSL_ONLY,
        "gdb": WSL_ONLY, "nasm": WSL_ONLY,
    },
}


def hint(tool):
    return HINTS.get(PKG, {}).get(tool, "install '%s' with your system's package manager" % tool)


# ---------- 3. Helpers ----------

results = {"ok": 0, "missing": 0}


def ok(name, version):
    print("  [ OK      ] %-8s %s" % (name, version))
    results["ok"] += 1


def missing(name):
    print("  [ MISSING ] %-8s install: %s" % (name, hint(name)))
    results["missing"] += 1


def first_line(cmd):
    """Run a command and return the first line it prints, or None if it fails."""
    try:
        done = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                              universal_newlines=True, errors="replace", timeout=30)
    except (OSError, subprocess.SubprocessError):
        return None
    if done.returncode != 0:
        return None
    lines = done.stdout.replace("\x00", "").strip().splitlines()
    return lines[0].strip() if lines else ""


def mac_tools_installed():
    """On a fresh Mac, /usr/bin/git, gcc, make and python3 are shims that pop up
    an installer when run, so we must not run them before the Command Line Tools exist."""
    return first_line(["xcode-select", "-p"]) is not None


MAC_NO_TOOLS = PKG == "brew" and not mac_tools_installed()


def check(name, command, flag="--version"):
    path = shutil.which(command)
    if path is None or (MAC_NO_TOOLS and path == "/usr/bin/" + command):
        missing(name)
        return
    version = first_line([path, flag])
    if version is None:
        missing(name)
    else:
        ok(name, version)


def check_pip_and_venv():
    # This script is itself running in Python, so we ask this Python.
    pip_line = first_line([sys.executable, "-m", "pip", "--version"])
    if pip_line and pip_line.startswith("pip"):
        ok("pip", " ".join(pip_line.split()[:2]))
    else:
        missing("pip")
    # The only sure test for venv is to make one, in a temporary folder that
    # is deleted straight away. pip stays in on purpose: on Ubuntu without
    # python3-venv, only the pip step fails.
    with tempfile.TemporaryDirectory() as tmp:
        try:
            done = subprocess.run([sys.executable, "-m", "venv", str(Path(tmp) / "venv")],
                                  stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                                  timeout=120)
            works = done.returncode == 0
        except (OSError, subprocess.SubprocessError):
            works = False
    if works:
        ok("venv", "python -m venv works")
    else:
        missing("venv")


# ---------- 4. Run the checks ----------

def main():
    print("From binary to LLMs: setup check (Python version)")
    print("System: %s (package manager: %s)" % (OS_NAME, PKG))
    if IS_WSL:
        print("Running inside WSL (Windows Subsystem for Linux)")
    if MAC_NO_TOOLS:
        print("Note: Apple's Command Line Tools are not installed yet: run xcode-select --install")
    print()

    check("git", "git")
    py_version = "Python %d.%d.%d" % sys.version_info[:3]
    if sys.version_info < (3, 9):
        py_version += "  (old: this manual expects 3.9 or newer)"
    ok("python3", py_version)
    check_pip_and_venv()

    if PKG == "winget":
        check("node", "node")
        check("code", "code")
        # wsl.exe exists on most Windows 10 and 11 machines even before WSL is
        # set up, so we ask it for its status instead of only looking for it.
        status = first_line(["wsl", "--status"]) if shutil.which("wsl") else None
        if status is None:
            missing("wsl")
        else:
            ok("wsl", "wsl.exe answers (run 'wsl -l -v' to see your distros)")
        print()
        print("  gcc, g++, make, gdb and nasm: " + WSL_ONLY)
    else:
        check("gcc", "gcc")
        check("g++", "g++")
        check("make", "make")
        check("gdb", "gdb")
        check("nasm", "nasm", "-v")
        check("node", "node")
        check("code", "code")

    print()
    print("Summary: %d OK, %d missing." % (results["ok"], results["missing"]))
    if results["missing"] == 0:
        print("Everything is ready. Go on to Lesson 1.")
    else:
        print("Run the install commands above, open a new terminal, and run this script again.")
        print("This script installed nothing.")
    return 0


if __name__ == "__main__":
    main()
    sys.exit(0)
