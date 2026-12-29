package todoapi

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"sync"
	"testing"
	"time"
)

func newTestAPI(t *testing.T) *httptest.Server {
	t.Helper()
	store := NewStore()
	store.now = func() time.Time { return time.Date(2026, 12, 27, 10, 0, 0, 0, time.UTC) }
	srv := httptest.NewServer(NewHandler(store))
	t.Cleanup(srv.Close)
	return srv
}

func do(t *testing.T, method, url, body string) (int, []byte) {
	t.Helper()
	var r io.Reader
	if body != "" {
		r = bytes.NewBufferString(body)
	}
	req, err := http.NewRequest(method, url, r)
	if err != nil {
		t.Fatal(err)
	}
	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()
	data, _ := io.ReadAll(resp.Body)
	return resp.StatusCode, data
}

func TestCRUDFlow(t *testing.T) {
	srv := newTestAPI(t)

	code, body := do(t, "POST", srv.URL+"/todos", `{"title":"  learn Go  "}`)
	if code != http.StatusCreated {
		t.Fatalf("create: got %d %s", code, body)
	}
	var created Todo
	json.Unmarshal(body, &created)
	if created.ID != 1 || created.Title != "learn Go" || created.Done {
		t.Fatalf("unexpected created todo %+v", created)
	}
	if !created.CreatedAt.Equal(time.Date(2026, 12, 27, 10, 0, 0, 0, time.UTC)) {
		t.Errorf("created_at = %v", created.CreatedAt)
	}

	do(t, "POST", srv.URL+"/todos", `{"title":"learn Rust"}`)

	code, body = do(t, "GET", srv.URL+"/todos", "")
	var list []Todo
	json.Unmarshal(body, &list)
	if code != 200 || len(list) != 2 || list[1].Title != "learn Rust" {
		t.Fatalf("list: %d %s", code, body)
	}

	code, body = do(t, "PATCH", srv.URL+"/todos/1", `{"done":true}`)
	var patched Todo
	json.Unmarshal(body, &patched)
	if code != 200 || !patched.Done || patched.Title != "learn Go" {
		t.Fatalf("patch: %d %s", code, body)
	}

	code, _ = do(t, "DELETE", srv.URL+"/todos/1", "")
	if code != http.StatusNoContent {
		t.Fatalf("delete: got %d", code)
	}
	code, _ = do(t, "GET", srv.URL+"/todos/1", "")
	if code != http.StatusNotFound {
		t.Fatalf("get after delete: got %d", code)
	}
}

func TestBadRequests(t *testing.T) {
	srv := newTestAPI(t)
	cases := []struct {
		name, method, path, body string
		want                     int
	}{
		{"broken JSON", "POST", "/todos", `{"title":`, 400},
		{"unknown field", "POST", "/todos", `{"title":"x","owner":"me"}`, 400},
		{"empty title", "POST", "/todos", `{"title":"   "}`, 422},
		{"non-numeric id", "GET", "/todos/abc", "", 400},
		{"zero id", "GET", "/todos/0", "", 400},
		{"missing todo", "GET", "/todos/42", "", 404},
		{"patch missing", "PATCH", "/todos/42", `{"done":true}`, 404},
		{"delete missing", "DELETE", "/todos/42", "", 404},
		{"wrong method", "PUT", "/todos", "", 405},
		{"unknown path", "GET", "/nope", "", 404},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			code, body := do(t, c.method, srv.URL+c.path, c.body)
			if code != c.want {
				t.Errorf("got %d, want %d (body %s)", code, c.want, body)
			}
		})
	}
}

func TestConcurrentCreates(t *testing.T) {
	srv := newTestAPI(t)
	var wg sync.WaitGroup
	for i := 0; i < 50; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			do(t, "POST", srv.URL+"/todos", `{"title":"task"}`)
		}()
	}
	wg.Wait()
	_, body := do(t, "GET", srv.URL+"/todos", "")
	var list []Todo
	json.Unmarshal(body, &list)
	if len(list) != 50 {
		t.Fatalf("expected 50 todos, got %d", len(list))
	}
	seen := map[int]bool{}
	for _, td := range list {
		if seen[td.ID] {
			t.Fatalf("duplicate id %d", td.ID)
		}
		seen[td.ID] = true
	}
}
