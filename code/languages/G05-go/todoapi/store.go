// Package todoapi is a small JSON REST API for to-do items, using only the standard library.
package todoapi

import (
	"errors"
	"sort"
	"sync"
	"time"
)

// Todo is one item. The struct tags control the JSON field names.
type Todo struct {
	ID        int       `json:"id"`
	Title     string    `json:"title"`
	Done      bool      `json:"done"`
	CreatedAt time.Time `json:"created_at"`
}

var ErrNotFound = errors.New("todo not found")

// Store keeps todos in memory. The mutex makes it safe to use from many
// goroutines at once, which matters because net/http runs each request in its own goroutine.
type Store struct {
	mu     sync.Mutex
	nextID int
	items  map[int]Todo
	now    func() time.Time // swappable clock, so tests can be predictable
}

func NewStore() *Store {
	return &Store{nextID: 1, items: map[int]Todo{}, now: time.Now}
}

func (s *Store) Create(title string) Todo {
	s.mu.Lock()
	defer s.mu.Unlock()
	t := Todo{ID: s.nextID, Title: title, CreatedAt: s.now().UTC()}
	s.items[t.ID] = t
	s.nextID++
	return t
}

func (s *Store) Get(id int) (Todo, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	t, ok := s.items[id]
	if !ok {
		return Todo{}, ErrNotFound
	}
	return t, nil
}

func (s *Store) List() []Todo {
	s.mu.Lock()
	defer s.mu.Unlock()
	out := make([]Todo, 0, len(s.items))
	for _, t := range s.items {
		out = append(out, t)
	}
	sort.Slice(out, func(i, j int) bool { return out[i].ID < out[j].ID })
	return out
}

// Update changes the title and/or done flag. nil means "leave as it is".
func (s *Store) Update(id int, title *string, done *bool) (Todo, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	t, ok := s.items[id]
	if !ok {
		return Todo{}, ErrNotFound
	}
	if title != nil {
		t.Title = *title
	}
	if done != nil {
		t.Done = *done
	}
	s.items[id] = t
	return t, nil
}

func (s *Store) Delete(id int) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, ok := s.items[id]; !ok {
		return ErrNotFound
	}
	delete(s.items, id)
	return nil
}
