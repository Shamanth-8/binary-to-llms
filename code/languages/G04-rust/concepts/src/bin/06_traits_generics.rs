// 06_traits_generics.rs: traits, generics, trait objects
// cargo run --bin 06_traits_generics

use std::fmt::Display;

// A trait is a set of methods a type promises to provide (like an interface)
trait Describe {
    fn name(&self) -> String;
    // a default method: types get it for free and may override it
    fn describe(&self) -> String {
        format!("This is {}", self.name())
    }
}

struct Laptop {
    model: String,
    ram_gb: u32,
}
struct Phone {
    model: String,
}

impl Describe for Laptop {
    fn name(&self) -> String {
        format!("{} laptop", self.model)
    }
    fn describe(&self) -> String {
        format!("{} with {} GB RAM", self.name(), self.ram_gb)
    }
}
impl Describe for Phone {
    fn name(&self) -> String {
        format!("{} phone", self.model)
    }
}

// Generic function with a trait bound: T can be any type that implements PartialOrd + Copy
fn largest<T: PartialOrd + Copy>(items: &[T]) -> T {
    let mut best = items[0];
    for &item in items {
        if item > best {
            best = item;
        }
    }
    best
}

// impl Trait in argument position: same idea, shorter to write
fn announce(item: &impl Describe) {
    println!("announce: {}", item.describe());
}

// A generic struct
#[derive(Debug)]
struct Pair<T> {
    a: T,
    b: T,
}

impl<T: PartialOrd + Display> Pair<T> {
    fn bigger(&self) -> &T {
        if self.a >= self.b { &self.a } else { &self.b }
    }
}

// Implementing a standard library trait: Display controls how {} prints
struct Rupees(u64);
impl Display for Rupees {
    fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
        write!(f, "Rs {}.{:02}", self.0 / 100, self.0 % 100)
    }
}

fn main() {
    let lap = Laptop { model: "ThinkPad".into(), ram_gb: 16 };
    let ph = Phone { model: "Pixel".into() };
    announce(&lap);
    announce(&ph);

    // Trait objects: a Vec of different types behind one trait (dynamic dispatch)
    let things: Vec<Box<dyn Describe>> = vec![Box::new(lap), Box::new(ph)];
    for t in &things {
        println!("dyn: {}", t.describe());
    }

    println!("largest i32 = {}", largest(&[3, 9, 2, 7]));
    println!("largest f64 = {}", largest(&[1.5, 0.2, 8.25]));
    println!("largest char = {}", largest(&['r', 'u', 's', 't']));

    let p = Pair { a: "go", b: "rust" };
    println!("{p:?} bigger = {}", p.bigger());
    println!("price = {}", Rupees(149_950));
}
