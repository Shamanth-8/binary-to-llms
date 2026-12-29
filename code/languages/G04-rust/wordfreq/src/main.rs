// main.rs: the command-line front end. Usage:
//   cargo run -- [FILE] [--top N] [--min-len N]
//   echo "some text" | cargo run -- --top 3
use std::io::{self, Read};
use std::process::ExitCode;
use wordfreq::{parse_args, report, ArgError};

const HELP: &str = "wordfreq: show the most common words\n\
usage: wordfreq [FILE] [-n|--top N] [-m|--min-len N]\n\
reads standard input when no FILE is given";

fn run() -> Result<String, Box<dyn std::error::Error>> {
    let cfg = parse_args(std::env::args().skip(1))?;
    let text = match &cfg.path {
        Some(p) => std::fs::read_to_string(p).map_err(|e| format!("cannot read {p}: {e}"))?,
        None => {
            let mut buf = String::new();
            io::stdin().read_to_string(&mut buf)?;
            buf
        }
    };
    Ok(report(&text, &cfg))
}

fn main() -> ExitCode {
    match run() {
        Ok(out) => {
            print!("{out}");
            ExitCode::SUCCESS
        }
        Err(e) if matches!(e.downcast_ref::<ArgError>(), Some(ArgError::HelpRequested)) => {
            println!("{HELP}");
            ExitCode::SUCCESS
        }
        Err(e) => {
            eprintln!("error: {e}\n{HELP}");
            ExitCode::from(2)
        }
    }
}
