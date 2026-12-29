// UNTESTED here (see DemoApplication.java). Try it with:
//   curl http://localhost:8080/api/accounts
//   curl -X POST -H "Content-Type: application/json" -d '{"owner":"Asha","balance":1000}' http://localhost:8080/api/accounts
package com.example.demo;

import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController                         // every method returns data (turned into JSON), not a web page
@RequestMapping("/api/accounts")        // all URLs in this class start with /api/accounts
public class AccountController {

    record Account(long id, String owner, long balance) {}   // Jackson turns records into JSON
    record NewAccount(String owner, long balance) {}

    private final Map<Long, Account> store = new ConcurrentHashMap<>();
    private final AtomicLong ids = new AtomicLong(1);

    @GetMapping                          // GET /api/accounts
    public List<Account> all() {
        return List.copyOf(store.values());
    }

    @GetMapping("/{id}")                 // GET /api/accounts/1
    public Account one(@PathVariable long id) {
        Account a = store.get(id);
        if (a == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "no account " + id);
        return a;
    }

    @PostMapping                         // POST /api/accounts with a JSON body
    @ResponseStatus(HttpStatus.CREATED)
    public Account create(@RequestBody NewAccount req) {
        long id = ids.getAndIncrement();
        Account a = new Account(id, req.owner(), req.balance());
        store.put(id, a);
        return a;
    }
}
