// 02_slices_maps: arrays, slices, append, maps.
// Run: go run ./02_slices_maps
package main

import (
	"fmt"
	"slices"
	"sort"
	"strings"
)

func main() {
	// An array has a fixed length that is part of its type
	var arr [4]int = [4]int{88, 74, 95, 58}
	fmt.Println("array:", arr, "len", len(arr))

	// A slice is a window onto an array: pointer + length + capacity
	s := arr[1:3]
	fmt.Println("slice arr[1:3]:", s, "len", len(s), "cap", cap(s))
	s[0] = 100 // changes the underlying array too!
	fmt.Println("after s[0]=100, arr =", arr)

	// append grows a slice; when capacity runs out, it copies to a bigger array
	var marks []int // nil slice, len 0
	for i := range 10 {
		marks = append(marks, i*10)
		if i < 5 || i == 9 {
			fmt.Printf("len=%d cap=%d\n", len(marks), cap(marks))
		}
	}

	// make preallocates
	buf := make([]string, 0, 3)
	buf = append(buf, "go", "rust", "js")
	fmt.Println(buf, strings.Join(buf, "+"))

	// Copy a slice when you need independent data
	clone := slices.Clone(buf)
	clone[0] = "GO"
	fmt.Println("original", buf, "clone", clone)
	fmt.Println("contains rust?", slices.Contains(buf, "rust"), "| index of js:", slices.Index(buf, "js"))

	// Sorting
	nums := []int{5, 2, 9, 1}
	slices.Sort(nums)
	fmt.Println("sorted:", nums)

	// Maps: hash tables
	ages := map[string]int{"Asha": 21, "Ravi": 22}
	ages["Meera"] = 20
	delete(ages, "Ravi")
	v, found := ages["Ravi"] // the "comma ok" idiom
	fmt.Println("Ravi:", v, found, "| len:", len(ages))

	// Map iteration order is random on purpose; sort keys for stable output
	text := "the cat and the dog and the bird"
	freq := map[string]int{}
	for _, w := range strings.Fields(text) {
		freq[w]++ // missing keys read as the zero value
	}
	keys := make([]string, 0, len(freq))
	for k := range freq {
		keys = append(keys, k)
	}
	sort.Slice(keys, func(i, j int) bool {
		if freq[keys[i]] != freq[keys[j]] {
			return freq[keys[i]] > freq[keys[j]]
		}
		return keys[i] < keys[j]
	})
	for _, k := range keys {
		fmt.Printf("%-5s %d\n", k, freq[k])
	}

	// 2D slice
	grid := make([][]rune, 3)
	for i := range grid {
		grid[i] = []rune(strings.Repeat(".", 4))
	}
	grid[1][2] = '#'
	for _, row := range grid {
		fmt.Println(string(row))
	}
}
