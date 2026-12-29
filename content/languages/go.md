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

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A web server that answers with the current time.

### Level 2: Confident

- Structs, slices and errors
- Interfaces
- Goroutines and channels

### Level 3: Advanced

- Find races
- Profile memory
- Design services that stop cleanly

### Level 4: Master's level

- Theory of message passing
- Scheduler and collector internals
- Program checking

**A master's-size project:** Write a small work-stealing scheduler in Go and compare it with plain goroutines.

## Learn it, level by level

**1. Beginner.** Go is a small, simple language from Google for servers and tools. It compiles fast to a single file you can copy anywhere. Learn variables, functions, `if` and `for` (Go's only loop), slices and maps.

**2. Confident.** Learn structs and methods, interfaces, error values (`if err != nil`), packages and modules, and the standard library for HTTP and JSON. `go fmt` formats every file the same way.

**3. Advanced.** Advanced Go: **goroutines** (very cheap threads) and **channels** for passing data between them, `select`, context for timeouts, testing and benchmarks, and building production web services.

**4. Master's level.** Master's level: the Go scheduler and garbage collector, memory model, profiling with pprof, and designing large distributed systems in Go (see G5).

## See it in code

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

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Communicating sequential processes](https://doi.org/10.1145/359576.359585) (Hoare, 1978). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [The Go programming language and environment](https://doi.org/10.1145/3488716) (Cox and others, 2022). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Effective Go](https://go.dev/doc/effective_go) (Go project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
