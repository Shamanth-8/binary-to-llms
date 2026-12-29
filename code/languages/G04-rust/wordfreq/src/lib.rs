//! wordfreq: count how often each word appears in some text.
//! The logic lives here in the library so it can be unit tested;
//! src/main.rs is a thin command-line wrapper around it.

use std::collections::HashMap;
use std::fmt;

/// Options the user can set from the command line.
#[derive(Debug, Clone, PartialEq)]
pub struct Config {
    pub top: usize,
    pub min_len: usize,
    pub path: Option<String>,
}

impl Default for Config {
    fn default() -> Self {
        Config { top: 10, min_len: 1, path: None }
    }
}

/// Everything that can go wrong while parsing arguments.
#[derive(Debug, PartialEq)]
pub enum ArgError {
    MissingValue(String),
    BadNumber { flag: String, value: String },
    Unknown(String),
    HelpRequested,
}

impl fmt::Display for ArgError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            ArgError::MissingValue(flag) => write!(f, "{flag} needs a value"),
            ArgError::BadNumber { flag, value } => write!(f, "{flag} expects a positive whole number, got {value:?}"),
            ArgError::Unknown(a) => write!(f, "unknown option {a}"),
            ArgError::HelpRequested => write!(f, "help requested"),
        }
    }
}

impl std::error::Error for ArgError {}

fn parse_positive(flag: &str, value: Option<String>) -> Result<usize, ArgError> {
    let value = value.ok_or_else(|| ArgError::MissingValue(flag.to_string()))?;
    match value.parse::<usize>() {
        Ok(n) if n > 0 => Ok(n),
        _ => Err(ArgError::BadNumber { flag: flag.to_string(), value }),
    }
}

/// Parse arguments (without the program name). Generic over any iterator of Strings,
/// so tests can pass a plain Vec and main can pass std::env::args().
pub fn parse_args<I: IntoIterator<Item = String>>(args: I) -> Result<Config, ArgError> {
    let mut cfg = Config::default();
    let mut it = args.into_iter();
    while let Some(arg) = it.next() {
        match arg.as_str() {
            "-n" | "--top" => cfg.top = parse_positive(&arg, it.next())?,
            "-m" | "--min-len" => cfg.min_len = parse_positive(&arg, it.next())?,
            "-h" | "--help" => return Err(ArgError::HelpRequested),
            s if s.starts_with('-') => return Err(ArgError::Unknown(arg)),
            _ => cfg.path = Some(arg),
        }
    }
    Ok(cfg)
}

/// True if `c` separates words: whitespace, ASCII punctuation other than the apostrophe,
/// or a character from Unicode's General Punctuation block (curly quotes, dashes, ellipsis).
/// We do NOT use `char::is_alphanumeric` to find word characters, because Kannada and Hindi
/// vowel signs are combining marks, not letters, and words like "ನಮಸ್ಕಾರ" would be cut apart.
fn is_separator(c: char) -> bool {
    c.is_whitespace() || (c.is_ascii_punctuation() && c != '\'') || ('\u{2000}'..='\u{206F}').contains(&c)
}

/// Split text into lower-case words.
pub fn words(text: &str) -> Vec<String> {
    text.split(is_separator)
        .map(|w| w.trim_matches('\''))
        .filter(|w| !w.is_empty())
        .map(|w| w.to_lowercase())
        .collect()
}

/// Count words of at least `min_len` characters.
pub fn count_words(text: &str, min_len: usize) -> HashMap<String, usize> {
    let mut freq = HashMap::new();
    for w in words(text) {
        if w.chars().count() >= min_len {
            *freq.entry(w).or_insert(0) += 1;
        }
    }
    freq
}

/// The `n` most common words, highest count first, ties broken alphabetically.
pub fn top_n(freq: &HashMap<String, usize>, n: usize) -> Vec<(&str, usize)> {
    let mut pairs: Vec<(&str, usize)> = freq.iter().map(|(w, &c)| (w.as_str(), c)).collect();
    pairs.sort_by(|a, b| b.1.cmp(&a.1).then_with(|| a.0.cmp(b.0)));
    pairs.truncate(n);
    pairs
}

/// Format the report as text, with a small bar chart.
pub fn report(text: &str, cfg: &Config) -> String {
    let freq = count_words(text, cfg.min_len);
    let total: usize = freq.values().sum();
    let mut out = format!("{} words, {} unique\n", total, freq.len());
    let top = top_n(&freq, cfg.top);
    let width = top.iter().map(|(w, _)| w.chars().count()).max().unwrap_or(0);
    for (word, count) in top {
        let pad = width - word.chars().count();
        out.push_str(&format!("{word}{} {count:>5} {}\n", " ".repeat(pad), "#".repeat(count.min(40))));
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    fn args(list: &[&str]) -> Vec<String> {
        list.iter().map(|s| s.to_string()).collect()
    }

    #[test]
    fn splits_and_lowercases() {
        assert_eq!(words("Hello, World! It's Rust."), vec!["hello", "world", "it's", "rust"]);
    }

    #[test]
    fn handles_unicode_and_quotes() {
        assert_eq!(words("'quoted' café ನಮಸ್ಕಾರ"), vec!["quoted", "café", "ನಮಸ್ಕಾರ"]);
    }

    #[test]
    fn empty_text_has_no_words() {
        assert!(words("  ...  ").is_empty());
        assert!(count_words("", 1).is_empty());
    }

    #[test]
    fn counts_with_min_len() {
        let f = count_words("a bb a ccc bb a", 2);
        assert_eq!(f.get("a"), None);
        assert_eq!(f["bb"], 2);
        assert_eq!(f["ccc"], 1);
    }

    #[test]
    fn top_n_sorts_by_count_then_word() {
        let f = count_words("b a b c a b d", 1);
        assert_eq!(top_n(&f, 3), vec![("b", 3), ("a", 2), ("c", 1)]);
    }

    #[test]
    fn parses_good_args() {
        let cfg = parse_args(args(&["notes.txt", "--top", "3", "-m", "4"])).unwrap();
        assert_eq!(cfg, Config { top: 3, min_len: 4, path: Some("notes.txt".into()) });
        assert_eq!(parse_args(args(&[])).unwrap(), Config::default());
    }

    #[test]
    fn rejects_bad_args() {
        assert_eq!(parse_args(args(&["--top"])), Err(ArgError::MissingValue("--top".into())));
        assert_eq!(
            parse_args(args(&["-n", "0"])),
            Err(ArgError::BadNumber { flag: "-n".into(), value: "0".into() })
        );
        assert_eq!(parse_args(args(&["--wat"])), Err(ArgError::Unknown("--wat".into())));
    }

    #[test]
    fn report_looks_right() {
        let cfg = Config { top: 2, ..Config::default() };
        let r = report("go rust go rust go", &cfg);
        assert_eq!(r, "5 words, 2 unique\ngo       3 ###\nrust     2 ##\n");
    }
}
