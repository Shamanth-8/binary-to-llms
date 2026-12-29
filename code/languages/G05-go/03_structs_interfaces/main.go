// 03_structs_interfaces: structs, methods, pointers, interfaces, embedding.
// Run: go run ./03_structs_interfaces
package main

import (
	"fmt"
	"math"
	"strings"
)

type Student struct {
	Name  string
	Marks int
}

// Value receiver: gets a copy, cannot change the original
func (s Student) Passed() bool { return s.Marks >= 40 }

// Pointer receiver: can change the original
func (s *Student) AddBonus(b int) { s.Marks = min(s.Marks+b, 100) }

// Implementing String() makes fmt print it nicely (the fmt.Stringer interface)
func (s Student) String() string { return fmt.Sprintf("%s(%d)", s.Name, s.Marks) }

// An interface lists methods. Any type with these methods satisfies it automatically.
type Shape interface {
	Area() float64
	Perimeter() float64
}

type Circle struct{ R float64 }
type Rect struct{ W, H float64 }

func (c Circle) Area() float64      { return math.Pi * c.R * c.R }
func (c Circle) Perimeter() float64 { return 2 * math.Pi * c.R }
func (r Rect) Area() float64        { return r.W * r.H }
func (r Rect) Perimeter() float64   { return 2 * (r.W + r.H) }

func describe(s Shape) string {
	// a type switch looks at the concrete type behind an interface value
	switch v := s.(type) {
	case Circle:
		return fmt.Sprintf("circle r=%.1f", v.R)
	case Rect:
		return fmt.Sprintf("rect %.0fx%.0f", v.W, v.H)
	default:
		return "unknown"
	}
}

// Embedding: Manager gets all of Employee's fields and methods
type Employee struct {
	Name string
	Team string
}

func (e Employee) Badge() string { return strings.ToUpper(e.Name) + " / " + e.Team }

type Manager struct {
	Employee
	Reports []string
}

func main() {
	s := Student{Name: "Kiran", Marks: 36}
	fmt.Println(s, "passed?", s.Passed())
	s.AddBonus(5) // Go takes &s for you
	fmt.Println(s, "passed?", s.Passed())

	p := &s      // pointer to the struct
	p.Marks = 90 // no -> needed, Go dereferences for you
	fmt.Println("through pointer:", s)

	shapes := []Shape{Circle{R: 1}, Rect{W: 3, H: 4}}
	total := 0.0
	for _, sh := range shapes {
		fmt.Printf("%-12s area=%.2f perimeter=%.2f\n", describe(sh), sh.Area(), sh.Perimeter())
		total += sh.Area()
	}
	fmt.Printf("total area %.2f\n", total)

	// Type assertion with comma ok
	var sh Shape = Rect{W: 2, H: 2}
	if r, ok := sh.(Rect); ok {
		fmt.Println("it is a Rect with width", r.W)
	}

	m := Manager{Employee: Employee{Name: "Asha", Team: "Platform"}, Reports: []string{"Ravi", "Meera"}}
	fmt.Println(m.Badge(), "manages", m.Reports, "| promoted field:", m.Name)

	// Anonymous struct, handy for one-off data such as test tables
	point := struct{ X, Y int }{3, 4}
	fmt.Printf("%+v\n", point)
}
