# Code for Language 5: Go from scratch

Needs Go 1.22 or newer (tested with Go 1.27.5). Standard library only. Run everything from this folder (where `go.mod` is).

## Concept programs

| Run | What it shows |
|---|---|
| `go run ./01_basics` | `var`, `:=`, zero values, constants and `iota`, explicit conversion, multiple returns, `for`, `switch`, closures |
| `go run ./02_slices_maps` | arrays vs slices, `len` and `cap`, `append` growth, `slices` package, maps, the comma-ok idiom |
| `go run ./03_structs_interfaces` | structs, value and pointer receivers, `Stringer`, interfaces, type switches, embedding |
| `go run ./04_errors_defer` | errors as values, `%w` wrapping, `errors.Is` and `errors.As`, custom error types, `defer`, `panic` and `recover` |
| `go run ./05_concurrency` | goroutines, channels, pipelines, worker pool, `WaitGroup`, `Mutex`, `select` with timeout, `context` |
| `go run ./06_generics` | type parameters, `cmp.Ordered`, type sets, a generic `Stack[T]` |

Try `go run -race ./05_concurrency` to switch on the race detector.

## Build along 1: `urlcheck/`, a concurrent URL-status checker

```bash
go run ./urlcheck/cmd/urlcheck      # starts its own server on 127.0.0.1 and checks only that
go test -v ./urlcheck
```

The demo never contacts any other host: it starts a local server on a free port, then checks seven paths on it with at most four requests at a time and a 300 ms timeout.

## Build along 2: `todoapi/`, a JSON REST API

```bash
go run ./todoapi/cmd/todoapi        # listens on http://127.0.0.1:8080
# in a second terminal:
curl -s -X POST localhost:8080/todos -d '{"title":"learn Go"}'
curl -s -X PATCH localhost:8080/todos/1 -d '{"done":true}'
curl -s localhost:8080/todos
curl -s -X DELETE -i localhost:8080/todos/1
go test -v ./todoapi
```

## What was tested here

- `gofmt -l .` lists nothing and `go vet ./...` is clean.
- All six concept programs and the urlcheck demo ran with the outputs shown in the lesson (timings vary a little).
- `go test -race ./...`: all 6 test functions pass (3 in `urlcheck`, 3 in `todoapi`, the bad-request table has 10 sub-tests), with no data races.
- The API server was built, started and called with `curl` for create, update, list, a missing item (404) and delete (204).
- Builds used a cache outside this folder; no binaries are left here.
