// 02_ownership.rs: moves, clones, copies and drop
// cargo run --bin 02_ownership

struct Noisy(&'static str);

impl Drop for Noisy {
    fn drop(&mut self) {
        println!("  drop({}) called: memory freed here", self.0);
    }
}

fn takes_ownership(s: String) -> usize {
    println!("  takes_ownership got {s:?}");
    s.len()
} // s goes out of scope here and its heap memory is freed

fn gives_back(s: String) -> String {
    s // ownership moves back out to the caller
}

fn main() {
    // A String owns a heap buffer
    let s1 = String::from("Bangalore");
    let s2 = s1; // MOVE: s2 now owns the buffer, s1 is no longer usable
    // println!("{s1}"); // error[E0382]: borrow of moved value: `s1`
    println!("s2 = {s2}");

    // clone makes a real deep copy of the heap data
    let s3 = s2.clone();
    println!("s2 = {s2}, s3 = {s3}");

    // Simple stack-only types are Copy: assignment copies, no move
    let a = 10;
    let b = a;
    println!("a = {a}, b = {b} (i32 is Copy)");

    // Passing to a function moves too
    let len = takes_ownership(s3);
    println!("length was {len}; s3 is gone now");

    let s4 = gives_back(String::from("Mysuru"));
    println!("got back {s4}");

    // Drop runs automatically at the end of each scope, in reverse order
    println!("entering inner scope");
    {
        let _first = Noisy("first");
        let _second = Noisy("second");
        println!("  leaving inner scope");
    }
    println!("back in main");
}
