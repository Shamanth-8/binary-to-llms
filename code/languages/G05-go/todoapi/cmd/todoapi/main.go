// todoapi server. Run: go run ./todoapi/cmd/todoapi
// Then in another terminal:
//
//	curl -s -X POST localhost:8080/todos -d '{"title":"learn Go"}'
//	curl -s localhost:8080/todos
package main

import (
	"log"
	"net/http"
	"time"

	"example.com/l05/todoapi"
)

func main() {
	todoapi.Logger = func(method, path string, status int) {
		log.Printf("%s %s -> %d", method, path, status)
	}
	srv := &http.Server{
		Addr:              "127.0.0.1:8080",
		Handler:           todoapi.NewHandler(todoapi.NewStore()),
		ReadHeaderTimeout: 5 * time.Second, // protects against very slow clients
	}
	log.Println("listening on http://127.0.0.1:8080")
	log.Fatal(srv.ListenAndServe())
}
