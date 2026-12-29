// 01_variables.rs: variables, mutability, shadowing, basic types, control flow
// cargo run --bin 01_variables

fn main() {
    let x = 5; // immutable by default
    // x = 6;  // error[E0384]: cannot assign twice to immutable variable `x`
    let mut count = 0; // `mut` opts in to change
    count += 1;
    println!("x = {x}, count = {count}");

    // Shadowing: a new variable with the same name, can even change type
    let input = "42";
    let input: i32 = input.parse().expect("not a number");
    println!("input + 1 = {}", input + 1);

    // Scalar types with their sizes
    let a: i8 = -128; // signed 8-bit
    let b: u8 = 255; // unsigned 8-bit
    let c: i64 = 8_000_000_000; // underscores for readability
    let d: f64 = 9.81;
    let e: bool = true;
    let f: char = 'ಕ'; // a char is a 4-byte Unicode scalar value
    println!("{a} {b} {c} {d} {e} {f}  size_of::<char>() = {}", std::mem::size_of::<char>());

    // Overflow is caught: checked_add returns None instead of wrapping silently
    println!("255u8.checked_add(1) = {:?}", b.checked_add(1));
    println!("255u8.wrapping_add(1) = {}", b.wrapping_add(1));

    // Tuples and arrays
    let point: (i32, f64) = (3, 4.5);
    let (px, py) = point; // destructuring
    let marks = [88, 74, 95, 58];
    println!("point = ({px}, {py}), first mark = {}, len = {}", marks[0], marks.len());

    // if is an expression: it produces a value
    let grade = if marks[2] >= 90 { "O" } else { "A" };
    println!("grade = {grade}");

    // Loops
    for m in marks {
        print!("{m} ");
    }
    println!();
    for i in 1..=3 {
        print!("{i} ");
    }
    println!();
    let mut n = 27u64;
    let mut steps = 0;
    while n != 1 {
        n = if n % 2 == 0 { n / 2 } else { 3 * n + 1 };
        steps += 1;
    }
    println!("Collatz steps for 27: {steps}");

    // loop with break value
    let mut tries = 0;
    let found = loop {
        tries += 1;
        if tries * tries > 50 {
            break tries;
        }
    };
    println!("first number whose square passes 50: {found}");
    println!("square(12) = {}", square(12));
}

// The last expression without a semicolon is the return value
fn square(n: i32) -> i32 {
    n * n
}
