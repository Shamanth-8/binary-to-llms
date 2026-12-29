package urlcheck

import (
	"context"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"testing"
	"time"
)

// newTestServer starts a local server on 127.0.0.1 with a few routes.
func newTestServer(t *testing.T, inFlight, maxInFlight *int64) *httptest.Server {
	t.Helper()
	mux := http.NewServeMux()
	mux.HandleFunc("/ok", func(w http.ResponseWriter, r *http.Request) {
		if inFlight != nil {
			n := atomic.AddInt64(inFlight, 1)
			for {
				m := atomic.LoadInt64(maxInFlight)
				if n <= m || atomic.CompareAndSwapInt64(maxInFlight, m, n) {
					break
				}
			}
			time.Sleep(30 * time.Millisecond)
			atomic.AddInt64(inFlight, -1)
		}
		w.WriteHeader(http.StatusOK)
	})
	mux.HandleFunc("/broken", func(w http.ResponseWriter, r *http.Request) {
		http.Error(w, "boom", http.StatusInternalServerError)
	})
	mux.HandleFunc("/slow", func(w http.ResponseWriter, r *http.Request) {
		select {
		case <-time.After(2 * time.Second):
		case <-r.Context().Done():
		}
	})
	srv := httptest.NewServer(mux)
	t.Cleanup(srv.Close)
	return srv
}

func TestStatuses(t *testing.T) {
	srv := newTestServer(t, nil, nil)
	c := New(300*time.Millisecond, 4)
	got := c.CheckAll(context.Background(), []string{srv.URL + "/ok", srv.URL + "/broken", srv.URL + "/missing", srv.URL + "/slow"})

	// table of what we expect, in sorted URL order
	want := []struct {
		suffix  string
		status  int
		timeout bool
	}{
		{"/broken", 500, false},
		{"/missing", 404, false},
		{"/ok", 200, false},
		{"/slow", 0, true},
	}
	if len(got) != len(want) {
		t.Fatalf("got %d results, want %d", len(got), len(want))
	}
	for i, w := range want {
		r := got[i]
		if !strings.HasSuffix(r.URL, w.suffix) {
			t.Errorf("result %d: url %s, want suffix %s", i, r.URL, w.suffix)
		}
		if r.Status != w.status {
			t.Errorf("%s: status %d, want %d", w.suffix, r.Status, w.status)
		}
		if w.timeout && r.Err == "" {
			t.Errorf("%s: expected a timeout error", w.suffix)
		}
	}
	ok, failed := Summary(got)
	if ok != 1 || failed != 3 {
		t.Errorf("summary ok=%d failed=%d, want 1 and 3", ok, failed)
	}
}

func TestConcurrencyLimit(t *testing.T) {
	var inFlight, maxInFlight int64
	srv := newTestServer(t, &inFlight, &maxInFlight)
	urls := make([]string, 12)
	for i := range urls {
		urls[i] = srv.URL + "/ok"
	}
	start := time.Now()
	New(time.Second, 3).CheckAll(context.Background(), urls)
	elapsed := time.Since(start)
	if maxInFlight > 3 {
		t.Errorf("saw %d requests at once, limit was 3", maxInFlight)
	}
	if maxInFlight < 2 {
		t.Errorf("saw only %d request at a time: not concurrent", maxInFlight)
	}
	// 12 requests of 30 ms, 3 at a time, is about 120 ms; one at a time would be 360 ms
	if elapsed > 330*time.Millisecond {
		t.Errorf("took %v, expected well under 360ms", elapsed)
	}
}

func TestBadURL(t *testing.T) {
	r := New(time.Second, 1).CheckAll(context.Background(), []string{"::not a url"})
	if r[0].Err == "" || r[0].OK() {
		t.Errorf("expected an error for a malformed URL, got %+v", r[0])
	}
}
