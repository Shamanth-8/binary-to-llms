// 04_errors_defer: errors as values, wrapping, errors.Is/As, defer, panic and recover.
// Run: go run ./04_errors_defer
package main

import (
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strconv"
	"strings"
)

// A sentinel error: a fixed value callers can compare against
var ErrEmpty = errors.New("no marks found")

// A custom error type carries extra details
type RangeError struct {
	Line  int
	Value int
}

func (e *RangeError) Error() string {
	return fmt.Sprintf("line %d: %d is not between 0 and 100", e.Line, e.Value)
}

func parseMarks(text string) ([]int, error) {
	var out []int
	for i, line := range strings.Split(text, "\n") {
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		n, err := strconv.Atoi(line)
		if err != nil {
			// %w wraps the original error so callers can still inspect it
			return nil, fmt.Errorf("line %d: %w", i+1, err)
		}
		if n < 0 || n > 100 {
			return nil, &RangeError{Line: i + 1, Value: n}
		}
		out = append(out, n)
	}
	if len(out) == 0 {
		return nil, ErrEmpty
	}
	return out, nil
}

func averageFromFile(path string) (float64, error) {
	f, err := os.Open(path)
	if err != nil {
		return 0, fmt.Errorf("average: %w", err)
	}
	defer f.Close() // runs when this function returns, whatever path it takes

	data, err := io.ReadAll(f)
	if err != nil {
		return 0, err
	}
	marks, err := parseMarks(string(data))
	if err != nil {
		return 0, fmt.Errorf("average of %s: %w", filepath.Base(path), err)
	}
	total := 0
	for _, m := range marks {
		total += m
	}
	return float64(total) / float64(len(marks)), nil
}

func safeDivide(a, b int) (result int, err error) {
	defer func() {
		if r := recover(); r != nil { // recover stops a panic inside a deferred function
			err = fmt.Errorf("recovered: %v", r)
		}
	}()
	return a / b, nil
}

func main() {
	dir, _ := os.MkdirTemp("", "l05-")
	defer os.RemoveAll(dir) // deferred calls run last-in, first-out at the end of main

	files := map[string]string{"good.txt": "88\n74\n95\n58\n", "word.txt": "88\nseventy\n", "big.txt": "50\n150\n", "empty.txt": "\n"}
	for _, name := range []string{"good.txt", "word.txt", "big.txt", "empty.txt", "missing.txt"} {
		path := filepath.Join(dir, name)
		if content, ok := files[name]; ok {
			os.WriteFile(path, []byte(content), 0o644)
		}
		avg, err := averageFromFile(path)
		var rangeErr *RangeError
		switch {
		case err == nil:
			fmt.Printf("%-11s average %.2f\n", name, avg)
		case errors.Is(err, ErrEmpty):
			fmt.Printf("%-11s empty file: %v\n", name, err)
		case errors.As(err, &rangeErr):
			fmt.Printf("%-11s bad value %d on line %d\n", name, rangeErr.Value, rangeErr.Line)
		case errors.Is(err, os.ErrNotExist):
			fmt.Printf("%-11s does not exist\n", name)
		default:
			fmt.Printf("%-11s error: %v\n", name, err)
		}
	}

	for i := 1; i <= 3; i++ {
		defer fmt.Println("deferred", i)
	}
	fmt.Println(safeDivide(10, 2))
	fmt.Println(safeDivide(1, 0))
	fmt.Println("end of main, now the deferred calls run:")
}
