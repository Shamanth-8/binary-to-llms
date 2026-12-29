// tests/cli.rs: integration tests. Cargo builds the real binary and we run it.
use std::io::Write;
use std::process::{Command, Stdio};

const BIN: &str = env!("CARGO_BIN_EXE_wordfreq");

#[test]
fn reads_a_file() {
    let path = std::env::temp_dir().join("wordfreq_test_input.txt");
    std::fs::write(&path, "the fox and the dog and the cat").unwrap();
    let out = Command::new(BIN).arg(&path).args(["--top", "2"]).output().unwrap();
    std::fs::remove_file(&path).ok();
    assert!(out.status.success());
    let text = String::from_utf8(out.stdout).unwrap();
    assert_eq!(text, "8 words, 5 unique\nthe     3 ###\nand     2 ##\n");
}

#[test]
fn reads_stdin() {
    let mut child = Command::new(BIN)
        .args(["-n", "1"])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .spawn()
        .unwrap();
    child.stdin.take().unwrap().write_all(b"rust rust go").unwrap();
    let out = child.wait_with_output().unwrap();
    assert_eq!(String::from_utf8(out.stdout).unwrap(), "3 words, 2 unique\nrust     2 ##\n");
}

#[test]
fn bad_option_exits_with_2() {
    let out = Command::new(BIN).arg("--nope").output().unwrap();
    assert_eq!(out.status.code(), Some(2));
    assert!(String::from_utf8_lossy(&out.stderr).contains("unknown option --nope"));
}

#[test]
fn missing_file_is_an_error_not_a_panic() {
    let out = Command::new(BIN).arg("/no/such/file.txt").output().unwrap();
    assert_eq!(out.status.code(), Some(2));
    assert!(String::from_utf8_lossy(&out.stderr).contains("cannot read"));
}
