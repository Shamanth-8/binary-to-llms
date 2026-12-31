---
name: "Bash and shell"
year: 1989
by: "Brian Fox, following Stephen Bourne's shell"
shelf: "Everyday scripting"
typing: "untyped, all text"
runs: "interpreted"
files: ".sh"
books: [M0, T9]
order: 30
---

The language you type into a terminal, saved in a file.

## What it is

A shell starts other programs and connects them. Bash scripts save those commands so that a job can be repeated. The pipe symbol sends the output of one program straight into the next.

> **Real-life example:** Automatic backups, server setup and app releases are very often a shell script.

## A first taste

```bash
#!/usr/bin/env bash
set -euo pipefail

for title in "Binary" "Logic" "Bash"; do
  echo "On the shelf: $title"
done | sort
```

To run it:

```bash
bash hello.sh
```

## Good at

- Gluing programs together
- Automating a server
- Already there on Linux and Mac

## Watch out for

- Spaces and quotes cause surprises
- Hard to manage beyond a hundred lines

## Your path, from zero to master's level

This page is a complete course. You need no other page and no earlier knowledge. Read one lesson, type its commands yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### Open a shell

A **shell** is a program that reads a line you type, runs it and shows the result. Bash is the most common one. The window it lives in is the **terminal**.

- Linux: open "Terminal".
- Mac: open "Terminal" and type `bash`. The Mac's own Bash is an old version, so a few level 2 and 3 examples need a newer one from Homebrew (`brew install bash`).
- Windows: open PowerShell, type `wsl --install`, restart, and open "Ubuntu".

```bash
echo "Hello"
```
```text
Hello
```

The first word is the command. The rest are its **arguments**, separated by spaces. `echo` repeats what it is given.

#### Find your way around

Files live in folders, folders in folders. You are always "in" one of them.

| Command | What it does |
|---|---|
| `pwd` | shows where you are |
| `ls` | lists what is here (`ls -l` with details) |
| `cd photos` | goes into the folder `photos` |
| `cd ..` | goes one folder up |
| `cat notes.txt` | shows a file |
| `man ls` | explains a command (`q` leaves) |

Press Tab to complete a name, the up arrow for earlier commands, and Ctrl+C to stop something.

```bash
mkdir -p shop/old
cd shop
echo "pen 10" > prices.txt
cp prices.txt old/
ls
cat old/prices.txt
```
```text
old
prices.txt
pen 10
```

`mkdir` makes a folder, `cp` copies, `mv` moves or renames, and `rm notes.txt` deletes a file. `>` sends output into a file and replaces what was there. `>>` adds to the end.

> **Warning:** Deleting in a terminal is final. There is no bin to take things back from. Look with `ls` before you delete, and never paste a command that you do not understand.

#### Names for values

```bash
name="Asha"
count=3
echo "$name has $count books and $((count * 2)) pens"
today=$(date +%Y)
echo "${#today} digits"
```
```text
Asha has 3 books and 6 pens
4 digits
```

No spaces around `=`. The `$` fetches the value. `$(( ))` calculates with whole numbers, and `$( )` runs a command and puts its output there. `${#today}` is the length of the text.

**Predict:** what does `name = "Asha"` do, with spaces? *(Answer: "name: command not found". The shell takes the first word as a command, and `=` as its first argument.)*

#### Connect commands with pipes

This is the great idea of the shell. `|` sends the output of one command into the next.

> **Real-life example:** A conveyor belt in a factory. Each worker does one simple thing and passes the piece on.

```bash
printf '%s\n' tea milk tea bread tea milk | sort | uniq -c | sort -rn | head -n 2
```
```text
      3 tea
      2 milk
```

Step by step: `printf` prints one word per line, `sort` puts equal ones together, `uniq -c` counts neighbours that are equal, `sort -rn` sorts by number with the largest first, and `head -n 2` keeps two lines. Build such a line piece by piece, and look at the result after each step.

**Predict:** what happens without the first `sort`? *(Answer: `uniq` only merges neighbours, so tea would show up several times, each with a count of 1.)*

#### Your first script

Save commands in a file, and you can repeat them. Put this in `hello.sh` and run `bash hello.sh`, then `bash hello.sh Ravi`:

```bash
#!/usr/bin/env bash
echo "Hi ${1:-friend}, you gave $# arguments"
```
```text
Hi friend, you gave 0 arguments
```

`$1` is the first argument, `$#` how many there are. `${1:-friend}` means "or friend, if there is none".

**You are ready for level 2 when** you can write, without looking, a pipeline that shows the five largest files in a folder.

### Level 2: Confident

#### Quote every variable

This is the most important habit in the shell. Without quotes, the value is **split at spaces**, and `*` in it is replaced by file names.

```bash
count() { echo "$# arguments"; }
file="my holiday.jpg"
count $file
count "$file"
```
```text
2 arguments
1 arguments
```

Without quotes, a command would look for two files, `my` and `holiday.jpg`. Double quotes keep the value whole and still fetch variables. Single quotes switch everything off: `'$file'` is just those five characters.

**Predict:** `dir` is empty by accident, and a script runs `ls "$dir"/*`. Which folder is listed? *(Answer: the top of the whole disk, because the shell sees only `/*`. With `ls` that is harmless. In a script that deletes, the same slip has wiped entire computers. Write `"${dir:?}"`, which stops with an error if `dir` is empty.)*

#### Tests and loops

Every command ends with a number, its **exit status**. 0 means success and anything else is a failure. `if` looks at that number.

```bash
for f in report.txt notes.md; do
  if [[ $f == *.txt ]]; then
    echo "$f is text"
  else
    echo "$f is something else"
  fi
done
grep -q "lamp" <<< "pen and paper"
echo "status $?"
n=3
while (( n > 0 )); do printf '%s ' "$n"; n=$((n - 1)); done
echo go
```
```text
report.txt is text
notes.md is something else
status 1
3 2 1 go
```

`[[ ]]` tests text and files: `-f` is a file, `-d` a folder, `-z` empty. `(( ))` tests numbers. `<<<` hands a text to a command as its input. `$?` is the exit status of the last command: `grep` found no lamp, so it reports 1.

To walk through files, use `for f in *.txt`. Never loop over the output of `ls`: names with spaces fall apart.

#### Where output goes

Every program has two outputs: number 1 for results and number 2 for messages. That keeps errors out of your data.

```bash
work() { echo "result"; echo "warning" >&2; }
work 2> messages.txt
cat messages.txt
work > /dev/null 2>&1
echo done
```
```text
result
warning
done
```

`2>` catches the messages. `/dev/null` throws everything away. `2>&1` means "send 2 to wherever 1 goes now", so its place in the line matters.

#### Read a file line by line

```bash
printf 'pen,10\nlamp,900\n' > prices.csv
total=0
while IFS=, read -r name price; do
  total=$((total + price))
  echo "$name costs $price"
done < prices.csv
echo "total $total"
```
```text
pen costs 10
lamp costs 900
total 910
```

`IFS=,` splits at commas, and `-r` leaves backslashes alone.

**Predict:** you write `cat prices.csv | while ...` instead. What is `total` after the loop? *(Answer: 0. Each part of a pipe runs in a copy of the shell, and the copy's variables vanish with it.)*

### Level 3: Advanced

#### Fail loudly, clean up always

Normally a script carries on after an error. This opening makes it careful:

```bash
#!/usr/bin/env bash
set -euo pipefail
tmp=$(mktemp)
trap 'rm -- "$tmp"; echo "cleaned up"' EXIT
echo "data" > "$tmp"
cat "$tmp"
```
```text
data
cleaned up
```

`mktemp` makes a new empty file with a name nobody else uses. `-e` stops at an error, `-u` treats an unset variable as an error, and `pipefail` lets a pipe fail if any part fails. `trap ... EXIT` runs at the end, also after an error. Clean up only what your script made itself, by its exact name.

Know the holes in `-e`. It is ignored inside an `if` test, and in every function called from there. `local x=$(false)` also hides the failure, because `local` itself succeeded: write `local x; x=$(false)`.

#### Arrays

Use an array whenever you have a list, above all a list of arguments.

```bash
files=("my notes.txt" "plan.txt")
files+=("to do.txt")
printf '<%s> ' "${files[@]}"
echo "${#files[@]}"
```
```text
<my notes.txt> <plan.txt> <to do.txt> 3
```

`"${files[@]}"`, with the quotes, gives each item whole.

#### Do several things at once

```bash
job() { sleep "0.$1"; echo "job $1 done"; }
job 5 & a=$!
job 1 & b=$!
wait "$a" "$b"
echo "all finished"
```
```text
job 1 done
job 5 done
all finished
```

`&` starts a command in the background, and `$!` is its number. `wait` with a number also gives you that job's exit status. For many files, `find . -name '*.png' -print0 | xargs -0 -P 4 -n 1 optipng` runs four at a time. `-print0` and `-0` keep strange file names whole.

#### Check your scripts

Run **ShellCheck** on every script: it knows hundreds of traps. `bash -n script.sh` checks the grammar, and `bash -x script.sh` shows each command as it runs. The tool Bats lets you write tests. And know when to stop: with nested data, or above about a hundred lines, move to Python or Go.

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### Small programs, one agreement

The 1974 Unix paper describes a system in which a file, a keyboard and a program's output all look the same: a stream of bytes. So any program can feed any other. A pipe is a small buffer in the kernel. If the reader is slow, the writer is paused, and all parts run at the same time. That is why `yes | head -n 1` ends at once: `head` leaves, and `yes` gets a signal at its next write.

The price is that text has no agreed structure, so every program cuts it up again by guesswork. PowerShell and Nushell pass objects instead. Think about what each choice gains and loses.

#### What does a script mean?

For decades the shell's meaning was defined by prose and by what the programs did. **Word expansion** is the hard part: `$x` is first replaced, then split, then matched with file names, in an order that depends on quotes and on settings. Greenberg and Blatt wrote this down as an executable semantics (Smoosh, on the reading list), which can run the tests of real shells. In doing so they found bugs in shells and unclear points in the standard. With an exact meaning, tools can start to **prove** things about scripts.

#### Pipelines that run in parallel by themselves

`grep` can be cut into pieces: search each part and join the results. `sort` can too, if you merge at the end. `head` cannot. Systems such as PaSh use notes about each command to split a pipeline safely over many cores. The notes are the difficult part: commands have options that change everything, and nobody can annotate them all. Learning them by testing the command as a closed box is one idea being tried.

#### Open questions to work on

- Can a tool say **before** a script runs which files it might delete?
- Which errors does `set -e` miss in real scripts, and how often?
- How do we make installation scripts safe to run twice?

**A master's-size project:** Collect fifty public scripts, find their most common mistakes and measure how many a checker finds. Label a sample by hand, with a second person, before you run any tool. Report both false alarms and misses.

## Project: a backup you can trust, step by step

You will write a script that saves a folder and proves that the copy is good. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: make one archive.** `tar -czf backup.tar.gz -C folder .` packs a folder into one file. Test it on a small folder that you can lose. How do you see what is inside?

<details><summary>Show step 1</summary>

```bash
mkdir -p notes && echo "buy tea" > notes/list.txt
tar -czf backup.tar.gz -C notes .
tar -tzf backup.tar.gz | grep txt
```
```text
./list.txt
```

`-c` creates, `-t` lists, `-x` extracts. `-z` compresses and `-f` names the file. `-C` goes into the folder first.

</details>

**Step 2: what can go wrong?** Make a list before you go on. The folder does not exist, the disk is full halfway, two backups start in the same second. For "full halfway", think about this: when should the file get its final name?

**Step 3: prove that the copy is good.** A backup that was never read back is only a hope. `tar -xzOf archive ./name` prints one file from the archive without writing it to disk. How do you compare every file with the original?

<details><summary>Show step 3</summary>

```bash
mkdir -p notes && echo "buy tea" > "notes/to do.txt" && echo "call Ravi" > notes/calls.txt
tar -czf backup.tar.gz -C notes .
echo "changed later" >> notes/calls.txt
while IFS= read -r -d '' name; do
  if tar -xzOf backup.tar.gz "$name" | cmp -s - "notes/$name"; then
    echo "same    $name"
  else
    echo "differs $name"
  fi
done < <(cd notes && find . -type f -print0 | sort -z)
```
```text
differs ./calls.txt
same    ./to do.txt
```

`cmp` compares byte by byte. `-print0` and `read -d ''` keep names with spaces, and even line breaks, whole. `< <(...)` feeds the loop without a pipe, so its variables survive.

</details>

**Step 4: the whole script.**

<details><summary>Show the whole script</summary>

```bash
#!/usr/bin/env bash
# use: backup.sh FOLDER TARGET
set -euo pipefail

die() { echo "backup: $*" >&2; exit 1; }

check() {  # compare every file in the folder with the archive
  local source=$1 archive=$2 name n=0
  while IFS= read -r -d '' name; do
    tar -xzOf "$archive" "$name" | cmp -s - "$source/$name" || die "$name differs from the original"
    n=$((n + 1))
  done < <(cd -- "$source" && find . -type f -print0)
  echo "$n files checked"
}

backup() {
  local source=$1 target=$2 stamp part final
  [[ -d $source ]] || die "no such folder: $source"
  mkdir -p -- "$target"
  stamp=$(date +%Y%m%d-%H%M%S)-$$-$RANDOM
  part="$target/.part-$stamp"
  final="$target/backup-$stamp.tar.gz"
  tar -czf "$part" -C "$source" .
  check "$source" "$part"
  mv -- "$part" "$final"
}

if (( $# == 2 )); then
  backup "$1" "$2"
else  # a demo in the current folder
  mkdir -p "my notes/work"
  echo "buy tea" > "my notes/to do.txt"
  echo "finish report" > "my notes/work/list.txt"
  backup "my notes" copies
  echo "and milk" >> "my notes/to do.txt"
  backup "my notes" copies
  ls copies | wc -l | tr -d ' '
  (backup nothing copies) 2>&1 || true
fi
```
```text
2 files checked
2 files checked
2
backup: no such folder: nothing
```

The archive is written under a hidden name, checked, and only then renamed. Renaming within one disk happens in one step, so a file called `backup-...` is always complete.

</details>

**Step 5: make it yours.**

1. Beginner: print the size of the new backup with `du -h`.
2. Confident: run it every night with `crontab -e`, and write the output to a log file. Then add a command that **lists** backups older than 30 days, and delete them by hand after a look.
3. Advanced: stop two runs at the same time with `flock`, and write three Bats tests.
4. Master's: copy only what changed (`rsync --link-dest`). Stop the script at a hundred random moments, and show that no broken backup is ever visible.

## Test yourself

```tutor
# Moving around -> find-your-way-around
? Which command goes one folder up?
= cd ..
~ Two dots stand for the folder above.
! `cd ..` moves you up. `pwd` shows where you are.
? What does `>` do to a file that already has content?
* It replaces the content
- It adds to the end
- It asks first
~ There is a second form with two signs. What would that one be for?
! `>` starts again from empty, `>>` adds.
? How do you get back a file that you deleted in the terminal?
* You do not, unless you have a backup
- From the bin
- With the up arrow
~ Does the terminal use the desktop's bin?
! Deleting there is final. Look with `ls` first.
# Values -> names-for-values
? What does `x = 5` do?
* It looks for a command called `x`
- It stores 5 in `x`
- It compares `x` with 5
~ What is the first word of a line?
! Spaces separate words, so write `x=5`.
? What does `echo $((7 / 2))` print?
= 3
~ Which numbers can the shell calculate with?
! Whole numbers only.
? `word="shell"`. What does `echo ${#word}` print?
= 5
~ The `#` inside the brackets asks how long it is.
! Five letters.
# Pipes -> connect-commands-with-pipes
? Which sign sends output into the next command?
= | || pipe
~ It looks like a standing line.
! A pipe connects output to input.
? Why does `sort` stand before `uniq`?
* `uniq` only merges equal neighbours
- `uniq` needs numbers
- `sort` removes empty lines
~ What does `uniq` compare each line with?
! It looks only at the line before.
? After `cat f | while read -r l; do n=$((n+1)); done`, why is `n` unchanged?
* The loop ran in a copy of the shell
- `read` resets `n`
- `n` is text
~ Where does each part of a pipe run?
! In a subshell. Use `done < f`.
# Quoting -> quote-every-variable
? `f="a b"`. How many arguments does `ls $f` pass?
= 2 || two
~ What happens to a value without quotes?
! It is split at the space.
? What does `echo '$HOME'` print?
= $HOME
~ Which kind of quotes are these?
! Single quotes switch off all special signs.
? What does `"${dir:?}"` do if `dir` is empty?
* It stops with an error
- It uses the current folder
- It uses `?`
~ Would you want a script to go on with an empty folder name?
! The script stops before the command runs with a wrong path.
# Tests and output -> tests-and-loops
? Which exit status means success?
= 0 || zero
~ There is one way to succeed and many to fail.
! 0 is success, 1 to 255 are failures.
? Where do error messages normally go?
* Output number 2
- Output number 1
- A log file
~ Why does `2>` exist?
! Messages use 2, so data on 1 stays clean.
? How should you loop over all text files?
* `for f in *.txt`
- `for f in $(ls *.txt)`
- `for f in "*.txt"`
~ Which one survives a name with a space, and is still expanded?
! The pattern gives whole names. Quotes would switch the pattern off.
# Robust scripts -> fail-loudly-clean-up-always
? Which option treats an unset variable as an error?
= -u || set -u || u || nounset
~ It is the first letter of "unset".
! `set -u` stops at the misspelt name.
? When does a `trap '...' EXIT` run its command?
* When the script ends, also after an error
- At once
- Only when all went well
~ Why would you want to clean up after a failure too?
! It runs at the end in both cases. Only a forced kill cannot be caught.
? Why write a backup under a temporary name first?
* The final name then always means a complete file
- It is faster
- It saves space
~ What would another program see if the disk filled up halfway?
! Renaming on one disk is a single step, so nobody sees half a file.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The UNIX time-sharing system](https://doi.org/10.1145/361011.361061) (Ritchie and others, 1974). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Executable formal semantics for the POSIX shell](https://doi.org/10.1145/3371111) (Greenberg and others, 2020). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Bash manual](https://www.gnu.org/software/bash/manual/) (GNU project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
