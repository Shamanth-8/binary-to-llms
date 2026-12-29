// 06_generics: type parameters (Go 1.18+).
// Run: go run ./06_generics
package main

import (
	"cmp"
	"fmt"
	"strings"
)

// Map works for any input type T and output type U
func Map[T, U any](items []T, f func(T) U) []U {
	out := make([]U, 0, len(items))
	for _, it := range items {
		out = append(out, f(it))
	}
	return out
}

func Filter[T any](items []T, keep func(T) bool) []T {
	var out []T
	for _, it := range items {
		if keep(it) {
			out = append(out, it)
		}
	}
	return out
}

// cmp.Ordered is a constraint: any type that supports < and >
func Max[T cmp.Ordered](items ...T) T {
	best := items[0]
	for _, it := range items[1:] {
		if it > best {
			best = it
		}
	}
	return best
}

// A custom constraint using a type set
type Number interface {
	~int | ~int64 | ~float64
}

func Sum[T Number](items []T) T {
	var total T
	for _, it := range items {
		total += it
	}
	return total
}

// A generic type: a stack of anything
type Stack[T any] struct{ items []T }

func (s *Stack[T]) Push(v T) { s.items = append(s.items, v) }
func (s *Stack[T]) Pop() (T, bool) {
	var zero T
	if len(s.items) == 0 {
		return zero, false
	}
	v := s.items[len(s.items)-1]
	s.items = s.items[:len(s.items)-1]
	return v, true
}

func main() {
	names := []string{"asha", "ravi", "meera"}
	fmt.Println(Map(names, strings.ToUpper))
	fmt.Println(Map(names, func(s string) int { return len(s) }))
	fmt.Println(Filter([]int{88, 74, 95, 58}, func(m int) bool { return m >= 75 }))
	fmt.Println(Max(3, 9, 2), Max("go", "rust", "c"), Max(1.5, 0.5))
	fmt.Println(Sum([]float64{1.5, 2.25}), Sum([]int{1, 2, 3}))

	var st Stack[string]
	st.Push("first")
	st.Push("second")
	v, _ := st.Pop()
	fmt.Println("popped", v)
}
