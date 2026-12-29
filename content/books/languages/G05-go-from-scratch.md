# Guide G5: Go from scratch

**For:** anyone who wants the language behind Docker, Kubernetes and much of the cloud, and a simple way into concurrent servers · **Before this:** [Lesson 5: C from scratch](../main-path/05-c-from-scratch.md) (pointers and memory), [Lesson 10: The internet and the web](../main-path/10-the-internet-and-the-web.md) (HTTP), [Lesson 12: Choosing a language](../main-path/12-choosing-a-language.md) · **Time to read:** about 65 minutes, plus an evening of building

## What you'll learn

- Why three famous engineers at Google designed a deliberately small language
- The Go toolchain, packages and modules
- Types, zero values, slices and maps (with memory pictures)
- Structs, methods and interfaces that need no `implements`
- Errors as values, and `defer`
- **Goroutines and channels**, `select`, `sync.WaitGroup`, `Mutex` and `context`
- Generics (added in 2022)
- Building web servers with the standard library's `net/http`, and testing with `go test`
- Build along: a concurrent URL-status checker and a JSON REST API, both with tests

---

## 1. How this field got here

In **2007** at **Google**, three engineers started sketching a new language: **Robert Griesemer** (who had worked on the V8 JavaScript engine and Java's HotSpot VM), **Rob Pike** (Unix at Bell Labs, co-creator of UTF-8) and **Ken Thompson** (co-creator of Unix and of B, the language C grew from, Lesson 5). The often-told story is that they began while waiting for a large C++ program to compile.

Their problems were Google's: huge C++ codebases that took ages to build, thousands of engineers reading each other's code, servers handling many network requests at once, and machines with many CPU cores that C++ and Java made hard to use safely. Their answer was a language that is:

- **Small**: about 25 keywords, one loop (`for`), one obvious way to do most things
- **Fast to compile**, to a single native binary with no dependencies
- **Garbage collected**, so no `malloc`/`free` and no use-after-free
- **Concurrent by design**, with goroutines and channels built in

| Year | Milestone |
|---|---|
| 2007 | Design starts at Google |
| 2009 | Announced as open source (November); the gopher mascot is drawn by Renée French |
| **2012** | **Go 1.0** (March), with the **Go 1 compatibility promise**: code written for 1.0 keeps compiling on every 1.x release |
| 2013 | **Docker** is written in Go and makes containers mainstream |
| 2014 | **Kubernetes**, from Google, is written in Go; most of the cloud-native world follows |
| 2015 | Go 1.5: the compiler and runtime are rewritten from C into Go, and the garbage collector gets much shorter pauses |
| 2018 | Go 1.11 introduces **modules** (`go.mod`) for versioned dependencies |
| **2022** | **Go 1.18 adds generics**, the most requested feature for a decade |
| 2024 | Go 1.22: each loop iteration gets a fresh variable (fixing a classic bug), `for i := range 10`, and method-and-path routing like `"GET /todos/{id}"` in `net/http` |

Go chose simplicity over cleverness on purpose. There is no inheritance, no exceptions, and (until 2022) no generics. The pay-off is that a Go codebase written by a thousand people still reads as if one person wrote it.

## 2. The toolchain

Install Go from the official site and you get one command, `go`, that does everything:

| Command | What it does |
|---|---|
| `go mod init example.com/l05` | Start a module (creates `go.mod`) |
| `go run ./01_basics` | Compile and run a program |
| `go build ./...` | Build every package; programs become a single binary |
| `go test ./...` | Run every test |
| `go fmt ./...` (or `gofmt -w .`) | Format all code in the one official style. No arguments about tabs ever again |
| `go vet ./...` | Find likely bugs, such as wrong `Printf` arguments |
| `go get pkg@version` | Add a dependency |

Cross-compiling is one environment variable away: `GOOS=windows GOARCH=amd64 go build` makes a Windows `.exe` on your Linux laptop. Together with the single static binary, this is a big reason DevOps tools are written in Go: copy one file to a server and it runs.

## 3. Packages and modules

Every Go file starts with `package name`. A folder is one **package**. The package `main` with a function `main` is a program; any other package is a library. A **module** is a tree of packages with a `go.mod` file at the root that names it and lists dependencies:

```
G05-go/
├── go.mod                 module example.com/l05 / go 1.22
├── 01_basics/main.go      package main
├── urlcheck/
│   ├── checker.go         package urlcheck   (a library)
│   ├── checker_test.go
│   └── cmd/urlcheck/main.go   package main, imports "example.com/l05/urlcheck"
└── todoapi/ ...
```

**Visibility is decided by the first letter.** `Summary` (capital S) is exported and usable from other packages; `checkOne` (lower case) is private to its package. No `public` or `private` keywords.

## 4. Types, variables and zero values

From `01_basics/main.go`:

```go
var age int = 21          // full form
var city = "Bangalore"    // type inferred
cgpa := 7.6               // short form, only inside functions
var count int             // zero value: 0
var name string           // zero value: ""
```

Every variable starts at its **zero value** if you do not set it: `0`, `""`, `false`, or `nil` for pointers, slices, maps, channels and interfaces. There is no uninitialised memory, unlike C.

Go is statically typed and **never converts types silently**. `float64(marks) / 100` is required; `marks / 100.0` with an `int` is a compile error. Basic types are `int`, `int8` to `int64`, `uint8` (also called `byte`), `float64`, `bool`, `string` and `rune` (a Unicode code point, an alias for `int32`). Strings are UTF-8 bytes:

```go
word := "ನಮಸ್ಕಾರ"
fmt.Println(len(word), "bytes,", len([]rune(word)), "runes")   // 21 bytes, 7 runes
```

Unused variables and unused imports are **compile errors**, which keeps code tidy. Use `_` to ignore a value on purpose.

**Constants** can use `iota`, which counts 0, 1, 2 inside a `const` block, a neat way to make enums:

```go
type Weekday int
const (
    Sunday Weekday = iota   // 0
    Monday                  // 1
    Tuesday                 // 2
)
```

## 5. Control flow and functions

`for` is the only loop, in three shapes: `for i := 0; i < 3; i++`, `for n < 100` (a while loop), and `for i, v := range items`. `if` and `switch` can start with a short statement, and `switch` cases do not fall through:

```go
if g := grade(91); g == "O" { fmt.Println("outstanding") }

switch day {
case Sunday:
    fmt.Println("rest")
case Monday, Tuesday:
    fmt.Println("work day", day)
}
```

Functions can return **several values**, which Go uses everywhere, most of all for errors:

```go
func divmod(a, b int) (int, int) { return a / b, a % b }
q, r := divmod(17, 5)        // 3, 2
```

Functions are values, and closures capture variables just as in JavaScript (`makeCounter` in `01_basics` is the same example as Language 3).

## 6. Slices and maps

An **array** has a fixed length that is part of its type: `[4]int`. You rarely use arrays directly. You use **slices**, which are small views onto arrays. A slice is three words on the stack, a header much like a Rust `String`:

```go
arr := [4]int{88, 74, 95, 58}
s := arr[1:3]                 // [74 95], len 2, cap 3
s[0] = 100                    // changes arr too!
```

```
slice s:  ptr ----------+     len 2   cap 3
                        v
array arr:  [ 88 | 100 | 95 | 58 ]
                 '--len--'
                 '----cap----'
```

`append` adds to a slice. If the underlying array is full, it allocates a bigger one (roughly double) and copies, which is why you must always write `s = append(s, x)`. From `02_slices_maps`:

```
len=4 cap=4
len=5 cap=8      <- array was full: new array, twice the size
len=10 cap=16
```

This is the same growth trick as the C grade book's `realloc` in Lesson 5, done for you. Because two slices can share one array, use `slices.Clone` when you need an independent copy.

**Maps** are hash tables. Reading a missing key gives the zero value, and the **comma ok** idiom tells you whether it was there:

```go
ages := map[string]int{"Asha": 21, "Ravi": 22}
delete(ages, "Ravi")
v, found := ages["Ravi"]       // 0 false
freq := map[string]int{}
for _, w := range strings.Fields(text) { freq[w]++ }   // missing keys start at 0
```

Map iteration order is **random on purpose**, so programs cannot accidentally depend on it. Sort the keys when you need stable output.

## 7. Structs and methods

Go has no classes. You define a **struct** and attach **methods** to it with a **receiver** (`03_structs_interfaces`):

```go
type Student struct {
    Name  string
    Marks int
}
func (s Student) Passed() bool       { return s.Marks >= 40 }          // value receiver: a copy
func (s *Student) AddBonus(b int)    { s.Marks = min(s.Marks+b, 100) } // pointer receiver: can change it
func (s Student) String() string     { return fmt.Sprintf("%s(%d)", s.Name, s.Marks) }
```

Go has pointers like C (`&x` takes an address, `*p` follows it) but **no pointer arithmetic**, and the garbage collector frees memory when nothing points to it, so pointers are safe. Use a pointer receiver when the method changes the struct or the struct is large. Go takes the address for you: `s.AddBonus(5)` works on a plain variable.

Instead of inheritance, Go has **embedding**: put a type inside a struct without a field name and its fields and methods are **promoted**:

```go
type Manager struct {
    Employee            // embedded
    Reports []string
}
m.Badge()   // Employee's method, called on a Manager
```

## 8. Interfaces

An **interface** is a list of method signatures. Any type that has those methods **satisfies the interface automatically**. There is no `implements` keyword:

```go
type Shape interface {
    Area() float64
    Perimeter() float64
}
type Circle struct{ R float64 }
func (c Circle) Area() float64      { return math.Pi * c.R * c.R }
func (c Circle) Perimeter() float64 { return 2 * math.Pi * c.R }

shapes := []Shape{Circle{R: 1}, Rect{W: 3, H: 4}}   // both satisfy Shape
```

This is called **structural typing**, and it means a library can define a small interface that your types already satisfy without knowing about each other. The standard library is built on tiny interfaces: `fmt.Stringer` (one method, `String()`, which is why our `Student` prints as `Kiran(36)`), `io.Reader` (one method, `Read`) and `io.Writer`. Files, network connections, HTTP bodies and compressed streams are all `io.Reader`s, so one function can read from any of them. The Go proverb: "the bigger the interface, the weaker the abstraction".

A **type switch** looks at the concrete type behind an interface value: `switch v := s.(type) { case Circle: ... }`. The empty interface `any` accepts any value.

## 9. Errors as values

Go has no exceptions. A function that can fail returns an `error` as its last result, and the caller checks it right there:

```go
n, err := strconv.Atoi(line)
if err != nil {
    return nil, fmt.Errorf("line %d: %w", i+1, err)   // add context, wrap the cause
}
```

`if err != nil` appears a lot in Go code, and people joke about it, but every failure point is visible and handled where it happens. `error` is just an interface with one method, `Error() string`, so you can make your own error types. From `04_errors_defer`:

```go
var ErrEmpty = errors.New("no marks found")       // a sentinel error to compare against
type RangeError struct{ Line, Value int }          // a custom error type with details
func (e *RangeError) Error() string { return fmt.Sprintf("line %d: %d is not between 0 and 100", e.Line, e.Value) }
```

Wrapping with `%w` keeps a chain of errors. `errors.Is` searches the chain for a specific value and `errors.As` for a specific type:

```go
var rangeErr *RangeError
switch {
case errors.Is(err, ErrEmpty):          fmt.Println("empty file")
case errors.As(err, &rangeErr):         fmt.Println("bad value", rangeErr.Value, "on line", rangeErr.Line)
case errors.Is(err, os.ErrNotExist):    fmt.Println("does not exist")
}
```

```
good.txt    average 78.75
word.txt    error: average of word.txt: line 2: strconv.Atoi: parsing "seventy": invalid syntax
big.txt     bad value 150 on line 2
empty.txt   empty file: average of empty.txt: no marks found
missing.txt does not exist
```

Compare this with Rust's `Result` and `?` (Guide G4): the same idea, "errors are ordinary values", with Go choosing plain `if` statements over special syntax.

## 10. `defer`, `panic` and `recover`

`defer` schedules a call to run when the surrounding function returns, however it returns. It keeps cleanup next to setup:

```go
f, err := os.Open(path)
if err != nil { return 0, err }
defer f.Close()          // runs at the end, on every return path
```

Several defers run **last in, first out**: the program printed `deferred 3`, `deferred 2`, `deferred 1`. `panic` is for real bugs (an index out of range, dividing by zero) and stops the program unless a deferred function calls `recover`. Servers use this so one bad request cannot crash the whole process; `net/http` does it for every handler. Normal failures use `error`, never `panic`.

## 11. Goroutines and channels

A **goroutine** is a function running concurrently with the rest of the program. Start one by putting `go` in front of a call. Goroutines are not operating-system threads: each starts with a stack of a few kilobytes that grows as needed, and the Go **scheduler** runs many thousands of them on a handful of OS threads, one per CPU core.

```
goroutines:  G G G G G G G G G G G G ... (thousands, cheap)
               \ | /     \ | /     \ |
Go scheduler   [ M ]     [ M ]     [ M ]     M = OS thread
                 |         |         |
CPU cores      core 0    core 1    core 2
```

When a goroutine waits for the network or a channel, the scheduler parks it and runs another, so blocking code is cheap. This is why Go servers can simply run each request in its own goroutine.

Goroutines talk through **channels**, typed pipes. The Go proverb, from Tony Hoare's 1978 idea of Communicating Sequential Processes: **"Do not communicate by sharing memory; instead, share memory by communicating."**

```go
done := make(chan string)        // an unbuffered channel of strings
go func() {
    time.Sleep(20 * time.Millisecond)
    done <- "background work finished"   // send: waits until someone receives
}()
fmt.Println(<-done)              // receive: waits until someone sends
```

An **unbuffered** channel is a hand-off: sender and receiver meet. A **buffered** channel, `make(chan int, 4)`, holds up to 4 values before a send waits. The sender calls `close(ch)` to say "no more values", and `for v := range ch` stops at the close. Chaining goroutines with channels gives a **pipeline**:

```
gen(5) --1,2,3,4,5--> square --1,4,9,16,25--> main prints
```

## 12. `select`, `WaitGroup`, `Mutex` and `context`

**`select`** waits on several channel operations and runs whichever is ready first. With `time.After` it gives a timeout:

```go
select {
case msg := <-slow:
    fmt.Println(msg)
case <-time.After(50 * time.Millisecond):
    fmt.Println("timed out waiting for the slow reply")
}
```

**`sync.WaitGroup`** waits for a group of goroutines: `Add(1)` before starting each, `defer wg.Done()` inside it, `wg.Wait()` to block until all are done. The **worker pool** in `05_concurrency` combines them: four workers read ranges from a `jobs` channel, count primes, and send counts to a `results` channel (`primes below 200000 = 17984`, the same answer as the Rust version).

**`sync.Mutex`** protects shared data when channels would be awkward: `mu.Lock()`, change the data, `mu.Unlock()`. Go does not stop data races at compile time the way Rust does. Instead it ships a **race detector**: run `go test -race` or `go run -race` and it reports any two goroutines touching the same memory without synchronisation. Use it on every concurrent program.

**`context.Context`** carries a deadline or a cancel signal across goroutines and function calls. Every incoming HTTP request has one, and passing it down to database calls means work stops when the user goes away:

```go
ctx, cancel := context.WithTimeout(context.Background(), 60*time.Millisecond)
defer cancel()
// ... a loop selects on <-ctx.Done() and stops: "context deadline exceeded after 2 ticks"
```

## 13. Generics

Since Go 1.18 functions and types can take **type parameters** in square brackets. A **constraint** says what the type must support (`06_generics`):

```go
func Map[T, U any](items []T, f func(T) U) []U { ... }
func Max[T cmp.Ordered](items ...T) T { ... }        // any type that supports < and >
type Number interface { ~int | ~int64 | ~float64 }  // a type set as a constraint
type Stack[T any] struct{ items []T }

Map([]string{"asha", "ravi"}, strings.ToUpper)       // [ASHA RAVI]
Max("go", "rust", "c")                               // rust
```

Go culture uses generics sparingly, mostly for containers and helpers like the standard `slices` and `maps` packages. Plain code and small interfaces still come first.

## 14. The standard library and `net/http`

Go's standard library is big and production-quality: HTTP client and server, JSON, crypto and TLS, templates, SQL interfaces, compression and testing. Many real services use nothing else. A JSON endpoint from `todoapi/handlers.go`:

```go
mux := http.NewServeMux()
mux.HandleFunc("GET /todos/{id}", func(w http.ResponseWriter, r *http.Request) {
    id, err := strconv.Atoi(r.PathValue("id"))
    if err != nil || id < 1 {
        writeError(w, http.StatusBadRequest, "id must be a positive integer")
        return
    }
    t, err := store.Get(id)
    if err != nil {
        writeError(w, http.StatusNotFound, err.Error())
        return
    }
    writeJSON(w, http.StatusOK, t)
})
```

**Struct tags** control the JSON field names: ``CreatedAt time.Time `json:"created_at"` ``. `json.NewDecoder(r.Body).Decode(&body)` fills a struct from the request; `DisallowUnknownFields` rejects unexpected fields and `http.MaxBytesReader` refuses huge bodies. The server runs **each request in its own goroutine**, so the in-memory `Store` guards its map with a `sync.Mutex`. **Middleware** is just a function that takes an `http.Handler` and returns one that does a bit more, like `logRequests`, which records every method, path and status.

## 15. Testing with `go test`

Tests live in files ending in `_test.go`, in functions named `TestXxx(t *testing.T)`. No framework is needed. The Go habit is the **table-driven test**: a list of cases and one loop, each case run as a named **subtest**:

```go
cases := []struct {
    name, method, path, body string
    want                     int
}{
    {"broken JSON", "POST", "/todos", `{"title":`, 400},
    {"empty title", "POST", "/todos", `{"title":"   "}`, 422},
    {"missing todo", "GET", "/todos/42", "", 404},
    {"wrong method", "PUT", "/todos", "", 405},
}
for _, c := range cases {
    t.Run(c.name, func(t *testing.T) {
        code, body := do(t, c.method, srv.URL+c.path, c.body)
        if code != c.want { t.Errorf("got %d, want %d (body %s)", code, c.want, body) }
    })
}
```

`net/http/httptest` starts a real server on 127.0.0.1 on a free port for each test, with `t.Cleanup(srv.Close)` to shut it down. `go test -race -v ./...` runs everything with the race detector on.

## 16. Where Go is used

| Area | Examples |
|---|---|
| Containers and orchestration | Docker, Kubernetes, containerd, Helm |
| Infrastructure as code and DevOps | Terraform, Prometheus (monitoring), Grafana's back end, etcd (Kubernetes' database), the GitHub `gh` CLI |
| Back ends and networking | API servers and microservices at many companies, the Caddy web server, proxies and gateways |
| Databases | CockroachDB, InfluxDB, and many tools around PostgreSQL |
| Developer tools | Hugo (static sites), esbuild (JavaScript bundler) |

If you go into DevOps and cloud work (Track 9), you will read Go every week even if you never write it, because the tools you run are written in it.

## 17. How AI is changing it

- **Go suits AI-assisted coding.** One formatting style, one obvious way to do things and a small language mean generated Go code looks like human Go code and is easy to review. `go vet`, `go test -race` and the compiler's strictness about unused code catch many mistakes quickly.
- **AI infrastructure runs on Go tools.** The Kubernetes clusters that train and serve models, and the monitoring around them, are Go programs. Tools for running models locally, such as Ollama, are written largely in Go (Lesson 23).
- **Rewrites for speed.** In 2025 Microsoft announced it is porting the TypeScript compiler from TypeScript to Go, choosing Go because its structure is close to the existing code and it compiles to fast native binaries. You met TypeScript in Language 3.

---

## Build along

All code is in [`code/languages/G05-go/`](../../../code/languages/G05-go/). Run everything from that folder, where `go.mod` is. Work through `go run ./01_basics` to `go run ./06_generics`, then build the two projects.

**Project 1: `urlcheck/`, a concurrent URL-status checker.** The `urlcheck` package checks a list of URLs at the same time, with a limit on how many requests run at once and a per-request timeout. The limit uses a **semaphore built from a buffered channel**, a classic Go trick:

```go
sem := make(chan struct{}, c.Concurrency)
for i, u := range urls {
    wg.Add(1)
    go func() {
        defer wg.Done()
        sem <- struct{}{}             // take a slot; blocks when all are busy
        defer func() { <-sem }()      // give it back
        results[i] = c.checkOne(ctx, u)   // each goroutine writes its own index, so no lock
    }()
}
wg.Wait()
```

The demo program **starts its own local server** on 127.0.0.1 and checks only paths on that server, so it never touches anyone else's site:

```bash
go run ./urlcheck/cmd/urlcheck
```

```
checked 7 URLs on http://127.0.0.1:42831 in 300ms

OK   /                200  1ms
FAIL /admin           403  0s
OK   /api/users       200  81ms
FAIL /crash           500  0s
FAIL /does-not-exist  404  1ms
FAIL /hang            error (timeout after 300ms)
OK   /health          200  0s

3 ok, 4 failed
```

Seven checks, one of them hanging, finished in 300 ms total because they ran concurrently. The tests in `checker_test.go` check the status codes and the timeout, and one test counts how many requests the server sees at the same moment to prove the limit of 3 is respected.

**Project 2: `todoapi/`, a JSON REST API.** Create, list, read, update and delete to-do items:

| Method and path | Does | Success |
|---|---|---|
| `GET /health` | Health check | 200 |
| `GET /todos` | List all, sorted by id | 200 |
| `POST /todos` with `{"title": "..."}` | Create (title trimmed, 1 to 200 characters) | 201 |
| `GET /todos/{id}` | Read one | 200, or 404 |
| `PATCH /todos/{id}` with `{"done": true}` and/or `{"title": "..."}` | Update only the fields sent | 200, or 404 |
| `DELETE /todos/{id}` | Delete | 204, or 404 |

```bash
go run ./todoapi/cmd/todoapi                                   # terminal 1
curl -s -X POST localhost:8080/todos -d '{"title":"learn Go"}'  # terminal 2
curl -s -X PATCH localhost:8080/todos/1 -d '{"done":true}'
curl -s localhost:8080/todos
```

`PATCH` decodes into a struct of **pointers** (`Title *string`, `Done *bool`) so it can tell "field not sent" (`nil`) from "field set to false". The store takes a swappable clock function so tests get a predictable `created_at`. Three test functions cover the full create-read-update-delete flow, ten bad requests in a table, and 50 concurrent creates that must produce 50 unique ids.

```bash
go vet ./...
go test -race -v ./...     # all tests pass, no races
```

## Key terms

- **Goroutine**, **scheduler**, **channel** (unbuffered, buffered, closed), **pipeline**
- **`select`**, **`sync.WaitGroup`**, **`sync.Mutex`**, **race detector**, **`context`**
- **Package**, **module (`go.mod`)**, **exported (capital letter)**
- **Zero value**, **`:=`**, **`iota`**, **rune**
- **Slice** (pointer, length, capacity), **`append`**, **map**, **comma ok**
- **Struct**, **method**, **value vs pointer receiver**, **embedding**
- **Interface**, **structural typing**, **`fmt.Stringer`**, **`io.Reader`**, **type switch**, **`any`**
- **Error value**, **wrapping (`%w`)**, **`errors.Is` / `errors.As`**, **sentinel error**
- **`defer`**, **`panic`**, **`recover`**
- **Type parameter**, **constraint**, **`cmp.Ordered`**
- **`net/http`**, **`ServeMux`**, **handler**, **middleware**, **struct tag**, **`httptest`**, **table-driven test**

## Check yourself

1. After `s := arr[1:3]; s[0] = 100`, why does `arr` change? When does `append(s, x)` stop sharing memory with `arr`?
2. `Circle` never mentions `Shape`. How does Go know that a `Circle` can go in a `[]Shape`?
3. What do `errors.Is` and `errors.As` each look for, and why does wrapping with `%w` instead of `%v` matter for them?
4. Why does the to-do `Store` need a `Mutex` even though the program never starts a goroutine itself?

## Try this next

1. **Retry once.** Make `urlcheck` retry a request one time when it gets a 5xx status or a timeout, and add a test whose handler fails on the first call and succeeds on the second (count calls with `sync/atomic`).
2. **Filter and paginate.** Add `GET /todos?done=true&limit=10&offset=0` to the API. Parse the query with `r.URL.Query()`, return 400 for bad numbers, and add the cases to the table-driven test.
3. **Persist to disk.** Save the store to a JSON file after every change (write to a temporary file, then `os.Rename` it over the old one so a crash never leaves half a file) and load it at start-up. Test it with `t.TempDir()`.

## Go deeper (MTech / PhD level)

- *The Go Programming Language* by Alan Donovan and Brian Kernighan: the classic, thorough book, from the co-author of the C book you met in Lesson 5.
- *Concurrency in Go* by Katherine Cox-Buday: patterns and pitfalls for goroutines, channels and `context` in real systems.
- "Communicating Sequential Processes" by C. A. R. Hoare (Communications of the ACM, 1978): the paper behind channels and `select`.
- The Go Memory Model, published by the Go project: the exact rules for when one goroutine is guaranteed to see another's writes.
- "Go at Google: Language Design in the Service of Software Engineering" by Rob Pike (2012): why each design decision was made, in the designers' own words.

**Previous:** [Guide G4: Rust from scratch](G04-rust-from-scratch.md)

**Back to:** [README](../../reference/contents.md)
