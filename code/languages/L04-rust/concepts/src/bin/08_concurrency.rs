// 08_concurrency.rs: threads, move closures, channels, Arc and Mutex
// cargo run --bin 08_concurrency

use std::sync::mpsc;
use std::sync::{Arc, Mutex};
use std::thread;

fn is_prime(n: u64) -> bool {
    if n < 2 {
        return false;
    }
    let mut d = 2;
    while d * d <= n {
        if n % d == 0 {
            return false;
        }
        d += 1;
    }
    true
}

fn main() {
    // 1. Spawn threads and join them. `move` gives each thread its own copy of `id`.
    let mut handles = Vec::new();
    for id in 0..3 {
        handles.push(thread::spawn(move || id * 10));
    }
    let results: Vec<u64> = handles.into_iter().map(|h| h.join().unwrap()).collect();
    println!("thread results = {results:?}");

    // 2. Channels: many producers, one consumer. Split the prime search into 4 ranges.
    let (tx, rx) = mpsc::channel();
    let limit = 200_000u64;
    let workers = 4;
    for w in 0..workers {
        let tx = tx.clone();
        thread::spawn(move || {
            let start = w * limit / workers;
            let end = (w + 1) * limit / workers;
            let count = (start..end).filter(|&n| is_prime(n)).count();
            tx.send((w, count)).unwrap();
        });
    }
    drop(tx); // close our copy so the loop below ends when all workers finish
    let mut total = 0;
    let mut parts: Vec<(u64, usize)> = rx.iter().collect();
    parts.sort();
    for (w, c) in &parts {
        println!("worker {w} found {c} primes");
        total += c;
    }
    println!("primes below {limit}: {total}");

    // 3. Shared state: Arc (shared ownership across threads) + Mutex (one writer at a time)
    let counter = Arc::new(Mutex::new(0u64));
    let mut hs = Vec::new();
    for _ in 0..8 {
        let counter = Arc::clone(&counter);
        hs.push(thread::spawn(move || {
            for _ in 0..1000 {
                *counter.lock().unwrap() += 1;
            }
        }));
    }
    for h in hs {
        h.join().unwrap();
    }
    println!("counter = {} (always 8000, no data race possible)", *counter.lock().unwrap());

    // 4. Scoped threads can borrow local data safely because they must finish inside the scope
    let marks = vec![88, 74, 95, 58];
    let (sum, max) = thread::scope(|s| {
        let a = s.spawn(|| marks.iter().sum::<i32>());
        let b = s.spawn(|| *marks.iter().max().unwrap());
        (a.join().unwrap(), b.join().unwrap())
    });
    println!("scoped: sum = {sum}, max = {max}, marks still usable: {marks:?}");
}
