// 01_basics: variables, types, constants, control flow, functions.
// Run: go run ./01_basics
package main

import (
	"fmt"
	"math"
	"strings"
)

const Pi = 3.14159 // untyped constant

// iota counts up inside a const block: handy for enums
type Weekday int

const (
	Sunday Weekday = iota
	Monday
	Tuesday
)

// Functions can return several values. Named types come after the name.
func divmod(a, b int) (int, int) {
	return a / b, a % b
}

// Variadic function: nums is a slice
func sum(nums ...int) int {
	total := 0
	for _, n := range nums {
		total += n
	}
	return total
}

func main() {
	var age int = 21       // full form
	var city = "Bangalore" // type inferred
	cgpa := 7.6            // short form, only inside functions
	var count int          // zero value: 0
	var name string        // zero value: ""
	var ok bool            // zero value: false
	fmt.Println(age, city, cgpa, count, name == "", ok)

	// Types never convert silently: you must convert explicitly
	marks := 88
	pct := float64(marks) / 100
	fmt.Printf("pct=%.2f type=%T\n", pct, pct)

	// Sized integers, bytes and runes (a rune is a Unicode code point)
	var small int8 = 127
	small++ // wraps around silently to -128
	fmt.Println("int8 127+1 =", small, "| max int64 =", math.MaxInt64)
	word := "ನಮಸ್ಕಾರ"
	fmt.Println(len(word), "bytes,", len([]rune(word)), "runes")

	q, r := divmod(17, 5)
	fmt.Println("17 / 5 =", q, "remainder", r)
	_, onlyR := divmod(9, 4) // _ ignores a value
	fmt.Println("9 % 4 =", onlyR, "| sum:", sum(1, 2, 3, 4))
	fmt.Println("Monday =", Monday, "| Pi*2 =", Pi*2)

	// for is Go's only loop keyword
	for i := 0; i < 3; i++ {
		fmt.Print(i, " ")
	}
	n := 1
	for n < 100 { // like while
		n *= 3
	}
	fmt.Println("| first power of 3 over 100:", n)
	for i := range 3 { // range over an integer (Go 1.22+)
		fmt.Print("r", i, " ")
	}
	fmt.Println()

	// if can start with a short statement
	if g := grade(91); g == "O" {
		fmt.Println("outstanding")
	}

	// switch has no fall-through by default
	switch day := Tuesday; day {
	case Sunday:
		fmt.Println("rest")
	case Monday, Tuesday:
		fmt.Println("work day", day)
	default:
		fmt.Println("other")
	}

	// Functions are values; closures capture variables
	counter := makeCounter()
	counter()
	counter()
	fmt.Println("counter:", counter())
	fmt.Println(strings.ToUpper("go is simple"), strings.Repeat("=", 5))
}

func grade(m int) string {
	switch {
	case m >= 90:
		return "O"
	case m >= 80:
		return "A"
	default:
		return "B or below"
	}
}

func makeCounter() func() int {
	c := 0
	return func() int {
		c++
		return c
	}
}
