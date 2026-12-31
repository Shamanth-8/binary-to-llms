---
name: "Go"
year: 2009
by: "Robert Griesemer, Rob Pike and Ken Thompson at Google"
shelf: "Big general-purpose languages"
typing: "static, strong"
runs: "compiled to machine code"
files: ".go"
books: [G5, T9]
order: 13
---

A small, plain language for servers and cloud tools.

## What it is

Go was designed so a new team member could read any codebase within days. It has very few features, compiles in seconds to one file, and starts thousands of tasks at once with the word go.

> **Real-life example:** Docker and Kubernetes, the tools that run much of the cloud, are written in Go.

## A first taste

```go
package main

import "fmt"

func main() {
	done := make(chan string)
	go func() { done <- "Hello from another goroutine" }()
	fmt.Println(<-done)
}
```

To run it:

```bash
go run hello.go
```

## Good at

- Network servers and cloud tools
- Simple to read and quick to compile
- Easy concurrency

## Watch out for

- Error checks are repetitive
- Deliberately short on features

## Your path, from zero to master's level

This page is a complete course. You need no other page and no earlier knowledge. Read one lesson, type its code yourself, and answer each "Predict" question before you open the answer. Guessing first, even wrongly, is what makes it stick.

### Level 1: Beginner

#### Run your first program

1. Install Go from go.dev/dl.
2. Open a terminal and type `go version`. You should see a number.
3. Make a folder, go into it, and type `go mod init hello`. This creates `go.mod`, a small file with the name of your project.
4. Save this as `main.go`, then type `go run .` (the dot means "this folder").

```go
package main

import "fmt"

func main() {
	fmt.Println("Hello")
}
```
```text
Hello
```

Line by line: `package main` says that this is a program and not a library. `import "fmt"` brings in the tools for printing. The program starts at `func main()`. `fmt.Println` shows a line.

An unused variable or import is an error in Go, not a warning. It feels strict at first and keeps programs tidy.

In the lessons below, short pieces go inside `main`.

#### Values and names

`:=` makes a new variable and works out its type from the value. A plain `=` changes one that already exists.

> **Real-life example:** `:=` is buying a jar and writing its label. `=` is refilling the jar you have. What kind of thing goes in never changes.

```go
price := 40
name := "Asha"
rate := 0.18
total := price * 3
price = 99
var count int
fmt.Println(name, "pays", total, "count", count)
fmt.Println(7/2, 7/2.0, float64(price)*rate)
```
```text
Asha pays 120 count 0
3 3.5 17.82
```

`int` is a whole number, `float64` a decimal, `string` text, `bool` true or false. `var count int` gives no value, so it gets the **zero value**: 0 for numbers, `""` for text, `false` for bool. There are no leftovers from memory in Go.

Go never mixes number types by itself. That is why `price` had to be converted with `float64(price)`.

**Predict:** `total` was worked out before `price` became 99. What is `total` now? *(Answer: still 120. Instructions run once, from top to bottom.)*

#### Choices and loops

Go has one loop word, `for`, and it does everything.

```go
marks := []int{35, 72, 95}
for i, m := range marks {
	if m >= 90 {
		fmt.Println(i, m, "excellent")
	} else if m >= 50 {
		fmt.Println(i, m, "pass")
	} else {
		fmt.Println(i, m, "try again")
	}
}
for i := 3; i > 0; i-- {
	fmt.Print(i, " ")
}
coins := 10
for coins >= 4 {
	coins -= 4
}
fmt.Println("left", coins)
```
```text
0 35 try again
1 72 pass
2 95 excellent
3 2 1 left 2
```

`range` gives the position and the value. If you do not need the position, write `_` in its place. The second loop has start, test and step. The third has only a test and repeats while it is true.

**Predict:** test `m >= 50` first. What does 95 print? *(Answer: "pass". The first true branch wins.)*

#### Functions and errors

A function can return several values. Go uses this for errors: the last value says what went wrong, and `nil` means "nothing did".

```go
package main

import (
	"errors"
	"fmt"
)

func divide(a, b int) (int, error) {
	if b == 0 {
		return 0, errors.New("cannot divide by zero")
	}
	return a / b, nil
}

func main() {
	for _, b := range []int{2, 0} {
		answer, err := divide(10, b)
		if err != nil {
			fmt.Println("Problem:", err)
			continue
		}
		fmt.Println(answer)
	}
}
```
```text
5
Problem: cannot divide by zero
```

You will write `if err != nil` very often. It is the price for seeing every place where something can fail.

#### Slices and maps

A **slice** is a list that can grow. A **map** finds a value by its key.

```go
fruits := []string{"mango", "apple"}
fruits = append(fruits, "banana")
fmt.Println(fruits[0], len(fruits), fruits[1:])

stock := map[string]int{"mango": 12}
stock["apple"] = 0
amount, ok := stock["grape"]
fmt.Println(amount, ok, len(stock))
```
```text
mango 3 [apple banana]
0 false 2
```

Counting starts at 0. `fruits[1:]` means "from position 1 to the end". Reading a missing key gives the zero value, and the second result, usually called `ok`, tells you whether the key was there.

**Predict:** you write `append(fruits, "kiwi")` without `fruits =`. What happens? *(Answer: a compile error. `append` returns the new slice, and you must keep it.)*

**You are ready for level 2 when** you can write, without looking, a function that returns the largest number in a slice, and an error for an empty one.

#### Theory recap

Go is a small, simple language from Google for servers and tools. It compiles fast to a single file you can copy anywhere. Learn variables, functions, `if` and `for` (Go's only loop), slices and maps.

### Level 2: Confident

#### Structs, methods and pointers

A **struct** groups values. A **method** is a function that belongs to a type. The part before the name, `(a *Account)`, is the **receiver**.

```go
package main

import "fmt"

type Account struct {
	Owner   string
	balance int
}

func (a *Account) Deposit(amount int) { a.balance += amount }
func (a Account) Broken(amount int)   { a.balance += amount }

func main() {
	a := Account{Owner: "Asha"}
	a.Deposit(500)
	a.Broken(999)
	fmt.Println(a.Owner, a.balance)
}
```
```text
Asha 500
```

`*Account` means "the address of an Account", a **pointer**. With it, the method reaches the original. `Broken` got a copy, changed it and threw it away.

A name that starts with a capital letter can be seen from other packages. `balance` cannot.

#### Interfaces

An interface lists methods. Any type that has them fits, without saying so.

```go
package main

import "fmt"

type Shape interface{ Area() float64 }

type Square struct{ Side float64 }
type Circle struct{ R float64 }

func (s Square) Area() float64 { return s.Side * s.Side }
func (c Circle) Area() float64 { return 3.14 * c.R * c.R }

func main() {
	for _, s := range []Shape{Square{2}, Circle{1}} {
		fmt.Printf("%T %.2f\n", s, s.Area())
	}
}
```
```text
main.Square 4.00
main.Circle 3.14
```

> **Real-life example:** A wall socket does not ask which brand the lamp is. Anything with the right plug fits.

Keep interfaces small, and define them where they are **used**. `io.Reader` has one method, and files, network connections and compressed data all fit it.

#### Goroutines and channels

`go f()` starts `f` and does not wait for it. That is a **goroutine**, so light that a program can have a hundred thousand. A **channel** passes values between them.

> **Real-life example:** The shelf between kitchen and waiters. A cook puts a plate down, a waiter takes it, and neither needs to know the other.

```go
results := make(chan int)
for _, n := range []int{1, 2, 3} {
	go func() { results <- n * n }()
}
sum := 0
for range 3 {
	sum += <-results
}
fmt.Println(sum)
```
```text
14
```

`results <- x` sends, `<-results` receives. An ordinary channel makes the sender wait until someone receives. The three answers may come in any order, but their sum is always the same.

**Predict:** you receive four times instead of three. What happens? *(Answer: "fatal error: all goroutines are asleep - deadlock!" The fourth receive waits for a value that nobody will send.)*

#### Tests

Tests are built in. Put this in `math_test.go` and type `go test ./...`:

```go
func TestDivide(t *testing.T) {
	cases := []struct{ a, b, want int }{{10, 2, 5}, {9, 2, 4}, {0, 3, 0}}
	for _, c := range cases {
		got, err := divide(c.a, c.b)
		if err != nil || got != c.want {
			t.Errorf("divide(%d, %d) = %d, %v; want %d", c.a, c.b, got, err, c.want)
		}
	}
}
```

This table style is the custom in Go: a new case is one more line. `gofmt` settles all questions of layout.

#### Theory recap

Learn structs and methods, interfaces, error values (`if err != nil`), packages and modules, and the standard library for HTTP and JSON. `go fmt` formats every file the same way.

#### Another program to read

```go
package main

import (
	"fmt"
	"sort"
	"sync"
	"time"
)

func check(site string, results chan<- string, wg *sync.WaitGroup) {
	defer wg.Done()
	time.Sleep(50 * time.Millisecond) // pretend to call the site
	results <- fmt.Sprintf("%s: ok", site)
}

func main() {
	sites := []string{"bank", "shop", "news", "maps"}
	results := make(chan string, len(sites))
	var wg sync.WaitGroup
	start := time.Now()
	for _, s := range sites {
		wg.Add(1)
		go check(s, results, &wg) // each check runs in its own goroutine
	}
	wg.Wait()
	close(results)
	var lines []string
	for r := range results {
		lines = append(lines, r)
	}
	sort.Strings(lines)
	fmt.Println(lines)
	fmt.Printf("4 checks in about %d ms, not 200\n", time.Since(start).Round(50*time.Millisecond).Milliseconds())
}
```

**What you should see:** Four checks run at the same time in goroutines and report back through a channel, so they finish in about the time of one.

```text
[bank: ok maps: ok news: ok shop: ok]
4 checks in about 50 ms, not 200
```

### Level 3: Advanced

#### Slices share memory

A slice is three things: an address, a length and a capacity. Two slices can look at the same array.

```go
a := []int{1, 2, 3, 4}
b := a[:2]
b = append(b, 99)
fmt.Println(a)
c := append([]int(nil), a[:2]...)
c[0] = 7
fmt.Println(a[0], len(b), cap(b))
```
```text
[1 2 99 4]
1 3 4
```

`b` had room for more (capacity 4), so `append` wrote straight into `a`. When the room runs out, `append` moves to a new array and the sharing ends. Make a real copy, as with `c`, before you give a slice to code you do not control.

#### Races, and two ways to stop them

If two goroutines use one variable and one writes, the result is a **data race**. Run tests with `go test -race`, which reports races that really happen.

```go
var mu sync.Mutex
var wg sync.WaitGroup
count := 0
for range 1000 {
	wg.Add(1)
	go func() {
		defer wg.Done()
		mu.Lock()
		defer mu.Unlock()
		count++
	}()
}
wg.Wait()
fmt.Println(count)
```
```text
1000
```

`defer` runs a line when the function ends, whatever happens. A rule of thumb: use a mutex to guard data, and a channel to hand data over.

#### Stop cleanly

A goroutine that waits forever is a **leak**. Give each one a way to end. The usual way is a `context`, passed as the first argument.

```go
ctx, cancel := context.WithTimeout(context.Background(), 20*time.Millisecond)
defer cancel()
select {
case <-time.After(time.Second):
	fmt.Println("finished")
case <-ctx.Done():
	fmt.Println("gave up:", ctx.Err())
}
```
```text
gave up: context deadline exceeded
```

`select` waits for whichever comes first. A web server passes such a context to each request, so work stops when the visitor leaves.

#### Wrap errors, and measure

`fmt.Errorf("load config: %w", err)` adds a story to an error and keeps the original inside. `errors.Is(err, os.ErrNotExist)` looks through all layers.

Benchmarks are functions such as `func BenchmarkX(b *testing.B)`, run with `go test -bench . -benchmem`. For a running service, `net/http/pprof` shows where time and memory go. `go build -gcflags=-m` tells you which variables "escape" to the heap and cost the collector work.

#### Theory recap

Advanced Go: **goroutines** (very cheap threads) and **channels** for passing data between them, `select`, context for timeouts, testing and benchmarks, and building production web services.

### Level 4: Master's level

Here you stop asking "how do I use it?" and ask "why does it behave like this, and could it be different?"

#### From a paper to a keyword

In 1978 Tony Hoare described programs as separate processes that share nothing and meet to exchange values. That is **communicating sequential processes** (CSP). Go's unbuffered channel is that meeting: sender and receiver both arrive before either goes on. Go differs from the paper in one useful way: channels are values, so you can send a channel through a channel.

In CSP you can **prove** that a system never gets stuck. In Go you cannot in general, but researchers extract a simplified model from Go code and check that. Studies of real Go programs found that message passing causes many blocking bugs too, so channels are not safer by themselves. That is an unexpected result, and a good example of why to measure beliefs.

#### The scheduler

Go runs many goroutines (G) on few system threads (M), using one queue per processor slot (P). A P whose queue is empty **steals** half of another's. When a goroutine blocks in a system call, its P moves to another thread and goes on working. Since Go 1.14 a signal can interrupt a goroutine that calculates too long, so a tight loop no longer starves the others.

#### The collector

The collector works while your program runs, marking objects with three colours: white (not seen), grey (seen, its pointers not yet followed) and black (done). The danger is that the program hides a white object behind a black one. A **write barrier**, a little extra code at each pointer write, prevents it. Pauses stay very short. The price is processor time and extra memory, tuned with `GOGC` and `GOMEMLIMIT`. Go chose not to move objects, which keeps pointers simple and gives up fast allocation from one end.

#### What the memory model promises

A send on a channel happens before the matching receive completes. An unlock happens before the next lock. Without such an edge, one goroutine may never see another's write. Go's model, revised in 2022, follows the same lines as those of C++ and Java, but offers only the simplest kind of atomics on purpose.

#### Open questions to work on

- Which concurrency bugs could be found while compiling, with few false alarms?
- What do goroutine leaks look like in real services, and can the collector detect them?
- When does work stealing hurt, because the data is in another core's cache?

**A master's-size project:** Write a small work-stealing scheduler in Go and compare it with plain goroutines. Use three loads: many tiny tasks, few large ones, and tasks that create tasks. Predict the winner in each.

#### Theory recap

The Go scheduler and garbage collector, memory model, profiling with pprof, and designing large distributed systems in Go (see G5).

## Project: a link checker, step by step

You will build a tool that checks many web addresses at the same time and reports which are broken. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: one result.** What do you want to know about one address? Whether it works, the status number, and what went wrong if there was no answer.

<details><summary>Show step 1</summary>

```go
type Result struct {
	URL    string
	Status int
	Err    error
}
r := Result{URL: "https://example.com", Status: 200}
fmt.Println(r.Err == nil && r.Status < 400)
```
```text
true
```

Status numbers from 400 up mean trouble: 404 is "not found", 500 "the server failed".

</details>

**Step 2: make it testable.** A test should not depend on the internet. What if `check` receives the fetching function as an argument?

<details><summary>Show step 2</summary>

```go
fetch := func(url string) (int, error) {
	if strings.Contains(url, "missing") {
		return 404, nil
	}
	return 200, nil
}
for _, u := range []string{"/home", "/missing"} {
	status, err := fetch(u)
	fmt.Println(u, status, err)
}
```
```text
/home 200 <nil>
/missing 404 <nil>
```

</details>

**Step 3: many at once, but not too many.** A thousand requests at the same moment are rude and may get you blocked. Start a fixed number of workers that take addresses from one channel. Who closes which channel, and when?

<details><summary>Show the whole program</summary>

```go
package main

import (
	"errors"
	"fmt"
	"net/http"
	"os"
	"sort"
	"strings"
	"sync"
	"time"
)

type Result struct {
	URL    string
	Status int
	Err    error
}

func (r Result) OK() bool { return r.Err == nil && r.Status < 400 }

type Fetch func(url string) (int, error)

func CheckAll(urls []string, workers int, fetch Fetch) []Result {
	jobs := make(chan string)
	results := make(chan Result)
	var wg sync.WaitGroup
	for range workers {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for url := range jobs {
				status, err := fetch(url)
				results <- Result{url, status, err}
			}
		}()
	}
	go func() {
		for _, u := range urls {
			jobs <- u
		}
		close(jobs)
		wg.Wait()
		close(results)
	}()

	var all []Result
	for r := range results {
		all = append(all, r)
	}
	sort.Slice(all, func(i, j int) bool { return all[i].URL < all[j].URL })
	return all
}

func realFetch(url string) (int, error) {
	client := http.Client{Timeout: 10 * time.Second}
	resp, err := client.Get(url)
	if err != nil {
		return 0, err
	}
	defer resp.Body.Close()
	return resp.StatusCode, nil
}

func pretendFetch(url string) (int, error) {
	time.Sleep(10 * time.Millisecond)
	switch {
	case strings.Contains(url, "missing"):
		return 404, nil
	case strings.Contains(url, "down"):
		return 0, errors.New("no answer")
	}
	return 200, nil
}

func main() {
	urls, fetch := os.Args[1:], Fetch(realFetch)
	if len(urls) == 0 {
		urls, fetch = []string{"/home", "/missing", "/down", "/about"}, pretendFetch
	}
	broken := 0
	for _, r := range CheckAll(urls, 4, fetch) {
		switch {
		case r.OK():
			fmt.Println("ok    ", r.URL)
		case r.Err != nil:
			broken++
			fmt.Println("BROKEN", r.URL, r.Err)
		default:
			broken++
			fmt.Println("BROKEN", r.URL, r.Status)
		}
	}
	fmt.Println(broken, "broken")
}
```
```text
ok     /about
BROKEN /down no answer
ok     /home
BROKEN /missing 404
2 broken
```

Closing `jobs` ends the workers' loops. When all workers are done, nobody can send any more, and only then is `results` closed. Rule: the sending side closes.

Try it for real with `go run . https://go.dev https://go.dev/nothing-here`.

</details>

**Step 4: make it yours.**

1. Beginner: print how long each address took.
2. Confident: read the addresses from a file, and write a test with a pretend fetch.
3. Advanced: stop everything on Ctrl+C with `signal.NotifyContext`, and prove with a test that no goroutine is left.
4. Master's: allow at most two requests at a time to each site, and find the fastest fair order.

## Test yourself

```tutor
# Values and types -> values-and-names
? What is `7 / 2` in Go?
= 3
~ Both are whole numbers. What type is the answer?
! Whole number division drops the rest.
? `var s int` has no value given. What is in it?
= 0
~ Go has a rule for variables without a value.
! Every type has a zero value, and for numbers it is 0.
? `n` is an `int`. Why does `n * 1.5` fail to compile when `n := 3`?
* Go never converts number types by itself
- 1.5 is text
- `n` cannot change
~ Which type is `n`, and can it hold 1.5?
! Write `float64(n) * 1.5`.
# Errors -> functions-and-errors
? What does `err == nil` mean?
* Nothing went wrong
- The error is empty text
- The function was not called
~ What is returned in the last line of `divide`?
! `nil` is "no error".
? How many values may a Go function return?
* As many as it declares
- One
- At most two
~ `divide` returned more than one. Is there a stated limit?
! Several values are normal, usually a result and an error.
? Which verb in `fmt.Errorf` keeps the original error inside?
= %w
~ It stands for "wrap".
! With `%w`, `errors.Is` can still find the original.
# Slices and maps -> slices-and-maps
? `f := []int{4, 5, 6}`. What is `f[1:]`?
= [5 6] || [5, 6] || 5 6 || 5, 6
~ Which position does it start from, and what is there?
! From position 1 to the end.
? How do you learn whether a key is in a map?
* `v, ok := m[k]`
- `m[k] == nil`
- `m.has(k)`
~ A missing key gives the zero value. Is that enough to know?
! The second value says whether the key was there.
? What does this print?
| a := []int{1, 2, 3}
| b := a[:1]
| b = append(b, 9)
| fmt.Println(a[1])
= 9
~ Did `b` have room left? Whose memory is it?
! `b` shares the array of `a` and had capacity, so `append` wrote into it.
# Structs and interfaces -> structs-methods-and-pointers
? Why did `Broken` not change the balance?
| func (a Account) Broken(n int) { a.balance += n }
* It works on a copy
- `balance` starts with a small letter
- Methods cannot change fields
~ Is there a star before `Account`?
! Without a pointer receiver, the method gets a copy.
? How does a type say that it fits an interface?
* It does not: having the methods is enough
- With `implements`
- With an `import`
~ Think of the plug and the socket.
! Fitting is automatic in Go.
? Which name can other packages see?
* `Balance`
- `balance`
- `_balance`
~ Look at the first letter.
! A capital letter exports the name.
# Goroutines and channels -> goroutines-and-channels
? What does `go f()` do?
* It starts `f` and goes on at once
- It runs `f` and waits
- It runs `f` when the program ends
~ Does the next line wait?
! The goroutine runs beside the rest.
? An unbuffered channel, and nobody receives. What does the sender do?
* It waits
- It drops the value
- It fails with an error
~ Think of two people who must meet to hand something over.
! Sending ends only when someone receives.
? Who should close a channel?
* The side that sends
- The side that receives
- Both
~ What happens if someone sends on a closed channel?
! Sending on a closed channel panics, so only the sender knows when it is safe.
# Races and clean stops -> races-and-two-ways-to-stop-them
? Which option finds data races in tests?
= -race || go test -race || race
~ It is named after the bug.
! `go test -race` reports races that happen during the run.
? `go test -race` finds nothing. Is the program free of races?
* Not certain: it sees only what happened in this run
- Yes
- Only on one processor
~ Does it read the code or watch the run?
! Code that did not run was not checked.
? What is the usual way to tell a goroutine to stop?
* Cancel a `context` that it watches
- Kill it by its number
- Set it to `nil`
~ Can a goroutine be stopped from outside?
! It has to watch `ctx.Done()` and end by itself.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Communicating sequential processes](https://doi.org/10.1145/359576.359585) (Hoare, 1978). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [The Go programming language and environment](https://doi.org/10.1145/3488716) (Cox and others, 2022). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Effective Go](https://go.dev/doc/effective_go) (Go project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
