// 07_collections_iterators.rs: Vec, String, HashMap, HashSet, iterators and closures
// cargo run --bin 07_collections_iterators

use std::collections::{HashMap, HashSet};

fn main() {
    // Vec<T>: a growable array on the heap
    let mut marks: Vec<u32> = Vec::new();
    marks.push(88);
    marks.extend([74, 95, 58]);
    println!("marks = {marks:?}, len = {}, capacity >= len: {}", marks.len(), marks.capacity() >= marks.len());
    println!("get(10) = {:?} (no crash, just None)", marks.get(10));

    // Iterator adapters are lazy; collect/sum/count actually run them
    let doubled: Vec<u32> = marks.iter().map(|m| m * 2).collect();
    let passed: Vec<&u32> = marks.iter().filter(|&&m| m >= 60).collect();
    let total: u32 = marks.iter().sum();
    println!("doubled = {doubled:?}, passed = {passed:?}, total = {total}");

    let max = marks.iter().max().unwrap();
    let pos = marks.iter().position(|m| m == max).unwrap();
    println!("max {max} at index {pos}");

    // Closures capture variables from their surroundings
    let pass_mark = 60;
    let is_pass = |m: &u32| *m >= pass_mark;
    println!("count passing = {}", marks.iter().filter(|m| is_pass(m)).count());

    // A closure that changes captured state needs mut
    let mut calls = 0;
    let mut tick = || calls += 1;
    tick();
    tick();
    println!("calls = {calls}");

    // String vs &str, and chars
    let mut s = String::from("ನಮಸ್ಕಾರ");
    s.push_str(" Rust");
    println!("{s}: {} bytes but {} chars", s.len(), s.chars().count());

    // HashMap: count words
    let text = "the cat and the dog and the bird";
    let mut freq: HashMap<&str, usize> = HashMap::new();
    for w in text.split_whitespace() {
        *freq.entry(w).or_insert(0) += 1;
    }
    let mut pairs: Vec<(&str, usize)> = freq.into_iter().collect();
    pairs.sort_by(|a, b| b.1.cmp(&a.1).then(a.0.cmp(b.0)));
    println!("word counts = {pairs:?}");

    // HashSet: unique items
    let langs: HashSet<&str> = ["rust", "go", "rust", "js", "go"].into_iter().collect();
    let mut sorted: Vec<_> = langs.iter().collect();
    sorted.sort();
    println!("unique = {sorted:?}");

    // zip, enumerate, chain, windows
    let names = ["Asha", "Ravi", "Meera"];
    for (i, (n, m)) in names.iter().zip(&marks).enumerate() {
        println!("{}. {n} = {m}", i + 1);
    }
    let rising: Vec<bool> = marks.windows(2).map(|w| w[1] > w[0]).collect();
    println!("rising pairs = {rising:?}");
}
