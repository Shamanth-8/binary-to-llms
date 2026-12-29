#!/usr/bin/env bash
# check_setup.sh: checks that the tools this manual uses are installed.
# It only looks. It never installs, removes or changes anything.
# For each tool it prints OK (with the version) or MISSING (with the
# command that installs it on your system). It always exits with 0.
#
# Run it with:   bash check_setup.sh
#
# Works on Linux (Ubuntu, Debian, Fedora and relatives), Windows inside
# WSL2, and macOS. It is written for old bash versions too (macOS ships
# bash 3.2), so it avoids newer bash features.

# ---------- 1. Work out which system we are on ----------

os_name="unknown"      # what we print for the reader
pkg="unknown"          # apt, dnf, brew or unknown
is_wsl="no"
mac_tools="yes"        # on macOS: are the Command Line Tools installed?

case "$(uname -s)" in
  Darwin)
    os_name="macOS"
    pkg="brew"
    # On a fresh Mac, /usr/bin/git, gcc, make and python3 are "shims":
    # running them pops up an installer window. So we check for the
    # Command Line Tools first and do not run the shims if they are absent.
    if ! xcode-select -p >/dev/null 2>&1; then
      mac_tools="no"
    fi
    ;;
  Linux)
    os_name="Linux"
    if [ -r /etc/os-release ]; then
      # /etc/os-release holds lines like ID=fedora and ID_LIKE="rhel fedora"
      # shellcheck disable=SC1091
      id=$(. /etc/os-release && printf '%s' "${ID:-}")
      # shellcheck disable=SC1091
      id_like=$(. /etc/os-release && printf '%s' "${ID_LIKE:-}")
      # shellcheck disable=SC1091
      pretty=$(. /etc/os-release && printf '%s' "${PRETTY_NAME:-}")
      [ -n "$pretty" ] && os_name="$pretty"
      case " $id $id_like " in
        *" debian "*|*" ubuntu "*) pkg="apt" ;;
        *" fedora "*|*" rhel "*|*" centos "*) pkg="dnf" ;;
      esac
    fi
    if grep -qi microsoft /proc/version 2>/dev/null; then
      is_wsl="yes"
    fi
    ;;
esac

# ---------- 2. The install hint for each tool ----------

hint() {
  tool="$1"
  case "$pkg" in
    apt)
      case "$tool" in
        git)     echo "sudo apt install git" ;;
        python3) echo "sudo apt install python3" ;;
        pip)     echo "sudo apt install python3-pip" ;;
        venv)    echo "sudo apt install python3-venv" ;;
        gcc|g++|make) echo "sudo apt install build-essential" ;;
        gdb)     echo "sudo apt install gdb" ;;
        nasm)    echo "sudo apt install nasm" ;;
        node)    echo "sudo apt install nodejs npm" ;;
        code)
          if [ "$is_wsl" = "yes" ]; then
            echo "install VS Code on Windows, add the WSL extension, then reopen Ubuntu"
          else
            echo "sudo snap install code --classic  (or the .deb from the VS Code site)"
          fi ;;
      esac ;;
    dnf)
      case "$tool" in
        git)     echo "sudo dnf install git" ;;
        python3) echo "sudo dnf install python3" ;;
        pip)     echo "sudo dnf install python3-pip" ;;
        venv)    echo "sudo dnf install python3  (venv is part of Fedora's python3)" ;;
        gcc)     echo "sudo dnf install gcc" ;;
        g++)     echo "sudo dnf install gcc-c++" ;;
        make)    echo "sudo dnf install make" ;;
        gdb)     echo "sudo dnf install gdb" ;;
        nasm)    echo "sudo dnf install nasm" ;;
        node)    echo "sudo dnf install nodejs" ;;
        code)    echo "add Microsoft's VS Code repository (Lesson 0, section 6), then: sudo dnf install code" ;;
      esac ;;
    brew)
      case "$tool" in
        git|gcc|g++|make) echo "xcode-select --install  (Apple's Command Line Tools)" ;;
        python3) echo "brew install python" ;;
        pip|venv) echo "brew install python  (pip and venv come with it)" ;;
        gdb)
          if [ "$(uname -m)" = "arm64" ]; then
            echo "gdb does not run on Apple Silicon; use lldb (comes with xcode-select --install)"
          else
            echo "brew install gdb  (or use lldb from xcode-select --install)"
          fi ;;
        nasm)    echo "brew install nasm  (Lesson 4 still needs x86-64 Linux: use a VM or cloud machine)" ;;
        node)    echo "brew install node" ;;
        code)    echo "brew install --cask visual-studio-code, then in VS Code run 'Shell Command: Install code command in PATH'" ;;
      esac ;;
    *)
      echo "install '$tool' with your system's package manager" ;;
  esac
}

# ---------- 3. Helpers that print one line per tool ----------

ok_count=0
missing_count=0

ok() {      # ok NAME VERSION
  printf '  [ OK      ] %-8s %s\n' "$1" "$2"
  ok_count=$((ok_count + 1))
}

missing() { # missing NAME
  printf '  [ MISSING ] %-8s install: %s\n' "$1" "$(hint "$1")"
  missing_count=$((missing_count + 1))
}

# Is this a macOS shim that would open an installer if we ran it?
is_mac_shim() {
  [ "$pkg" = "brew" ] && [ "$mac_tools" = "no" ] && [ "$(command -v "$1")" = "/usr/bin/$1" ]
}

# check NAME COMMAND [VERSION-FLAG]
check() {
  name="$1"; cmd="$2"; flag="${3:---version}"
  if ! command -v "$cmd" >/dev/null 2>&1 || is_mac_shim "$cmd"; then
    missing "$name"
    return
  fi
  # First line of the version output, e.g. "git version 2.43.0".
  version=$("$cmd" "$flag" 2>&1 | head -n 1)
  ok "$name" "$version"
}

# ---------- 4. Run the checks ----------

echo "From binary to LLMs: setup check"
echo "System: $os_name (package manager: $pkg)"
[ "$is_wsl" = "yes" ] && echo "Running inside WSL (Windows Subsystem for Linux)"
if [ "$pkg" = "brew" ] && [ "$mac_tools" = "no" ]; then
  echo "Note: Apple's Command Line Tools are not installed yet: run xcode-select --install"
fi
if [ "$pkg" = "brew" ] && ! command -v brew >/dev/null 2>&1; then
  echo "Note: Homebrew is not installed yet (Lesson 0, section 8 shows how)"
fi
echo

check git git
check python3 python3

# pip and venv are parts of Python, so we ask Python itself about them.
if command -v python3 >/dev/null 2>&1 && ! is_mac_shim python3; then
  if pip_version=$(python3 -m pip --version 2>/dev/null); then
    ok pip "$(printf '%s' "$pip_version" | cut -d' ' -f1-2)"
  else
    missing pip
  fi
  # The only sure test for venv is to make one. We make it in a temporary
  # folder and delete it straight away. (We keep pip in it on purpose: on
  # Ubuntu without python3-venv, only the pip step fails.)
  tmp_dir=$(mktemp -d 2>/dev/null || mktemp -d -t setupcheck)
  if python3 -m venv "$tmp_dir/venv" >/dev/null 2>&1; then
    ok venv "python3 -m venv works"
  else
    missing venv
  fi
  rm -rf "$tmp_dir"
else
  missing pip
  missing venv
fi

check gcc gcc
check g++ g++
check make make
check gdb gdb
check nasm nasm -v
check node node
check code code

# ---------- 5. Summary ----------

echo
echo "Summary: $ok_count OK, $missing_count missing."
if [ "$missing_count" -eq 0 ]; then
  echo "Everything is ready. Go on to Lesson 1."
else
  echo "Run the install commands above, open a new terminal, and run this script again."
  echo "This script installed nothing."
fi
exit 0
