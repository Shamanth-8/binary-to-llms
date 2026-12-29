// Package urlcheck checks many URLs at the same time and reports their HTTP status.
package urlcheck

import (
	"context"
	"net/http"
	"sort"
	"sync"
	"time"
)

// Result is what we learn about one URL.
type Result struct {
	URL      string
	Status   int           // HTTP status code, 0 if the request failed
	Err      string        // error text if the request failed
	Duration time.Duration // how long it took
}

// OK reports whether the URL answered with a 2xx status.
func (r Result) OK() bool { return r.Err == "" && r.Status >= 200 && r.Status < 300 }

// Checker holds settings. The zero value is not useful; use New.
type Checker struct {
	Client      *http.Client
	Concurrency int // how many requests may run at once
}

// New returns a Checker with a per-request timeout and a concurrency limit.
func New(timeout time.Duration, concurrency int) *Checker {
	if concurrency < 1 {
		concurrency = 1
	}
	return &Checker{Client: &http.Client{Timeout: timeout}, Concurrency: concurrency}
}

func (c *Checker) checkOne(ctx context.Context, url string) Result {
	start := time.Now()
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
	if err != nil {
		return Result{URL: url, Err: err.Error()}
	}
	resp, err := c.Client.Do(req)
	if err != nil {
		return Result{URL: url, Err: err.Error(), Duration: time.Since(start)}
	}
	defer resp.Body.Close()
	return Result{URL: url, Status: resp.StatusCode, Duration: time.Since(start)}
}

// CheckAll checks every URL with at most c.Concurrency requests in flight.
// Results come back sorted by URL so output is stable.
func (c *Checker) CheckAll(ctx context.Context, urls []string) []Result {
	results := make([]Result, len(urls))
	sem := make(chan struct{}, c.Concurrency) // a semaphore built from a buffered channel
	var wg sync.WaitGroup
	for i, u := range urls {
		wg.Add(1)
		go func() {
			defer wg.Done()
			sem <- struct{}{}               // take a slot (blocks when all slots are busy)
			defer func() { <-sem }()        // give the slot back
			results[i] = c.checkOne(ctx, u) // each goroutine writes its own index: no lock needed
		}()
	}
	wg.Wait()
	sort.Slice(results, func(a, b int) bool { return results[a].URL < results[b].URL })
	return results
}

// Summary counts how many results were OK.
func Summary(results []Result) (ok, failed int) {
	for _, r := range results {
		if r.OK() {
			ok++
		} else {
			failed++
		}
	}
	return ok, failed
}
