package todoapi

import (
	"encoding/json"
	"errors"
	"net/http"
	"strconv"
	"strings"
)

// NewHandler wires the routes. Method and path patterns like "GET /todos/{id}" need Go 1.22+.
func NewHandler(store *Store) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	})
	mux.HandleFunc("GET /todos", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, store.List())
	})
	mux.HandleFunc("POST /todos", func(w http.ResponseWriter, r *http.Request) {
		var body struct {
			Title string `json:"title"`
		}
		if err := decode(r, &body); err != nil {
			writeError(w, http.StatusBadRequest, err.Error())
			return
		}
		title := strings.TrimSpace(body.Title)
		if title == "" || len(title) > 200 {
			writeError(w, http.StatusUnprocessableEntity, "title must be 1 to 200 characters")
			return
		}
		writeJSON(w, http.StatusCreated, store.Create(title))
	})
	mux.HandleFunc("GET /todos/{id}", withID(func(w http.ResponseWriter, r *http.Request, id int) {
		t, err := store.Get(id)
		if err != nil {
			writeError(w, http.StatusNotFound, err.Error())
			return
		}
		writeJSON(w, http.StatusOK, t)
	}))
	mux.HandleFunc("PATCH /todos/{id}", withID(func(w http.ResponseWriter, r *http.Request, id int) {
		// pointers let us tell "field missing" (nil) apart from "field set to false or empty"
		var body struct {
			Title *string `json:"title"`
			Done  *bool   `json:"done"`
		}
		if err := decode(r, &body); err != nil {
			writeError(w, http.StatusBadRequest, err.Error())
			return
		}
		if body.Title != nil {
			trimmed := strings.TrimSpace(*body.Title)
			if trimmed == "" || len(trimmed) > 200 {
				writeError(w, http.StatusUnprocessableEntity, "title must be 1 to 200 characters")
				return
			}
			body.Title = &trimmed
		}
		t, err := store.Update(id, body.Title, body.Done)
		if errors.Is(err, ErrNotFound) {
			writeError(w, http.StatusNotFound, err.Error())
			return
		}
		writeJSON(w, http.StatusOK, t)
	}))
	mux.HandleFunc("DELETE /todos/{id}", withID(func(w http.ResponseWriter, r *http.Request, id int) {
		if err := store.Delete(id); err != nil {
			writeError(w, http.StatusNotFound, err.Error())
			return
		}
		w.WriteHeader(http.StatusNoContent)
	}))
	return logRequests(mux)
}

// withID is a small adapter: it parses {id} and rejects anything that is not a positive integer.
func withID(next func(http.ResponseWriter, *http.Request, int)) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id, err := strconv.Atoi(r.PathValue("id"))
		if err != nil || id < 1 {
			writeError(w, http.StatusBadRequest, "id must be a positive integer")
			return
		}
		next(w, r, id)
	}
}

func decode(r *http.Request, dst any) error {
	r.Body = http.MaxBytesReader(nil, r.Body, 1<<20) // refuse bodies over 1 MB
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	if err := dec.Decode(dst); err != nil {
		return errors.New("invalid JSON body: " + err.Error())
	}
	return nil
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(v)
}

func writeError(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]string{"error": msg})
}

// Logger is replaced in tests to keep output quiet.
var Logger = func(method, path string, status int) {}

type statusRecorder struct {
	http.ResponseWriter
	status int
}

func (s *statusRecorder) WriteHeader(code int) {
	s.status = code
	s.ResponseWriter.WriteHeader(code)
}

// logRequests is middleware: it wraps every request with extra behaviour.
func logRequests(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		rec := &statusRecorder{ResponseWriter: w, status: http.StatusOK}
		next.ServeHTTP(rec, r)
		Logger(r.Method, r.URL.Path, rec.status)
	})
}
