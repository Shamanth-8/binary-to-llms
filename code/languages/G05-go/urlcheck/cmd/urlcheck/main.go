// urlcheck demo: starts its OWN local test server on 127.0.0.1, then checks
// a list of URLs on that server concurrently. It never contacts other hosts.
// Run: go run ./urlcheck/cmd/urlcheck
package main

import (
	"context"
	"fmt"
	"net"
	"net/http"
	"time"

	"example.com/l05/urlcheck"
)

func startLocalServer() (base string, stop func()) {
	mux := http.NewServeMux()
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/" {
			http.NotFound(w, r)
			return
		}
		fmt.Fprintln(w, "home")
	})
	mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) { fmt.Fprintln(w, "ok") })
	mux.HandleFunc("/api/users", func(w http.ResponseWriter, r *http.Request) {
		time.Sleep(80 * time.Millisecond) // pretend to be a slower endpoint
		w.Header().Set("Content-Type", "application/json")
		fmt.Fprintln(w, `[{"name":"Asha"}]`)
	})
	mux.HandleFunc("/admin", func(w http.ResponseWriter, r *http.Request) {
		http.Error(w, "forbidden", http.StatusForbidden)
	})
	mux.HandleFunc("/crash", func(w http.ResponseWriter, r *http.Request) {
		http.Error(w, "internal error", http.StatusInternalServerError)
	})
	mux.HandleFunc("/hang", func(w http.ResponseWriter, r *http.Request) {
		select {
		case <-time.After(5 * time.Second):
		case <-r.Context().Done():
		}
	})

	ln, err := net.Listen("tcp", "127.0.0.1:0") // port 0: the OS picks a free port
	if err != nil {
		panic(err)
	}
	srv := &http.Server{Handler: mux}
	go srv.Serve(ln)
	return "http://" + ln.Addr().String(), func() { srv.Close() }
}

func main() {
	base, stop := startLocalServer()
	defer stop()

	paths := []string{"/", "/health", "/api/users", "/admin", "/crash", "/hang", "/does-not-exist"}
	urls := make([]string, len(paths))
	for i, p := range paths {
		urls[i] = base + p
	}

	checker := urlcheck.New(300*time.Millisecond, 4)
	start := time.Now()
	results := checker.CheckAll(context.Background(), urls)

	fmt.Printf("checked %d URLs on %s in %v\n\n", len(results), base, time.Since(start).Round(10*time.Millisecond))
	for _, r := range results {
		mark := "OK  "
		if !r.OK() {
			mark = "FAIL"
		}
		path := r.URL[len(base):]
		if r.Err != "" {
			fmt.Printf("%s %-16s error (timeout after %v)\n", mark, path, r.Duration.Round(10*time.Millisecond))
		} else {
			fmt.Printf("%s %-16s %d  %v\n", mark, path, r.Status, r.Duration.Round(time.Millisecond))
		}
	}
	ok, failed := urlcheck.Summary(results)
	fmt.Printf("\n%d ok, %d failed\n", ok, failed)
}
