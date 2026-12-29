// 04_structs_enums.rs: structs, methods, enums, match, Option
// cargo run --bin 04_structs_enums

#[derive(Debug, Clone, PartialEq)]
struct Student {
    name: String,
    marks: u32,
}

impl Student {
    // associated function (like a static method), often called new
    fn new(name: &str, marks: u32) -> Self {
        Student { name: name.to_string(), marks }
    }
    // method: takes &self
    fn passed(&self) -> bool {
        self.marks >= 40
    }
    // method that changes the struct: takes &mut self
    fn add_bonus(&mut self, bonus: u32) {
        self.marks = (self.marks + bonus).min(100);
    }
}

// An enum: a value is exactly ONE of these variants, and variants can carry data
#[derive(Debug)]
enum Shape {
    Circle { radius: f64 },
    Rectangle { w: f64, h: f64 },
    Triangle(f64, f64, f64),
}

impl Shape {
    fn area(&self) -> f64 {
        match self {
            Shape::Circle { radius } => std::f64::consts::PI * radius * radius,
            Shape::Rectangle { w, h } => w * h,
            Shape::Triangle(a, b, c) => {
                let s = (a + b + c) / 2.0; // Heron's formula
                (s * (s - a) * (s - b) * (s - c)).sqrt()
            }
        }
    }
}

enum Command {
    Add(String),
    Remove(usize),
    List,
    Quit,
}

fn describe(cmd: &Command) -> String {
    // match must cover every variant: forget one and it will not compile
    match cmd {
        Command::Add(text) => format!("add {text:?}"),
        Command::Remove(i) if *i == 0 => "remove: ids start at 1".to_string(),
        Command::Remove(i) => format!("remove #{i}"),
        Command::List => "list".to_string(),
        Command::Quit => "quit".to_string(),
    }
}

fn find<'a>(students: &'a [Student], name: &str) -> Option<&'a Student> {
    students.iter().find(|s| s.name == name)
}

fn main() {
    let mut s = Student::new("Kiran", 36);
    println!("{s:?} passed? {}", s.passed());
    s.add_bonus(5);
    println!("{s:?} passed? {}", s.passed());

    let shapes = vec![
        Shape::Circle { radius: 1.0 },
        Shape::Rectangle { w: 3.0, h: 4.0 },
        Shape::Triangle(3.0, 4.0, 5.0),
    ];
    for sh in &shapes {
        println!("{sh:?} area = {:.2}", sh.area());
    }

    for c in [Command::Add("buy milk".into()), Command::Remove(0), Command::Remove(2), Command::List, Command::Quit] {
        println!("{}", describe(&c));
    }

    // Option<T> replaces null: Some(value) or None, and you must handle both
    let class = vec![Student::new("Asha", 88), Student::new("Meera", 95)];
    for name in ["Meera", "Ravi"] {
        match find(&class, name) {
            Some(st) => println!("found {} with {}", st.name, st.marks),
            None => println!("no student called {name}"),
        }
    }
    // if let for when you only care about one case
    if let Some(st) = find(&class, "Asha") {
        println!("if let: {}", st.name);
    }
    // handy Option methods
    let marks = find(&class, "Ravi").map(|s| s.marks).unwrap_or(0);
    println!("Ravi's marks or 0: {marks}");
}
