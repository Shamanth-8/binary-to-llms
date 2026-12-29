// 09_unsafe_ffi.rs: raw pointers, unsafe blocks, and calling C functions from libc
// cargo run --bin 09_unsafe_ffi

use std::ffi::{CStr, CString};
use std::os::raw::{c_char, c_int};

// Declare functions that live in the C standard library (linked automatically on Linux)
extern "C" {
    fn abs(x: c_int) -> c_int;
    fn strlen(s: *const c_char) -> usize;
    fn atoi(s: *const c_char) -> c_int;
}

// A safe wrapper: the unsafe part is small, checked once, and hidden behind a safe API
fn c_strlen(s: &str) -> usize {
    let c = CString::new(s).expect("no interior NUL bytes");
    unsafe { strlen(c.as_ptr()) }
}

// Expose a Rust function to C: no name mangling, C calling convention
#[no_mangle]
pub extern "C" fn rust_square(x: c_int) -> c_int {
    x * x
}

fn main() {
    // Raw pointers can be created in safe code, but only dereferenced in unsafe code
    let mut value = 10;
    let p = &mut value as *mut i32;
    unsafe {
        *p += 5;
    }
    println!("value through raw pointer = {value}");

    unsafe {
        println!("C abs(-42) = {}", abs(-42));
        let num = CString::new("2026").unwrap();
        println!("C atoi(\"2026\") = {}", atoi(num.as_ptr()));
    }
    println!("C strlen via safe wrapper = {}", c_strlen("Bangalore"));

    // Reading a C string back into Rust
    let owned = CString::new("hello from C land").unwrap();
    let back: &CStr = owned.as_c_str();
    println!("CStr -> &str = {}", back.to_str().unwrap());
    println!("rust_square(12) = {}", rust_square(12));
}
