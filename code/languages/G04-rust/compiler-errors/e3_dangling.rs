fn dangle() -> &String {
    let s = String::from("gone soon");
    &s
}
fn main() {
    let r = dangle();
    println!("{r}");
}
