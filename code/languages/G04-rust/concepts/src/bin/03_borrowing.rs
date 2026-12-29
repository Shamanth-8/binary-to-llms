// 03_borrowing.rs: references, &mut, slices and lifetimes
// cargo run --bin 03_borrowing

fn length(s: &String) -> usize {
    s.len() // we can read through a shared reference
}

fn shout(s: &mut String) {
    s.push('!'); // we can change through a mutable reference
}

// &str is a string slice: a view into some string data
fn first_word(s: &str) -> &str {
    match s.find(' ') {
        Some(i) => &s[..i],
        None => s,
    }
}

// The lifetime 'a says: the result lives as long as BOTH inputs do
fn longer<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() >= y.len() { x } else { y }
}

// A struct holding a reference needs a lifetime too
struct Highlight<'a> {
    text: &'a str,
}

fn main() {
    let mut city = String::from("Bengaluru");
    println!("length = {}", length(&city)); // borrow, city still ours
    shout(&mut city);
    println!("after shout: {city}");

    // Many readers at once is fine
    let r1 = &city;
    let r2 = &city;
    println!("r1 = {r1}, r2 = {r2}");
    // r1 and r2 are not used after this line, so a mutable borrow is now allowed
    let r3 = &mut city;
    r3.push_str(" rocks");
    println!("r3 = {r3}");

    let sentence = String::from("hello rust world");
    println!("first word = {}", first_word(&sentence));
    println!("first word of a literal = {}", first_word("single"));

    let marks = [88, 74, 95, 58, 91];
    let middle: &[i32] = &marks[1..4]; // array slice
    println!("middle = {middle:?}");

    let a = String::from("short");
    let result;
    {
        let b = String::from("much longer");
        result = longer(&a, &b);
        println!("longer = {result}"); // fine: b is still alive here
    }

    let note = String::from("Ownership is the key idea. The rest follows.");
    let h = Highlight { text: first_word(&note) };
    println!("highlight = {}", h.text);
}
