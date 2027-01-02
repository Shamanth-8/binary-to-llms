---
name: "Ruby"
year: 1995
by: "Yukihiro Matsumoto"
shelf: "Everyday scripting"
typing: "dynamic, strong"
runs: "interpreted"
files: ".rb"
books: [T2]
order: 26
---

A language designed to make programmers happy.

## What it is

Matsumoto wanted code that felt natural to people first. Everything is an object, so even a number can be asked to do something: 3.times. The Ruby on Rails framework let small teams build web apps very quickly.

> **Real-life example:** GitHub and Shopify were built with Ruby on Rails.

## A first taste

```ruby
books = %w[Binary Logic Ruby]
books.each.with_index(1) { |title, n| puts "#{n}. #{title}" }
3.times { print "read " }
puts
```

To run it:

```bash
ruby hello.rb
```

## Good at

- Web apps with Rails
- Beautiful, short code
- Quick to try ideas

## Watch out for

- Slower than compiled languages
- Less used outside the web

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A blog in Rails with posts and comments.

#### From a file to a running program

Ruby is a language built to be pleasant to read and write. Its creator, Yukihiro Matsumoto ("Matz"), said he wanted programmers to be happy. It runs line by line through an **interpreter**, so you write code and run it at once, with no separate build step.

> **Real-life example:** A shop owner keeps a list of supplier payments in a text file. A ten-line Ruby script adds them up every evening and prints what is still owed.

**Install it.** On Ubuntu or Debian, `sudo apt install ruby-full`. On Fedora, `sudo dnf install ruby`. On a Mac, Ruby may already be there, but `brew install ruby` gives a newer one. On Windows, use WSL with Ubuntu or the RubyInstaller. Check with `ruby --version`.

**Run it.** Save this as `hello.rb` and type `ruby hello.rb`:

```ruby
puts "Namaskara, Ruby!"
puts "2 + 3 is #{2 + 3}"
print "no new line after this", "\n"
```
```text
Namaskara, Ruby!
2 + 3 is 5
no new line after this
```

`puts` prints and then moves to a new line; `print` does not. `#{...}` inside double quotes puts the value of any Ruby expression into the text. You can also type `irb` to get an interactive Ruby prompt and try one line at a time.

When something is wrong, Ruby names the file, the line and the kind of error. Write `put` instead of `puts` and you get `undefined method 'put' for main (NoMethodError)`, often followed by "Did you mean? puts".

**Predict:** What does `puts "5" + "3"` print? *(Answer: `53`. With text, `+` joins. `puts "5" + 3` is an error, because Ruby will not quietly turn a number into text.)*

#### Values and names

A **variable** is a name for a value: `price = 320`. Ruby works out the type from the value. The main kinds are whole numbers (`Integer`), decimals (`Float`), text (`String`), `true` and `false`, `nil` (no value), and **symbols** like `:rice`, fixed names often used as labels. In Ruby **everything is an object**, so even a number has methods: `7.even?`, `3.14.round`.

> **Real-life example:** A kirana shop's bill keeps the item, price and quantity in named boxes, so the total always uses the latest values.

```ruby
item = "Rice (5 kg)"
price = 320
qty = 2
gst = 0.05
total = price * qty * (1 + gst)
puts "#{item} x #{qty} = Rs #{total}"
p price.class, gst.class, item.class, :rice.class, nil.class
puts 7 / 2, 7 / 2.0, 7 % 2, 7.fdiv(2)
puts 10.even?, -4.abs, 3.7.round, item.upcase
```
```text
Rice (5 kg) x 2 = Rs 672.0
Integer
Float
String
Symbol
NilClass
3
3.5
1
3.5
true
4
4
RICE (5 KG)
```

`p` prints a value the way a programmer would write it, which is handy for checking what a variable holds. Dividing two integers with `/` drops the remainder; make one side a Float (or use `fdiv`) to keep it. Methods ending in `?`, like `even?`, answer yes or no by convention.

**Predict:** What does `puts 9 / 4` print? *(Answer: 2, because both are integers. `9 / 4.0` gives 2.25.)*

#### Choices and loops

Choices use `if`, `elsif`, `else` and `end`. `unless` means "if not". `case` with `when` picks from several options, and can match ranges. Loops in Ruby are usually written as methods: `5.times`, `1.upto(3)`, and `each` on a list. Every block of code ends with `end`.

> **Real-life example:** An electricity board charges a different rate for each slab of units. The program picks the slab with `case` and a range.

```ruby
units = 260
bill = case units
       when 0..100 then units * 3.5
       when 101..200 then 100 * 3.5 + (units - 100) * 4.6
       else 100 * 3.5 + 100 * 4.6 + (units - 200) * 6.2
       end
puts "Units #{units}: Rs #{bill.round(2)}"

day = "Sun"
puts "Open late" unless %w[Sat Sun].include?(day)
puts "Weekend hours" if %w[Sat Sun].include?(day)

3.times { |i| puts "Reminder #{i + 1} sent" }
countdown = 3
while countdown > 0
  print countdown, " "
  countdown -= 1
end
puts "go!"
```
```text
Units 260: Rs 1182.0
Weekend hours
Reminder 1 sent
Reminder 2 sent
Reminder 3 sent
3 2 1 go!
```

`%w[Sat Sun]` is a short way to write a list of words. An `if` can go at the end of a line, which reads like English. The last expression of a `case` or `if` is its value, so `bill = case ...` works.

**Predict:** What does `puts "big" if 0` print? *(Answer: `big`. In Ruby only `false` and `nil` count as false; 0 and empty text are true.)*

#### Methods

A **method** is a named recipe. Ruby methods return the value of their last line automatically, so `return` is only needed to leave early. Parameters can have **default values**, and **keyword arguments** (`km:`) make calls self-explaining.

> **Real-life example:** A food delivery app charges a base fee plus a charge per kilometre, and nothing at all above a certain order value.

```ruby
def delivery_fee(km, order_value, free_above: 499)
  return 0 if order_value >= free_above
  25 + 8 * km
end

puts delivery_fee(3.5, 250)
puts delivery_fee(3.5, 650)
puts delivery_fee(2, 400, free_above: 599)

def initials(full_name) = full_name.split.map { |w| w[0] }.join.upcase
puts initials("shamanth patel")
```
```text
53.0
0
41
SP
```

The last method is a one-line method definition (Ruby 3). Calling a method with the wrong number of arguments gives `ArgumentError (wrong number of arguments (given 1, expected 2))`.

**Predict:** What does `delivery_fee(3, 300, free_above: 200)` return? *(Answer: 0, because 300 is at least 200, so the early `return` runs.)*

#### Arrays and hashes

An **array** is an ordered list, counted from 0. A **hash** maps keys to values, like a dictionary. Both come with dozens of methods that take a **block**, a chunk of code in `{ }` or `do ... end` that runs for each item.

> **Real-life example:** A cricket scorecard keeps each batter's runs. Sorting it shows the top scorer, and `select` finds the fifties.

```ruby
scores = { "Rohit" => 45, "Virat" => 82, "Gill" => 12, "Pant" => 61 }
scores.sort_by { |_, runs| -runs }.each do |name, runs|
  puts name.ljust(6) + runs.to_s
end
puts "Total: #{scores.values.sum}, batters: #{scores.size}"
puts "Fifties: #{scores.select { |_, r| r >= 50 }.keys.join(', ')}"

overs = [4, 6, 0, 1]
overs << 2
puts "Last ball: #{overs.last}, first: #{overs.first}, boundaries: #{overs.count { |b| b >= 4 }}"
puts overs.map { |b| b * 2 }.inspect
p overs[10]
```
```text
Virat 82
Pant  61
Rohit 45
Gill  12
Total: 200, batters: 4
Fifties: Virat, Pant
Last ball: 2, first: 4, boundaries: 2
[8, 12, 0, 2, 4]
nil
```

`<<` adds to the end of an array. Asking for a position that does not exist gives `nil`, not an error. `sort_by`, `select`, `map` and `count` all take a block that says what to do with each item.

**Predict:** What does `[3, 1, 2].sort.reverse.first` give? *(Answer: 3. Sort gives [1, 2, 3], reverse gives [3, 2, 1], and first is 3.)*

#### Theory recap

Ruby is **dynamically typed** (types belong to values, not variables) but **strongly typed** (it refuses to mix a number and text without being told). Everything is an object, so the same dot syntax works for numbers, text and lists: `7.even?`, `"hi".upcase`, `[1, 2].sum`. Control structures are **expressions** with values, which is why `x = if ... end` and `bill = case ... end` work.

Blocks are Ruby's signature idea. Instead of writing loops with counters, you hand a block to a method like `each`, `map` or `select`, and the method decides how to run it. This keeps the "what" (double each item) apart from the "how" (walk through the list).

#### Worked example

> **Real-life example:** A tuition centre needs a fee receipt: each subject's fee, a 10% discount for three or more subjects, and 18% GST.

1. Keep the subjects and fees in a hash.
2. Add them with `sum`, and apply the discount with a one-line `if`.
3. Print each line lined up with `ljust` and `format`.

#### Code

```ruby
fees = { "Maths" => 2500, "Physics" => 2200, "Chemistry" => 2200 }
subtotal = fees.values.sum
discount = fees.size >= 3 ? (subtotal * 0.10).round(2) : 0
taxable = subtotal - discount
gst = (taxable * 0.18).round(2)

fees.each { |subject, fee| puts subject.ljust(10) + format("%8.2f", fee) }
[["Discount", -discount], ["GST 18%", gst], ["TOTAL", taxable + gst]].each do |label, amount|
  puts label.ljust(10) + format("%8.2f", amount)
end
```

**What you should see:** Each subject, then the discount, the GST and the total, all lined up in columns.

```text
Maths      2500.00
Physics    2200.00
Chemistry  2200.00
Discount   -690.00
GST 18%    1117.80
TOTAL      7327.80
```

#### Try it yourself

1. Give a 15% discount for four or more subjects. *(Answer: `rate = fees.size >= 4 ? 0.15 : (fees.size >= 3 ? 0.10 : 0)` and `discount = (subtotal * rate).round(2)`.)*
2. What does `format("%8.2f", 5)` give? *(Answer: `"    5.00"`, the number with two decimals in a space 8 characters wide.)*

#### Common mistakes

- Forgetting `end` after an `if`, a loop or a method; the error appears at the bottom of the file as "unexpected end-of-input".
- Expecting `0` or `""` to count as false; only `false` and `nil` do.
- Mixing text and numbers with `+`; use interpolation `"#{n}"` or `to_s`.

#### Diagram

How Ruby runs a script, from your file to the screen:

```mermaid
flowchart LR
    F[hello.rb] --> P[Parser: syntax tree]
    P --> C[Compiler: YARV bytecode]
    C --> V[YARV virtual machine runs it]
    V --> J[JIT turns hot code into machine code]
    V --> O[Output on screen]
```

#### More worked examples

##### Counting words in a review

> **Real-life example:** A restaurant owner wants to know which words customers use most in reviews.

`scan` finds every match of a pattern, and `tally` counts how often each item appears: two Ruby methods that do in one line what takes a loop elsewhere.

```ruby
review = "Great dosa, great chutney! The dosa was crisp. Will come back for the dosa."
skip = %w[the was for will]
words = review.downcase.scan(/[a-z]+/) - skip
words.tally.sort_by { |w, n| [-n, w] }.first(4).each do |word, n|
  puts "#{word.ljust(8)} #{'*' * n} #{n}"
end
puts "different words: #{words.uniq.size}"
```

**What you should see:** The four most common words with a small bar chart, "dosa" first, and the number of different words.

```text
dosa     *** 3
great    ** 2
back     * 1
chutney  * 1
different words: 6
```

**Try it yourself.** What does `words - skip` do? *(Answer: it removes every word that appears in `skip`; subtracting arrays keeps only the items not in the second one.)*

##### Checking a mobile number

> **Real-life example:** A sign-up form must reject a phone number before saving it. Indian mobile numbers have 10 digits and start with 6, 7, 8 or 9.

Ruby has regular expressions built in: `=~` and `match?` test text against a pattern.

```ruby
def mobile?(n)
  digits = n.delete(" -").delete_prefix("+91")
  digits.match?(/\A[6-9]\d{9}\z/)
end

["98450 12345", "+91-7012345678", "5123456789", "98450"].each do |n|
  puts n.ljust(16) + (mobile?(n) ? "ok" : "rejected")
end
```

**What you should see:** The first two numbers accepted, one rejected for starting with 5, and one rejected for being too short.

```text
98450 12345     ok
+91-7012345678  ok
5123456789      rejected
98450           rejected
```

**Try it yourself.** Why use `\A` and `\z` instead of `^` and `$`? *(Answer: in Ruby `^` and `$` match at the start and end of every line, so a value with a newline could sneak through; `\A` and `\z` mean the start and end of the whole text.)*

#### Project for this level: a blog with Rails

This is the "Build this first" project above, and it shows why Rails made Ruby famous.

1. Install Rails with `gem install rails`, then run `rails new blog` and `cd blog`.
2. Generate posts with `rails generate scaffold Post title:string body:text` and run `rails db:migrate`.
3. Start the server with `rails server`, open `localhost:3000/posts`, and add, edit and delete a few posts.
4. Add comments with `rails generate model Comment post:references body:text` and show them on each post's page.

**Done when:** you can add a post and a comment in the browser, and both are still there after restarting the server.

**Stretch goal:** stop empty posts from being saved with `validates :title, presence: true`.

### Level 2: Confident

- Blocks and iterators
- Classes and modules
- Write tests

#### Blocks and iterators

A **block** is code you hand to a method. The method can run it once, many times or not at all, and can pass values into it. Inside your own method, `yield` runs the block you were given. The **Enumerable** methods, `map`, `select`, `reject`, `reduce`, `group_by`, `each_slice` and many more, all work this way.

> **Real-life example:** A bank statement is a list of transactions. One chain of block methods finds the spending, groups it by category and totals each group.

```ruby
txns = [
  { desc: "Swiggy", amount: -450, cat: :food },
  { desc: "Salary", amount: 52000, cat: :income },
  { desc: "Metro card", amount: -500, cat: :travel },
  { desc: "Zomato", amount: -380, cat: :food },
  { desc: "Uber", amount: -260, cat: :travel },
]
spending = txns.reject { |t| t[:amount] > 0 }
spending.group_by { |t| t[:cat] }.each do |cat, list|
  puts "#{cat.to_s.ljust(7)} Rs #{-list.sum { |t| t[:amount] }}"
end
puts "biggest: #{spending.min_by { |t| t[:amount] }[:desc]}"
puts "balance: #{txns.reduce(0) { |total, t| total + t[:amount] }}"

def twice
  yield "first"
  yield "second"
end
twice { |label| puts "running the block, #{label} time" }
```
```text
food    Rs 830
travel  Rs 760
biggest: Metro card
balance: 50410
running the block, first time
running the block, second time
```

`reduce(0) { |total, t| ... }` starts with 0 and combines each item into a running total. `twice` shows how a method calls the block it was given with `yield`.

**Predict:** What does `[1, 2, 3, 4].each_slice(2).map(&:sum)` give? *(Answer: `[3, 7]`. It makes pairs [1, 2] and [3, 4] and sums each; `&:sum` is short for `{ |x| x.sum }`.)*

#### Classes and objects

A **class** describes a kind of object. `initialize` runs when you call `.new`, instance variables start with `@`, and `attr_reader` makes a getter for you. A class can **inherit** from another with `<`, and `to_s` decides how the object prints.

> **Real-life example:** A fintech app models accounts as objects, so every change to a balance goes through one checked method.

```ruby
class Account
  attr_reader :owner, :balance

  def initialize(owner, balance = 0)
    @owner, @balance = owner, balance
  end

  def withdraw(amount)
    raise ArgumentError, "#{owner} has only Rs #{balance}" if amount > balance
    @balance -= amount
    self
  end

  def to_s = "#{self.class.name}(#{owner}, Rs #{balance})"
end

class Savings < Account
  RATE = 0.04
  def add_interest = tap { @balance = (balance * (1 + RATE)).round }
end

a = Account.new("Asha", 5000).withdraw(1200)
s = Savings.new("Ravi", 10000).add_interest
puts a, s
begin
  a.withdraw(9000)
rescue ArgumentError => e
  puts "refused: #{e.message}"
end
```
```text
Account(Asha, Rs 3800)
Savings(Ravi, Rs 10400)
refused: Asha has only Rs 3800
```

Returning `self` from `withdraw` lets calls be chained. `tap` runs a block on the object and returns the object. Outside code can read `balance` but cannot set it, because there is only a reader.

**Predict:** What happens with `a.balance = 0`? *(Answer: `NoMethodError`, because `attr_reader` made only a reader; `attr_accessor` would add a writer too.)*

#### Modules and mixins

A **module** groups methods that several classes can share. Including a module **mixes** its methods into a class. Ruby's own `Comparable` module gives you `<`, `>`, `between?` and `clamp` for free if you define one method, `<=>`, which says how two objects compare.

> **Real-life example:** An exam system compares students by marks, and in a tie by name. Defining one comparison gives sorting, the best student and range checks all at once.

```ruby
module Describable
  def describe = "#{self.class.name.downcase}: #{self}"
end

class Student
  include Comparable
  include Describable
  attr_reader :name, :marks

  def initialize(name, marks) = (@name, @marks = name, marks)
  def <=>(other) = [other.marks, name] <=> [marks, other.name]   # higher marks first, then A to Z
  def to_s = "#{name} (#{marks})"
end

class_list = [Student.new("Ravi", 88), Student.new("Asha", 92), Student.new("Meera", 88)]
puts class_list.sort.join(", ")
puts "top: #{class_list.min}"
puts class_list[0].describe
p Student.ancestors.first(4)
```
```text
Asha (92), Meera (88), Ravi (88)
top: Asha (92)
student: Ravi (88)
[Student, Describable, Comparable, Object]
```

`ancestors` shows where Ruby looks for a method: first the class, then its modules (newest first), then the parent class. Because "better" students sort first here, the top student is `min`.

**Predict:** Which is bigger, `Student.new("A", 90)` or `Student.new("B", 80)`, by this `<=>`? *(Answer: the 80-mark student, because the comparison was written so that higher marks sort earlier, meaning "smaller".)*

#### Handling errors

When something goes wrong, Ruby **raises** an exception. `begin ... rescue ... ensure ... end` catches it: `rescue` handles the error, `ensure` always runs. Define your own error classes for problems in your domain, and rescue only the errors you expect.

> **Real-life example:** A stationery shop's order system must say "only 1 notebook left" rather than crash, and always write a log line whatever happens.

```ruby
class OutOfStock < StandardError; end

def buy(stock, item, qty)
  raise KeyError, "no such item: #{item}" unless stock.key?(item)
  raise OutOfStock, "only #{stock[item]} #{item} left" if stock[item] < qty
  stock[item] -= qty
  "bought #{qty} #{item}"
end

stock = { "pen" => 5, "notebook" => 1 }
[["pen", 2], ["notebook", 3], ["eraser", 1]].each do |item, qty|
  begin
    puts buy(stock, item, qty)
  rescue OutOfStock => e
    puts "sorry: #{e.message}"
  rescue KeyError => e
    puts "error: #{e.message}"
  ensure
    puts "  stock now #{stock}"
  end
end
```
```text
bought 2 pen
  stock now {"pen"=>3, "notebook"=>1}
sorry: only 1 notebook left
  stock now {"pen"=>3, "notebook"=>1}
error: no such item: eraser
  stock now {"pen"=>3, "notebook"=>1}
```

A `def` or a block can have `rescue` directly, without `begin`. Avoid `rescue Exception`, which also catches things like the user pressing Ctrl+C.

**Predict:** What happens if nothing rescues an error? *(Answer: the program stops and Ruby prints the error class, the message and the list of lines that led to it, called a backtrace.)*

#### Files and JSON

`File.write` and `File.read` save and load text. `File.foreach` reads a big file one line at a time. The `json` library turns hashes and arrays into JSON text and back. `Dir.mktmpdir` gives a throwaway folder, so this example does not touch your own files.

> **Real-life example:** A to-do app must remember tasks after it closes, so it saves them to a file in JSON.

```ruby
require "json"
require "tmpdir"

Dir.mktmpdir do |dir|
  path = File.join(dir, "todo.json")
  tasks = [{ "task" => "Submit lab record", "done" => false }, { "task" => "Pay hostel fee", "done" => true }]
  File.write(path, JSON.pretty_generate(tasks))

  loaded = JSON.parse(File.read(path))
  pending = loaded.reject { |t| t["done"] }.map { |t| t["task"] }
  puts "saved #{loaded.size} tasks, #{File.size(path)} bytes"
  puts "still to do: #{pending.join(', ')}"
  puts "lines in the file: #{File.foreach(path).count}"
end
```
```text
saved 2 tasks, 118 bytes
still to do: Submit lab record
lines in the file: 10
```

The block form of `Dir.mktmpdir` deletes the folder when the block ends, just as `File.open` with a block closes the file for you.

**Predict:** What does `JSON.parse('{"a": 1}')["a"]` give, and what about `[:a]`? *(Answer: 1 for the string key `"a"`, and `nil` for the symbol `:a`, because JSON keys come back as strings unless you pass `symbolize_names: true`.)*

#### Writing tests

Ruby's culture cares a lot about tests. **Minitest** comes with Ruby; **RSpec** is also popular. A test calls your code with known inputs and checks the outputs with assertions. Running the tests after every change tells you at once if something broke.

> **Real-life example:** A lending startup must be sure its interest calculation never changes by accident. Its tests run on every change before the code reaches customers.

```ruby
require "minitest"

def simple_interest(principal, rate, years)
  raise ArgumentError, "negative input" if principal.negative? || years.negative?
  (principal * rate * years / 100.0).round(2)
end

class InterestTest < Minitest::Test
  def test_one_year = assert_equal(800.0, simple_interest(10_000, 8, 1))
  def test_half_year = assert_equal(400.0, simple_interest(10_000, 8, 0.5))
  def test_zero_rate = assert_equal(0.0, simple_interest(5_000, 0, 3))
  def test_rejects_negative
    assert_raises(ArgumentError) { simple_interest(-1, 8, 1) }
  end
end

require "stringio"
captured = StringIO.new
real_stdout, $stdout = $stdout, captured        # hide the timing lines, which change every run
passed = Minitest.run(["--seed", "1"])
$stdout = real_stdout
puts captured.string[/\d+ runs, \d+ assertions, \d+ failures, \d+ errors, \d+ skips/]
puts "all passed: #{passed}"
```
```text
4 runs, 4 assertions, 0 failures, 0 errors, 0 skips
all passed: true
```

In a real project tests live in a `test/` folder and run with `ruby -Itest test/interest_test.rb` or `rake test`. Each method whose name starts with `test_` is one test.

**Predict:** You change `100.0` to `100` in the method. Do any tests fail? *(Answer: no, yet `simple_interest(999, 8, 1)` now gives 79 instead of 79.92, because whole-number division drops the rest. Tests only catch what they check, so add one with an amount that does not divide evenly.)*

#### Theory recap

This level is about Ruby's main design ideas. **Blocks** let methods take behaviour as input, which is how iteration, resource handling (`File.open` with a block) and tests are all written. **Classes** bundle data with the methods that protect it, and **modules** share behaviour across classes that are not related by inheritance, avoiding deep class trees. **Duck typing** means Ruby cares what an object can do (does it respond to `each`?), not what class it is.

Exceptions keep the normal path clean and the error path explicit, and tests turn "I think it works" into a check you can rerun forever.

#### Worked example

> **Real-life example:** A library club keeps books as objects and wants a report: books per author, the oldest book, and titles containing a word.

1. Use a `Struct`, a quick class with named fields, for each book.
2. Group by author with `group_by`, find the oldest with `min_by`, and filter with `select`.
3. Sort the report so it always prints in the same order.

#### Code

```ruby
Book = Struct.new(:title, :author, :year)
books = [
  Book.new("Wings of Fire", "A. P. J. Abdul Kalam", 1999),
  Book.new("The Guide", "R. K. Narayan", 1958),
  Book.new("Malgudi Days", "R. K. Narayan", 1943),
  Book.new("The White Tiger", "Aravind Adiga", 2008),
]
books.group_by(&:author).sort.each { |author, list| puts "#{author}: #{list.map(&:title).join(', ')}" }
oldest = books.min_by(&:year)
puts "oldest: #{oldest.title} (#{oldest.year})"
puts "with 'the': #{books.select { |b| b.title.downcase.include?('the') }.map(&:title).join(', ')}"
```

**What you should see:** Books grouped by author in alphabetical order, the oldest book, and the two titles containing "the".

```text
A. P. J. Abdul Kalam: Wings of Fire
Aravind Adiga: The White Tiger
R. K. Narayan: The Guide, Malgudi Days
oldest: Malgudi Days (1943)
with 'the': The Guide, The White Tiger
```

#### Try it yourself

1. Print how many books each author has. *(Answer: `books.map(&:author).tally` gives a hash such as `{"R. K. Narayan" => 2, ...}`.)*
2. What does `&:title` mean? *(Answer: it turns the method name `:title` into a block, so `map(&:title)` is short for `map { |b| b.title }`.)*

#### Common mistakes

- Using `each` when you meant `map`: `each` returns the original list, not the transformed one.
- Changing a hash or array while looping over it with `each`.
- Rescuing every error with a bare `rescue` and hiding real bugs.

#### Diagram

Where Ruby looks for a method when you call it on an object:

```mermaid
flowchart TD
    O[Object: a student] --> S[Its singleton class]
    S --> C[Its class: Student]
    C --> M1[Modules included in Student, newest first]
    M1 --> P[Parent class: Object]
    P --> K[Kernel module]
    K --> B[BasicObject]
    B --> N[Not found: method_missing, then NoMethodError]
```

#### More worked examples

##### Splitting a trip bill between friends

> **Real-life example:** Four friends share a Goa trip. Some paid for the hotel, some for food. Who should pay whom so everyone has paid the same?

Work out each person's balance (paid minus fair share), then repeatedly let the biggest debtor pay the biggest creditor. This settles everything in a few transfers.

```ruby
paid = { "Asha" => 12000, "Ravi" => 3000, "Meera" => 4500, "Dev" => 500 }
share = paid.values.sum / paid.size.to_f
balance = paid.transform_values { |p| (p - share).round(2) }
puts "each should pay Rs #{share}"

debtors = balance.select { |_, b| b < 0 }.sort_by { |_, b| b }
creditors = balance.select { |_, b| b > 0 }.sort_by { |_, b| -b }
until debtors.empty?
  d_name, d_amt = debtors.first
  c_name, c_amt = creditors.first
  pay = [-d_amt, c_amt].min
  puts "#{d_name} pays #{c_name} Rs #{pay}"
  debtors[0] = [d_name, d_amt + pay]
  creditors[0] = [c_name, c_amt - pay]
  debtors.shift if debtors.first[1].abs < 0.01
  creditors.shift if creditors.first[1].abs < 0.01
end
```

**What you should see:** The fair share per person and three transfers that settle the whole trip.

```text
each should pay Rs 5000.0
Dev pays Asha Rs 4500.0
Ravi pays Asha Rs 2000.0
Meera pays Asha Rs 500.0
```

**Try it yourself.** Why does this settle in at most three payments for four people? *(Answer: each payment clears at least one person's balance completely, and the last person is cleared automatically, so it takes at most n - 1 payments.)*

##### Dates and due books

> **Real-life example:** A library sends a reminder three days before a book is due and charges Rs 2 a day once it is late.

The `date` library does date maths correctly across months and years. Subtracting two dates gives the number of days between them.

```ruby
require "date"
borrowed = Date.new(2026, 12, 20)
due = borrowed + 14
reminder = due - 3
returned = Date.new(2027, 1, 7)
puts "due: #{due.strftime('%A, %-d %B %Y')}"
puts "reminder: #{reminder.strftime('%a %-d %b')}"
late = (returned - due).to_i
puts late.positive? ? "returned #{late} days late, fine Rs #{2 * late}" : "returned on time"
```

**What you should see:** The due date two weeks after borrowing, the reminder three days before it, and the fine for four days late.

```text
due: Sunday, 3 January 2027
reminder: Thu 31 Dec
returned 4 days late, fine Rs 8
```

**Try it yourself.** What does `Date.new(2028, 2, 28) + 1` give? *(Answer: 29 February 2028, because 2028 is a leap year; the library handles leap years for you.)*

#### Project for this level: a command-line expense tracker with tests

It joins blocks, classes, files and tests into one small tool.

1. Make an `Expense` class (date, amount, category) and an `ExpenseBook` class that loads and saves them as JSON.
2. Support commands like `ruby expenses.rb add 250 food` and `ruby expenses.rb report`, reading `ARGV`.
3. Write the report with `group_by` and `sum`, sorted by the biggest category.
4. Write Minitest tests for adding, saving, loading and the report, using `Dir.mktmpdir` for the file.

**Done when:** the report matches totals you worked out by hand, and all tests pass.

**Stretch goal:** package it as a gem with a `bin/` script, so `gem install` puts the command on your path.

### Level 3: Advanced

- Metaprogramming
- Rails in depth
- Profile a slow page

#### Metaprogramming: code that writes code

**Metaprogramming** means writing code that creates or changes code while the program runs. Ruby makes this easy: `define_method` creates methods from data, `send` calls a method by name, `respond_to?` asks whether an object has a method, and `method_missing` catches calls to methods that do not exist. Rails uses these tricks everywhere, which is why so little code does so much.

> **Real-life example:** A settings screen has dozens of on/off options. Instead of writing `dark_mode?`, `sms_alerts?` and the rest by hand, one loop defines all of them from a list.

```ruby
class Settings
  OPTIONS = %i[dark_mode sms_alerts auto_pay two_factor]

  def initialize(on) = @on = on

  OPTIONS.each do |name|
    define_method("#{name}?") { @on.include?(name) }
    define_method("enable_#{name}") { @on |= [name]; self }
  end

  def method_missing(name, *args)
    name.end_with?("?") ? raise(NoMethodError, "no setting called #{name.to_s.chomp('?')}") : super
  end

  def respond_to_missing?(name, include_private = false) = false
end

s = Settings.new([:dark_mode])
puts s.dark_mode?, s.sms_alerts?
s.enable_sms_alerts
puts s.sms_alerts?
puts s.send(:two_factor?)
puts Settings.instance_methods(false).sort.first(4).inspect
begin
  s.night_light?
rescue NoMethodError => e
  puts e.message
end
```
```text
true
false
true
false
[:auto_pay?, :dark_mode?, :enable_auto_pay, :enable_dark_mode]
no setting called night_light
```

Metaprogramming is powerful but harder to read and search. Use it when it removes a lot of repetition, and always pair `method_missing` with `respond_to_missing?`.

**Predict:** Does `s.respond_to?(:auto_pay?)` return true? *(Answer: yes, because `define_method` created a real method; only names handled by `method_missing` would need `respond_to_missing?`.)*

#### How Rails is built

**Ruby on Rails** (2004) is a web framework that follows **convention over configuration**: if you name things the expected way, Rails wires them together for you. A request goes to the **router**, then a **controller** action, which uses **models** (Active Record, one class per database table) and renders a **view**. Model classes read like sentences, `has_many :comments` or `validates :title, presence: true`, because those are ordinary methods called inside the class, a style called an internal **DSL** (domain-specific language).

> **Real-life example:** GitHub and Shopify started as Rails apps; a small team could launch a product quickly because Rails supplies the database layer, routing, templates and security defaults.

This tiny version of an Active Record-style model shows how `validates` and `has_many` can be plain methods:

```ruby
class Model
  def self.validates(field, presence:) = (@rules ||= []) << field
  def self.rules = @rules || []
  def self.has_many(name) = define_method(name) { @children ||= Hash.new { |h, k| h[k] = [] }; @children[name] }

  def initialize(**attrs) = @attrs = attrs
  def valid? = self.class.rules.all? { |f| !@attrs[f].to_s.strip.empty? }
  def errors = self.class.rules.reject { |f| !@attrs[f].to_s.strip.empty? }.map { |f| "#{f} can't be blank" }
end

class Post < Model
  validates :title, presence: true
  validates :body, presence: true
  has_many :comments
end

good = Post.new(title: "Hello", body: "First post")
bad = Post.new(title: "  ")
puts good.valid?, bad.valid?
puts bad.errors.join(", ")
good.comments << "Nice!" << "Welcome"
puts "#{good.comments.size} comments"
```
```text
true
false
title can't be blank, body can't be blank
2 comments
```

`validates` and `has_many` are class methods called while the class body runs. Real Active Record adds database queries, migrations, associations in both directions and much more, but the idea is the same.

**Predict:** Inside `class Post`, what is `self` when `validates` runs? *(Answer: the class `Post` itself, which is why `validates` must be a class method, defined with `def self.`.)*

#### Lazy enumerators

Normally `map` and `select` build a whole new array at each step. A **lazy** enumerator does the work one item at a time, only as far as needed. This lets you work with huge or even endless sequences.

> **Real-life example:** A log-monitoring tool reads a server log that never ends and stops at the first five errors, without reading the rest.

```ruby
log_lines = Enumerator.new do |y|
  n = 0
  loop do
    n += 1
    y << (n % 7 == 0 ? "ERROR disk slow at line #{n}" : "INFO ok #{n}")
  end
end

first_errors = log_lines.lazy.select { |l| l.start_with?("ERROR") }.first(3)
puts first_errors

primes = (2..).lazy.select { |n| (2..Math.sqrt(n)).none? { |d| (n % d).zero? } }
puts "first 10 primes: #{primes.first(10).join(' ')}"
```
```text
ERROR disk slow at line 7
ERROR disk slow at line 14
ERROR disk slow at line 21
first 10 primes: 2 3 5 7 11 13 17 19 23 29
```

`(2..)` is an endless range. Without `.lazy`, `select` would try to check every number forever.

**Predict:** What happens if you remove `.lazy` from the log example? *(Answer: it never finishes, because `select` tries to read every line of an endless log before `first` runs.)*

#### Finding what is slow

Before making code faster, measure. Ruby's `Benchmark` module times code; tools such as `ruby-prof`, `stackprof` and `rack-mini-profiler` show where a Rails request spends its time. Most slow Rails pages are slow because of the database, especially the **N+1 query problem**: one query for a list, then one more query for each item in it.

> **Real-life example:** A school portal's class page took 4 seconds to load. Profiling showed 300 database queries, one per student for their marks. Loading all marks in one query made it load in a fraction of a second.

This example counts queries to a fake database, the same way a profiler would:

```ruby
class FakeDB
  attr_reader :queries
  def initialize = @queries = 0
  def students = (@queries += 1; (1..30).map { |i| { id: i, name: "Student #{i}" } })
  def marks_for(id) = (@queries += 1; { id => 60 + id % 40 })
  def marks_for_all(ids) = (@queries += 1; ids.to_h { |id| [id, 60 + id % 40] })
end

db = FakeDB.new
db.students.each { |s| db.marks_for(s[:id]) }
puts "one query per student: #{db.queries} queries"

db = FakeDB.new
list = db.students
marks = db.marks_for_all(list.map { |s| s[:id] })
puts "all marks at once: #{db.queries} queries, average #{(marks.values.sum / marks.size.to_f).round(1)}"
```
```text
one query per student: 31 queries
all marks at once: 2 queries, average 75.5
```

In Rails the fix is usually `Student.includes(:marks)`, which loads the related rows in one extra query instead of one per student.

**Predict:** A page shows 50 posts and each post's author. How many queries does the naive version run? *(Answer: 51: one for the posts and one for each post's author.)*

#### Threads and the global lock

Ruby has **threads**, but the standard interpreter has a **global VM lock** (GVL): only one thread runs Ruby code at a time. Threads still help a lot when they wait on the network or disk, because a waiting thread lets others run. For CPU-heavy work, Ruby offers **Ractors** (separate actors that can run in parallel) or separate processes.

> **Real-life example:** A price tracker checks ten shopping sites. Each request waits about a second for the network; with threads, all ten wait at the same time.

```ruby
sites = %w[shopA shopB shopC shopD shopE]
fetch = ->(site) { sleep 0.2; "#{site}: Rs #{1000 + site.sum % 300}" }   # sleep stands for network waiting

start = Process.clock_gettime(Process::CLOCK_MONOTONIC)
results = sites.map { |s| Thread.new { fetch.(s) } }.map(&:value)
elapsed = Process.clock_gettime(Process::CLOCK_MONOTONIC) - start

puts results
puts "five 0.2-second waits took under half a second: #{elapsed < 0.5}"

count = 0
lock = Mutex.new
10.times.map { Thread.new { 1000.times { lock.synchronize { count += 1 } } } }.each(&:join)
puts "safe counter: #{count}"
```
```text
shopA: Rs 1207
shopB: Rs 1208
shopC: Rs 1209
shopD: Rs 1210
shopE: Rs 1211
five 0.2-second waits took under half a second: true
safe counter: 10000
```

`Thread#value` waits for the thread and returns its result. `Mutex#synchronize` lets only one thread at a time run the block, so the counter never loses an update.

**Predict:** Would threads make a loop that only does maths five times faster on five cores? *(Answer: no, because the GVL lets only one thread run Ruby code at a time; use Ractors or processes for that.)*

#### Theory recap

Ruby's flexibility comes from its **open object model**: classes are objects, class bodies are ordinary code, and methods can be added at run time. That is what makes metaprogramming and internal DSLs like Rails possible, at the cost of code that tools and people find harder to follow. Lazy enumerators separate *describing* a sequence from *computing* it. Performance work starts with measurement, and in web apps the usual culprit is the number of database queries, not Ruby itself. Concurrency in Ruby depends on the GVL: threads for waiting, Ractors or processes for computing.

#### Worked example

> **Real-life example:** The master's-level project on this page is designing a small language inside Ruby. Here is a first step: a DSL for describing a restaurant menu that reads almost like English.

1. Write a `menu` method that takes a block and runs it with `instance_eval`, so the block's method calls go to a menu builder.
2. Give the builder methods `section` and `dish`, which record what they are given.
3. Print the finished menu, sorted by section.

#### Code

```ruby
class MenuBuilder
  def initialize = @sections = Hash.new { |h, k| h[k] = [] }
  def section(name, &block) = (@current = name; instance_eval(&block))
  def dish(name, price:, veg: true) = @sections[@current] << [name, price, veg]
  def to_s
    @sections.map do |sec, dishes|
      ["== #{sec} ==", *dishes.map { |n, p, v| "#{n.ljust(19)} Rs #{p.to_s.rjust(3)} #{v ? '(veg)' : ''}".rstrip }].join("\n")
    end.join("\n")
  end
end

def menu(&block) = MenuBuilder.new.tap { |m| m.instance_eval(&block) }

lunch = menu do
  section "Breakfast" do
    dish "Masala dosa", price: 90
    dish "Idli vada", price: 60
  end
  section "Meals" do
    dish "Chicken biryani", price: 240, veg: false
    dish "South Indian thali", price: 180
  end
end
puts lunch
```

**What you should see:** A neat menu with two sections, prices lined up and vegetarian dishes marked.

```text
== Breakfast ==
Masala dosa         Rs  90 (veg)
Idli vada           Rs  60 (veg)
== Meals ==
Chicken biryani     Rs 240
South Indian thali  Rs 180 (veg)
```

#### Try it yourself

1. Add a `spicy: true` option that adds a chilli note after the dish. *(Answer: add `spicy: false` to `dish`, store it, and append `" (spicy)"` in `to_s` when it is true.)*
2. What does `instance_eval` change? *(Answer: it runs the block with `self` set to the builder, so a bare `dish "..."` inside the block calls the builder's `dish` method.)*

#### Common mistakes

- Using `method_missing` without `respond_to_missing?`, so objects lie about what they can do.
- Optimising Ruby code before checking the number of database queries.
- Sharing data between threads without a `Mutex`.

#### Diagram

How a Rails request is handled:

```mermaid
flowchart LR
    R[Browser request] --> RT[Router: config/routes.rb]
    RT --> C[Controller action]
    C --> M[Model: Active Record]
    M --> DB[(Database)]
    C --> V[View template]
    V --> H[HTML response]
```

#### More worked examples

##### Memoising a slow calculation

> **Real-life example:** A railway app works out fares between stations. The same pairs are asked for again and again, so remembering answers saves most of the work.

`||=` assigns only if the value is missing, which makes simple caching one line. A hash with a default block can even cache a recursive calculation.

```ruby
calls = 0
fib = Hash.new do |memo, n|
  calls += 1
  memo[n] = n < 2 ? n : memo[n - 1] + memo[n - 2]
end
puts "fib(90) = #{fib[90]} with #{calls} calculations"

@fares = {}
def fare(from, to) = @fares[[from, to]] ||= begin
  sleep 0.01                                   # stands for a slow lookup
  ((from.sum - to.sum).abs % 50) * 2 + 10
end
t = Process.clock_gettime(Process::CLOCK_MONOTONIC)
30.times { fare("Majestic", "Whitefield") }
puts "30 fare lookups, 1 slow one, done in under 0.1 s: #{Process.clock_gettime(Process::CLOCK_MONOTONIC) - t < 0.1}"
```

**What you should see:** The 90th Fibonacci number found with only 91 calculations, and 30 fare lookups where only the first is slow.

```text
fib(90) = 2880067194370816120 with 91 calculations
30 fare lookups, 1 slow one, done in under 0.1 s: true
```

**Try it yourself.** When can a cached fare be wrong? *(Answer: when fares change; a real cache needs an expiry time or a way to clear entries.)*

##### Refinements: changing a class safely

> **Real-life example:** A finance team wants `1500.to_rupees` to print "Rs 1,500.00" in its reports, without changing Integer for every other library in the app.

**Refinements** add methods to a class only in files that ask for them with `using`, so a change cannot surprise code elsewhere. This is safer than "monkey patching", which changes the class everywhere.

```ruby
module RupeeFormat
  refine Numeric do
    def to_rupees
      whole, frac = format("%.2f", self).split(".")
      last3, rest = whole[-3..] || whole, whole[0...-3] || ""
      grouped = rest.reverse.scan(/\d{1,2}/).join(",").reverse
      "Rs #{grouped.empty? ? last3 : "#{grouped},#{last3}"}.#{frac}"
    end
  end
end

using RupeeFormat
puts 1500.to_rupees
puts 124999.to_rupees
puts 12345678.9.to_rupees
```

**What you should see:** Amounts written the Indian way, with the last three digits grouped and then pairs: Rs 1,500.00, Rs 1,24,999.00 and Rs 1,23,45,678.90.

```text
Rs 1,500.00
Rs 1,24,999.00
Rs 1,23,45,678.90
```

**Try it yourself.** What happens if another file calls `1500.to_rupees` without `using RupeeFormat`? *(Answer: `NoMethodError`, because the refinement is active only where `using` appears.)*

#### Project for this level: profile and fix a slow Rails page

This is the "Profile a slow page" goal above, in steps.

1. Build a Rails page that lists 200 students with their latest marks, written the naive way.
2. Add `rack-mini-profiler` and record how many queries and milliseconds the page takes.
3. Fix the N+1 queries with `includes`, add a database index on the foreign key, and measure again.
4. Cache the rendered list with Rails fragment caching and measure a third time.

**Done when:** you have a table of queries and load time before and after each change, with a sentence explaining each improvement.

**Stretch goal:** write a test that fails if the page ever runs more than five queries again.

### Level 4: Master's and PhD level

- Just-in-time compilers for Ruby
- Types for dynamic languages
- Domain languages

**A master's-size project:** Design a small language inside Ruby, then test whether newcomers can read it.

#### How Ruby runs your code

The standard Ruby is called **CRuby** or MRI. Since Ruby 1.9 (2007) it compiles your code to bytecode for **YARV** (Yet Another Ruby VM), a stack-based virtual machine, and runs that bytecode in a loop. You can see the bytecode yourself. Each instruction, such as `putobject` or `opt_plus`, is one small step; the `opt_` ones are fast paths for common cases like adding two integers.

> **Real-life example:** Shopify, which runs one of the largest Ruby on Rails apps in the world, funded much of the work on Ruby's JIT compilers, because a few percent faster Ruby saves a large amount of server cost at its scale.

```ruby
iseq = RubyVM::InstructionSequence.compile("total = price * 2 + 1")
iseq.disasm.lines.grep(/^\d{4}/).each { |line| puts line.split("(").first.rstrip }
puts "Ruby #{RUBY_VERSION}"
```
```text
0000 putself
0001 opt_send_without_block                 <calldata!mid:price, argc:0, FCALL|VCALL|ARGS_SIMPLE>
0003 putobject                              2
0005 opt_mult                               <calldata!mid:*, argc:1, ARGS_SIMPLE>[CcCr]
0007 putobject_INT2FIX_1_
0008 opt_plus                               <calldata!mid:+, argc:1, ARGS_SIMPLE>[CcCr]
0010 dup
0011 setlocal_WC_0                          total@0
0013 leave
Ruby 3.3.6
```

On top of YARV, Ruby has had several **just-in-time compilers** that turn hot bytecode into machine code while the program runs. MJIT came in Ruby 2.6 (2018); **YJIT**, built at Shopify, arrived in Ruby 3.1 (2021) and compiles small pieces of code as they are first used, a method called lazy basic block versioning. Ruby 4.1, released in December 2026, made the newer **ZJIT** compiler ready for production, according to its release notes. You switch them on with flags such as `ruby --yjit`.

**Predict:** Why does `2 + 3` compile to `opt_plus` rather than a normal method call to `+`? *(Answer: adding two integers is so common that the VM checks for it and adds directly, falling back to a full method call only if `+` has been redefined or the values are not plain numbers.)*

#### Objects, shapes and memory

In CRuby every value is a `VALUE`, a machine word. Small integers, `nil`, `true`, `false` and symbols are stored directly inside it; everything else is a pointer to an object on the heap. Ruby 3.2 added **object shapes**: objects that get their instance variables in the same order share a shape, so the VM can find `@name` at a fixed position instead of searching for it, the same idea JavaScript engines use with hidden classes.

Memory is freed by a **garbage collector** that is generational (most objects die young, so new ones are checked more often) and incremental (it works in small steps to avoid long pauses). **Frozen** objects cannot change, which lets Ruby share them safely; string literals can be frozen for a whole file with the comment `# frozen_string_literal: true`.

> **Real-life example:** A Rails app's memory kept growing. Counting live objects by class with `ObjectSpace` showed millions of copies of the same short strings; freezing them cut memory use sharply.

```ruby
puts 42.frozen?, :ok.frozen?, nil.frozen?
a = "paid"
b = "paid"
puts "two literals, same object? #{a.equal?(b)}"
c = "paid".freeze
d = "paid".freeze
puts "two frozen literals, same object? #{c.equal?(d)}"
begin
  c << "!"
rescue FrozenError => e
  puts e.class
end

before = GC.stat(:total_allocated_objects)
100_000.times { "temp" + "string" }
puts "objects made for 100,000 joins: at least #{((GC.stat(:total_allocated_objects) - before) / 1000) * 1000}"
```
```text
true
true
true
two literals, same object? false
two frozen literals, same object? true
FrozenError
objects made for 100,000 joins: at least 300000
```

Numbers and symbols are always frozen because they are stored in the `VALUE` itself. Frozen string literals with the same text share one object, which is why the second comparison is true.

**Predict:** Does `x = 5; y = 5; x.equal?(y)` return true? *(Answer: yes, because small integers are stored directly inside the value, so there is only ever one 5.)*

#### Types for a dynamic language

Ruby checks types only while running, which makes it quick to write but lets some mistakes reach users. Two systems add static types without changing the language. **RBS** (Ruby 3.0) describes types in separate `.rbs` files, such as `def withdraw: (Integer) -> Account`, and the TypeProf tool can guess them from your code. **Sorbet**, built at Stripe, writes types inside Ruby files with `sig { params(amount: Integer).returns(Account) }` and checks them very quickly, both before running and while running.

Research on **gradual typing** asks how to mix typed and untyped code soundly, what the checks at the boundary cost, and how to infer types for existing code. Ruby is a hard case because methods can be added at run time, and much code relies on duck typing.

> **Real-life example:** Stripe moved millions of lines of Ruby to Sorbet types over several years, file by file, so its payment code catches mistakes before deploy while untyped files keep working.

This toy "type inferrer" watches the values a method receives, the way tools like TypeProf propose types:

```ruby
class Recorder
  def self.watch(klass, meth)
    seen = Hash.new { |h, k| h[k] = [] }
    original = klass.instance_method(meth)
    klass.define_method(meth) do |*args|
      args.each_with_index { |a, i| seen[i] << a.class }
      original.bind_call(self, *args)
    end
    seen
  end
end

class Shop
  def price(amount, discount) = amount - amount * discount
end

seen = Recorder.watch(Shop, :price)
shop = Shop.new
[shop.price(1000, 0.1), shop.price(499.5, 0), shop.price(2000, 0.25)]
sig = seen.sort.map { |i, types| types.uniq.map(&:name).sort.join(" | ") }
puts "def price: (#{sig.join(', ')}) -> Numeric"
```
```text
def price: (Float | Integer, Float | Integer) -> Numeric
```

The recorder wraps the real method, notes the class of every argument, then calls the original. Real tools combine watching with reading the code, because watching only sees the cases that happened to run.

**Predict:** The recorder proposes `Float | Integer` for the discount. Why might a human write `Float` instead? *(Answer: a discount is a fraction, and Ruby arithmetic works with an Integer 0 as well, so one type is clearer; the human decides what the method means, not just what it saw.)*

#### Internal languages and their limits

A **domain-specific language** (DSL) is a small language for one job. Ruby is famous for **internal DSLs**: ordinary Ruby that reads like a new language, as in RSpec (`expect(total).to eq(80)`), Rails routes (`resources :posts`) and the menu builder in Level 3. They work because Ruby allows calls without brackets, blocks, `instance_eval` and method names ending in `?` or `!`.

The trade-off is a classic research question. Internal DSLs are cheap to build and reuse the host language's tools, but their error messages talk about Ruby, not the domain, and users can accidentally step outside the intended language. **External DSLs**, with their own parser, give full control and better errors at much higher cost. Studies of DSL usability ask whether domain experts who are not programmers can really read and change such code, which is exactly what the master's-size project tests.

> **Real-life example:** Chef and Puppet-style tools let operations staff describe servers in a Ruby DSL ("package 'nginx'; service 'nginx' do action :start end") instead of writing scripts step by step.

```ruby
class Rules
  def self.define(&block) = new.tap { |r| r.instance_eval(&block) }
  def initialize = @rules = []
  def rule(name) = (@rules << [name, []]; self)
  def when_(field, op, value) = @rules.last[1] << [field, op, value]
  def check(order)
    @rules.select { |_, conds| conds.all? { |f, op, v| order[f].public_send(op, v) } }.map(&:first)
  end
end

fraud = Rules.define do
  rule("large new-account order").when_(:amount, :>, 50_000)
  when_(:account_age_days, :<, 7)
  rule("many attempts").when_(:attempts, :>=, 3)
end

orders = [{ amount: 80_000, account_age_days: 2, attempts: 1 }, { amount: 900, account_age_days: 400, attempts: 4 }, { amount: 300, account_age_days: 30, attempts: 1 }]
orders.each_with_index { |o, i| puts "order #{i + 1}: #{fraud.check(o).then { |m| m.empty? ? 'ok' : "flagged (#{m.join('; ')})" }}" }
```
```text
order 1: flagged (large new-account order)
order 2: flagged (many attempts)
order 3: ok
```

`public_send(op, v)` calls the comparison by name, so `:>` becomes `order[:amount] > 50_000`. The method is called `when_` because `when` is a reserved word in Ruby, a small example of the host language leaking into the DSL.

**Predict:** A compliance officer writes `rule("big").when_(:amount, :greater_than, 1000)`. What goes wrong? *(Answer: Ruby raises `NoMethodError` for `greater_than` on an Integer, an error about Ruby rather than about rules, which is the usability cost of internal DSLs.)*

#### Open questions

- **Faster Ruby:** how far can JIT compilers like YJIT and ZJIT close the gap with statically compiled languages on real Rails workloads, and what do they cost in memory?
- **Sound gradual types:** can RBS- or Sorbet-style types become sound without losing Ruby's dynamic features, and how cheap can runtime checks be?
- **Usable DSLs:** how should internal DSLs report errors in the domain's own words, and how do you measure whether non-programmers can really use them?

#### Theory recap

At this level Ruby becomes a case study in language implementation. YARV bytecode and JIT compilers show how a dynamic language is made fast: specialise for the common case (`opt_plus`, object shapes), and fall back safely when assumptions break. Immediate values, frozen objects and a generational GC explain Ruby's memory behaviour. Gradual typing systems show how types can be added to a living codebase. Internal DSLs show the power and the limits of a flexible host language.

#### Worked example

> **Real-life example:** The master's-size project above: design a small language and test whether newcomers can read it. Start by measuring something simple: how many words of a DSL rule are domain words versus Ruby words.

1. Write the same three rules twice: once in plain Ruby `if` statements, once in a DSL.
2. Count the tokens in each that a non-programmer would not understand (`def`, `end`, `&&`, `|o|` and similar).
3. Compare the two counts as a first, rough readability measure.

#### Code

```ruby
plain = <<~RUBY
  def flag?(o)
    (o[:amount] > 50000 && o[:age] < 7) || o[:attempts] >= 3
  end
RUBY
dsl = <<~RUBY
  rule "large new-account order" do amount above 50000; account younger than 7 days end
  rule "many attempts" do attempts at least 3 end
RUBY

ruby_words = ["def", "end", "do", "&&", "||", "(", ")", "[", "]", ":", "?", "|", ";"]
count = ->(src) { src.scan(/\w+|&&|\|\||[()\[\]:;?|]/).count { |t| ruby_words.include?(t) } }
total = ->(src) { src.scan(/\w+|&&|\|\||[()\[\]:;?|]/).size }
[["plain Ruby", plain], ["DSL", dsl]].each do |name, src|
  puts "#{name.ljust(10)} #{count.(src)} programming tokens out of #{total.(src)}"
end
```

**What you should see:** The plain Ruby version full of brackets, colons and operators, and the DSL version with far fewer programming tokens, a rough first sign that it may be easier for domain experts to read. A real study would ask real people.

```text
plain Ruby 18 programming tokens out of 29
DSL        5 programming tokens out of 25
```

#### Try it yourself

1. Why is a token count only a rough measure of readability? *(Answer: readers understand some symbols easily and some words badly; a real study times people reading and changing the code and counts their mistakes.)*
2. Which Ruby features make the DSL version possible? *(Answer: method calls without brackets, blocks with `do ... end`, and `instance_eval` to run the block inside a rule builder.)*

#### Common mistakes

- Benchmarking Ruby without naming the version and whether a JIT was on.
- Treating types inferred from a few runs as the true types of a method.
- Building a DSL whose errors speak Ruby to people who do not know Ruby.

#### Diagram

How CRuby runs code, from text to machine code:

```mermaid
flowchart LR
    S[.rb file] --> P[Prism parser: syntax tree]
    P --> C[Compiler: YARV bytecode]
    C --> V[YARV interpreter]
    V -- hot method --> J[YJIT or ZJIT: machine code]
    J -- assumption broken --> V
```

#### Research questions

- How close can YJIT and ZJIT bring Ruby to compiled languages on real Rails apps, and what is the memory cost? (Start from the tracing JIT paper below, which shows the same problem in Python.)
- Can gradual type systems for Ruby be made sound while keeping duck typing and runtime metaprogramming?
- How can internal DSLs give error messages in the language of the domain, and how should their readability be measured with real users?

#### More worked examples

##### Inspecting the object model

> **Real-life example:** A developer debugging a Rails app cannot find where a method comes from. Ruby can answer: it knows which class or module defines every method.

Every object has a class, classes are objects of class `Class`, and `method(:name).owner` shows which module or class supplied a method.

```ruby
module Greet; def hello = "hi from #{self.class}"; end
class Person; include Greet; end
asha = Person.new
def asha.nickname = "Ash"                     # a method on this one object only

puts asha.method(:hello).owner
puts asha.method(:nickname).owner.inspect.start_with?("#<Class:")
puts asha.singleton_methods.inspect
puts Person.class, Class.class
puts Person.ancestors.take(3).inspect
puts 5.method(:+).owner
```

**What you should see:** `hello` owned by the Greet module, `nickname` owned by the object's own singleton class, classes being objects of class `Class`, and `+` on 5 coming from Integer.

```text
Greet
true
[:nickname]
Class
Class
[Person, Greet, Object]
Integer
```

**Try it yourself.** Where does `def asha.nickname` put the method? *(Answer: in asha's singleton class, a hidden class that belongs to that one object, so no other Person gets it.)*

##### Ractors: real parallel work

> **Real-life example:** A data team needs to hash thousands of files. Threads share the global lock, so only one hashes at a time; Ractors can hash on several cores at once.

A **Ractor** is an actor with its own memory that can run in parallel with others. Ractors share nothing mutable and talk by passing messages, which rules out data races by design. They are still marked experimental.

```ruby
Warning[:experimental] = false
work = ->(n) { (1..n).sum { |i| i * i % 7 } }
ractors = 4.times.map { |k| Ractor.new(k) { |id| [id, (1..200_000).sum { |i| i * i % 7 }] } }
results = ractors.map(&:take).sort
results.each { |id, sum| puts "ractor #{id}: #{sum}" }
puts "same as one thread: #{results.all? { |_, s| s == work.(200_000) }}"
```

**What you should see:** Four Ractors each computing the same sum in parallel, and a check that every result matches the single-threaded answer.

```text
ractor 0: 400001
ractor 1: 400001
ractor 2: 400001
ractor 3: 400001
same as one thread: true
```

**Try it yourself.** Why can't a Ractor simply read a normal Ruby array from the outside? *(Answer: sharing mutable objects would bring back data races; a Ractor may only receive copies, moved objects, or frozen, shareable ones.)*

#### Project for this level: design a small language and test it with people

This is the master's-size project above, in steps.

1. Pick a domain you know, such as exam timetables, restaurant menus or fraud rules, and write ten real examples of what people want to say.
2. Build an internal Ruby DSL for it, with error messages written in the domain's words (catch Ruby errors and explain them).
3. Write the same ten examples in plain Ruby, then ask five people who do not program to read and change both versions while you time them and note mistakes.
4. Write up what the DSL made easier, where Ruby leaked through, and what an external DSL with its own parser would change.

**Done when:** you have timings and error counts for both versions from at least five readers, with a short analysis.

**Stretch goal:** write a parser for an external version of the same language and compare the error messages.

## Project: a trip bill splitter, step by step

You will build a command-line tool that records who paid for what on a group trip and works out the fewest payments to settle up, like the apps friends use. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: record expenses.** Each expense has who paid, how much, and who shared it. Store them in a list and work out each person's net balance: what they paid minus their share of everything they were part of. What should the balances add up to?

<details><summary>Show step 1</summary>

```ruby
Expense = Struct.new(:payer, :amount, :shared_by)
expenses = [
  Expense.new("Asha", 6000, %w[Asha Ravi Meera Dev]),
  Expense.new("Ravi", 1200, %w[Asha Ravi Meera]),
  Expense.new("Meera", 800, %w[Meera Dev]),
]
balance = Hash.new(0)
expenses.each do |e|
  balance[e.payer] += e.amount
  e.shared_by.each { |person| balance[person] -= e.amount / e.shared_by.size.to_f }
end
balance.each { |name, b| puts "#{name.ljust(6)} #{format('%+.2f', b)}" }
puts "sum: #{balance.values.sum.round(2)}"
```
```text
Asha   +4100.00
Ravi   -700.00
Meera  -1500.00
Dev    -1900.00
sum: 0.0
```

The balances always add up to zero, because every rupee one person paid is owed by someone in the group. That makes a good test.

</details>

**Step 2: settle up.** Turn the balances into payments. Match the person who owes the most with the person who is owed the most, pay the smaller of the two amounts, and repeat. Why does this need at most one fewer payment than there are people?

<details><summary>Show step 2</summary>

```ruby
def settle(balance)
  owes = balance.select { |_, b| b < -0.005 }.map { |n, b| [n, -b] }.sort_by { |_, b| -b }
  gets = balance.select { |_, b| b > 0.005 }.sort_by { |_, b| -b }
  payments = []
  until owes.empty? || gets.empty?
    (d, da), (c, ca) = owes.first, gets.first
    pay = [da, ca].min.round(2)
    payments << [d, c, pay]
    owes[0][1] -= pay
    gets[0][1] -= pay
    owes.shift if owes.first[1] < 0.005
    gets.shift if gets.first[1] < 0.005
  end
  payments
end

step1 = { "Asha" => 4100.0, "Ravi" => -700.0, "Meera" => -1500.0, "Dev" => -1900.0 }   # the balances from step 1
settle(step1).each do |from, to, amount|
  puts "#{from} pays #{to} Rs #{amount}"
end
```
```text
Dev pays Asha Rs 1900.0
Meera pays Asha Rs 1500.0
Ravi pays Asha Rs 700.0
```

Each payment clears at least one person's balance, and when only one person is left their balance must be zero, so n people need at most n - 1 payments.

</details>

**Step 3: make it a tool.** Save expenses to a JSON file, add commands with `ARGV` (`add Asha 6000 Asha,Ravi,Meera,Dev` and `settle`), and check every input: a negative amount or an unknown name must give a clear message. Which class should own the file and which should own the maths?

<details><summary>Show the whole program</summary>

```ruby
require "json"
require "tmpdir"

class Trip
  Expense = Struct.new(:payer, :amount, :shared_by)
  attr_reader :expenses

  def initialize(expenses = []) = @expenses = expenses

  def add(payer, amount, shared_by)
    raise ArgumentError, "amount must be positive" unless amount.positive?
    raise ArgumentError, "#{payer} must share the expense too, or list who did" if shared_by.empty?
    @expenses << Expense.new(payer, amount, shared_by)
    self
  end

  def balances
    @expenses.each_with_object(Hash.new(0)) do |e, bal|
      bal[e.payer] += e.amount
      e.shared_by.each { |p| bal[p] -= e.amount / e.shared_by.size.to_f }
    end.transform_values { |v| v.round(2) }
  end

  def settle
    owes = balances.select { |_, b| b < -0.005 }.map { |n, b| [n, -b] }.sort_by { |n, b| [-b, n] }
    gets = balances.select { |_, b| b > 0.005 }.map { |n, b| [n, b] }.sort_by { |n, b| [-b, n] }
    result = []
    until owes.empty? || gets.empty?
      pay = [owes[0][1], gets[0][1]].min.round(2)
      result << [owes[0][0], gets[0][0], pay]
      owes[0][1] -= pay; gets[0][1] -= pay
      owes.shift if owes[0][1] < 0.005
      gets.shift if gets[0][1] < 0.005
    end
    result
  end
end

class TripFile
  def initialize(path) = @path = path
  def load = Trip.new(File.exist?(@path) ? JSON.parse(File.read(@path)).map { |h| Trip::Expense.new(*h.values_at("payer", "amount", "shared_by")) } : [])
  def save(trip) = File.write(@path, JSON.generate(trip.expenses.map(&:to_h)))
end

Dir.mktmpdir do |dir|
  file = TripFile.new(File.join(dir, "goa.json"))
  [["Asha", 6000, %w[Asha Ravi Meera Dev]], ["Ravi", 1200, %w[Asha Ravi Meera]], ["Meera", 800, %w[Meera Dev]]].each do |args|
    trip = file.load.add(*args)
    file.save(trip)
  end
  trip = file.load
  puts "#{trip.expenses.size} expenses saved and reloaded"
  trip.settle.each { |from, to, amount| puts "#{from} pays #{to} Rs #{amount}" }
  begin
    trip.add("Dev", -50, %w[Dev])
  rescue ArgumentError => e
    puts "refused: #{e.message}"
  end
end
```
```text
3 expenses saved and reloaded
Dev pays Asha Rs 1900.0
Meera pays Asha Rs 1500.0
Ravi pays Asha Rs 700.0
refused: amount must be positive
```

`Trip` owns the maths and knows nothing about files, and `TripFile` owns saving and loading. Keeping them apart means the maths can be tested without touching the disk.

</details>

**Step 4: test it.** Write Minitest tests that check the balances always add up to zero, that the number of payments is at most the number of people minus one, and that a negative amount is refused.

## Test yourself

```tutor
# Running Ruby -> from-a-file-to-a-running-program
? What is the difference between `puts` and `print`?
* `puts` adds a new line after the text; `print` does not
- `print` adds a new line; `puts` does not
- They are the same
~ Where does the cursor end up after each one?
! `puts` ends with a new line, so the next output starts on a fresh line.
? What does this print?
| n = 4
| puts "n is #{n * 2}"
= n is 8
~ What happens to the code inside `#{...}` in double quotes?
! Ruby runs the code inside `#{}` and puts the result into the text.
? Ruby says "unexpected end-of-input" at the last line of your file. What is the most likely mistake?
* A missing `end` somewhere above
- A missing semicolon
- A spelling mistake on the last line
~ Which keyword closes every `if`, loop and method?
! Every block opened with `if`, `def`, `do` or `class` needs an `end`; a missing one is only noticed at the end of the file.
# Truth and choices -> choices-and-loops
? Which values count as false in Ruby?
* Only `false` and `nil`
- `false`, `nil`, `0` and `""`
- Only `false`
~ Is 0 true or false in Ruby?
! Everything except `false` and `nil` is true, including 0 and empty text.
? What does this print?
| x = 15
| puts(case x when 1..9 then "small" when 10..99 then "medium" else "big" end)
= medium
~ Which range contains 15?
! `case` with ranges checks each `when` in order; 15 is in 10..99.
? What does `puts "yes" unless [].empty?` print?
* Nothing
- yes
- An error
~ Is `[].empty?` true or false, and what does `unless` do with it?
! The list is empty, so the condition is true, and `unless` skips the line.
# Arrays and hashes -> arrays-and-hashes
? What does `[5, 3, 8].max` give?
= 8
~ Which of the three is largest?
! `max` returns the biggest item.
? What does `%w[a b c].map(&:upcase)` give?
* `["A", "B", "C"]`
- `"ABC"`
- `[:A, :B, :C]`
~ `map` returns a new list. What does `&:upcase` do to each item?
! `&:upcase` is short for `{ |s| s.upcase }`, and `map` collects the results in a new array.
? `scores = {"Rohit" => 45}`. What does `scores["Virat"]` give?
* nil
- 0
- An error
~ What does a hash return for a key it does not have?
! A missing key gives `nil`, unless the hash was made with a default, like `Hash.new(0)`.
# Blocks -> blocks-and-iterators
? Which method turns a list of numbers into a single total, starting from 0?
* `reduce(0) { |sum, x| sum + x }`
- `map { |x| x + 0 }`
- `select { |x| x > 0 }`
~ Which one combines all items into one value?
! `reduce` carries a running value through the list; `map` and `select` return lists.
? Inside a method, which keyword runs the block the method was given?
= yield
~ What is the word for handing control back to the block?
! `yield` calls the block, passing it any values you list.
? What does `[1, 2, 3, 4].each_slice(2).map(&:sum)` give?
* `[3, 7]`
- `[1, 2, 3, 4]`
- `10`
~ What are the slices, and what is each slice's sum?
! `each_slice(2)` gives [1, 2] and [3, 4], and their sums are 3 and 7.
# Classes and modules -> modules-and-mixins
? Which method must you define to get `<`, `>` and `between?` from `Comparable`?
= <=> || spaceship || the spaceship operator
~ Which single method compares two objects and returns -1, 0 or 1?
! `Comparable` builds every comparison from `<=>`.
? What does `attr_reader :balance` give you?
* A method to read `@balance`, but not to change it
- A method to read and change `@balance`
- A public `@balance` variable
~ Reader or writer?
! `attr_reader` makes a getter only; `attr_accessor` adds a setter.
? Where does Ruby look first for a method on an object of class `Student` that includes `Comparable`?
* In the object's singleton class, then in `Student`
- In `Comparable`
- In `Object`
~ What does `Student.ancestors` list first?
! Ruby searches the object's own singleton class, then its class, then included modules, then parent classes.
# Metaprogramming -> metaprogramming-code-that-writes-code
? Which method creates a method from a name stored in a variable?
= define_method
~ Which method's name says it defines a method?
! `define_method(name) { ... }` makes a method with that name and block as its body.
? What must you define alongside `method_missing` so that `respond_to?` tells the truth?
* `respond_to_missing?`
- `initialize`
- `to_s`
~ Which method does `respond_to?` ask about names handled dynamically?
! Without `respond_to_missing?`, the object handles a method it claims not to have.
? In `class Post; validates :title, presence: true; end`, what kind of method is `validates`?
* A class method, called while the class body runs
- A Ruby keyword
- An instance method called when a post is saved
~ What is `self` inside the class body?
! Inside `class Post`, `self` is the class, so `validates` is a class method defined with `def self.validates`.
# Speed and concurrency -> threads-and-the-global-lock
? A page lists 40 posts and each post's author, loading each author separately. How many queries run?
= 41
~ One for the list, plus how many more?
! One query for the posts plus one per post: the N+1 problem.
? Why do threads speed up five network requests but not five maths-only loops?
* The global VM lock lets only one thread run Ruby code at a time, but waiting threads let others run
- Threads cannot do maths
- Network requests use a different processor
~ What does a thread do while it waits for the network?
! While a thread waits it releases the GVL, so others run; pure Ruby computing holds the lock.
? What does `.lazy` change in `(1..).lazy.map { |x| x * 2 }.first(3)`?
* Items are worked out one at a time, only as many as needed, so it finishes
- It makes each item slower but uses more memory
- Nothing, it is only a hint
~ Could `map` finish on an endless range without it?
! Without `lazy`, `map` tries to process the endless range before `first` runs.
# Inside CRuby -> how-ruby-runs-your-code
? What does YARV run?
* Bytecode compiled from your Ruby code
- Your Ruby text directly, character by character
- Machine code from a C compiler
~ What does Ruby turn your code into before running it?
! CRuby compiles code to YARV bytecode, and the VM runs that; a JIT can turn hot bytecode into machine code.
? Why is `42.frozen?` true?
* Small integers are stored directly in the value and can never change
- Ruby freezes every object after it is created
- Numbers are constants
~ Where does CRuby keep a small integer: on the heap, or inside the value itself?
! Immediate values like small integers, symbols and `nil` live inside the `VALUE` and are always frozen.
? What is the main job of object shapes, added in Ruby 3.2?
* Letting the VM find instance variables at a fixed position for objects built the same way
- Drawing objects on screen
- Freezing objects automatically
~ Which other language engines use hidden classes for the same purpose?
! Objects with the same instance variables in the same order share a shape, so lookups can be cached, as in JavaScript engines.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Ruby documentation](https://www.ruby-lang.org/en/documentation/) (Ruby project). Official or free guide. Read its contents page first, then keep it open while you work.
2. [Tracing the meta-level: PyPy's tracing JIT compiler](https://doi.org/10.1145/1565824.1565827) (Bolz and others, 2009). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
3. *Metaprogramming Ruby* (Perrotta, first published 2010). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
