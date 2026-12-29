// 05_concurrency: goroutines, channels, select, WaitGroup, Mutex, worker pools, context.
// Run: go run ./05_concurrency
package main

import (
	"context"
	"fmt"
	"sync"
	"time"
)

func isPrime(n int) bool {
	if n < 2 {
		return false
	}
	for d := 2; d*d <= n; d++ {
		if n%d == 0 {
			return false
		}
	}
	return true
}

func main() {
	// 1. A goroutine and an unbuffered channel: send blocks until someone receives
	done := make(chan string)
	go func() {
		time.Sleep(20 * time.Millisecond)
		done <- "background work finished"
	}()
	fmt.Println(<-done)

	// 2. Pipeline: generator -> squarer -> main, each a goroutine joined by channels
	gen := func(n int) <-chan int {
		out := make(chan int)
		go func() {
			defer close(out) // closing tells receivers no more values are coming
			for i := 1; i <= n; i++ {
				out <- i
			}
		}()
		return out
	}
	square := func(in <-chan int) <-chan int {
		out := make(chan int)
		go func() {
			defer close(out)
			for v := range in { // range over a channel ends when it is closed
				out <- v * v
			}
		}()
		return out
	}
	for v := range square(gen(5)) {
		fmt.Print(v, " ")
	}
	fmt.Println()

	// 3. Worker pool with a WaitGroup: count primes below 200000 with 4 workers
	const limit, workers = 200_000, 4
	jobs := make(chan [2]int, workers) // buffered channel
	results := make(chan int, workers)
	var wg sync.WaitGroup
	for w := 0; w < workers; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for r := range jobs {
				c := 0
				for n := r[0]; n < r[1]; n++ {
					if isPrime(n) {
						c++
					}
				}
				results <- c
			}
		}()
	}
	go func() {
		for i := 0; i < limit; i += 10_000 {
			jobs <- [2]int{i, i + 10_000}
		}
		close(jobs)
	}()
	go func() { wg.Wait(); close(results) }()
	total := 0
	for c := range results {
		total += c
	}
	fmt.Println("primes below", limit, "=", total)

	// 4. Mutex: protect shared data. Run with `go run -race` to see the race detector.
	var mu sync.Mutex
	counter := 0
	var wg2 sync.WaitGroup
	for i := 0; i < 8; i++ {
		wg2.Add(1)
		go func() {
			defer wg2.Done()
			for j := 0; j < 1000; j++ {
				mu.Lock()
				counter++
				mu.Unlock()
			}
		}()
	}
	wg2.Wait()
	fmt.Println("counter =", counter)

	// 5. select: wait on several channels at once, with a timeout
	slow := make(chan string)
	go func() { time.Sleep(200 * time.Millisecond); slow <- "slow reply" }()
	select {
	case msg := <-slow:
		fmt.Println(msg)
	case <-time.After(50 * time.Millisecond):
		fmt.Println("timed out waiting for the slow reply")
	}

	// 6. context: cancel a group of goroutines together
	ctx, cancel := context.WithTimeout(context.Background(), 60*time.Millisecond)
	defer cancel()
	ticks := 0
	ticker := time.NewTicker(25 * time.Millisecond)
	defer ticker.Stop()
loop:
	for {
		select {
		case <-ticker.C:
			ticks++
		case <-ctx.Done():
			fmt.Println("context done:", ctx.Err(), "after", ticks, "ticks")
			break loop
		}
	}
}
