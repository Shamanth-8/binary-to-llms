// 05_errors.rs: Result, the ? operator, custom error types
// cargo run --bin 05_errors

use std::fmt;
use std::fs;
use std::num::ParseIntError;

#[derive(Debug)]
enum GradeError {
    Io(std::io::Error),
    Parse { line: usize, source: ParseIntError },
    OutOfRange { line: usize, value: i64 },
}

impl fmt::Display for GradeError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            GradeError::Io(e) => write!(f, "could not read file: {e}"),
            GradeError::Parse { line, source } => write!(f, "line {line}: {source}"),
            GradeError::OutOfRange { line, value } => write!(f, "line {line}: {value} is not between 0 and 100"),
        }
    }
}

impl std::error::Error for GradeError {}

// From lets ? convert an io::Error into our error automatically
impl From<std::io::Error> for GradeError {
    fn from(e: std::io::Error) -> Self {
        GradeError::Io(e)
    }
}

fn parse_marks(text: &str) -> Result<Vec<u8>, GradeError> {
    let mut out = Vec::new();
    for (i, raw) in text.lines().enumerate() {
        let raw = raw.trim();
        if raw.is_empty() {
            continue;
        }
        let value: i64 = raw.parse().map_err(|e| GradeError::Parse { line: i + 1, source: e })?;
        if !(0..=100).contains(&value) {
            return Err(GradeError::OutOfRange { line: i + 1, value });
        }
        out.push(value as u8);
    }
    Ok(out)
}

fn average_from_file(path: &str) -> Result<f64, GradeError> {
    let text = fs::read_to_string(path)?; // ? returns early with the error if it failed
    let marks = parse_marks(&text)?;
    let total: u32 = marks.iter().map(|&m| m as u32).sum();
    Ok(total as f64 / marks.len().max(1) as f64)
}

fn main() {
    let dir = std::env::temp_dir();
    let good = dir.join("l04_good.txt");
    let bad = dir.join("l04_bad.txt");
    fs::write(&good, "88\n74\n95\n58\n").unwrap();
    fs::write(&bad, "88\nseventy\n").unwrap();

    for path in [good.to_str().unwrap(), bad.to_str().unwrap(), "/definitely/missing.txt"] {
        match average_from_file(path) {
            Ok(avg) => println!("average = {avg:.2}"),
            Err(e) => println!("error: {e}"),
        }
    }
    match parse_marks("50\n150\n") {
        Ok(v) => println!("{v:?}"),
        Err(e) => println!("error: {e}"),
    }

    // unwrap and expect panic on error: fine in quick experiments and tests, avoid in real code
    let n: i32 = "7".parse().expect("a number");
    println!("parsed {n}");

    fs::remove_file(good).ok();
    fs::remove_file(bad).ok();
}
