---
name: "PHP"
year: 1995
by: "Rasmus Lerdorf"
shelf: "Everyday scripting"
typing: "dynamic, gradual"
runs: "interpreted on the server"
files: ".php"
books: [T2]
order: 27
---

Mix a little code into a web page and the server fills in the rest.

## What it is

PHP began as a set of tools for Lerdorf's own home page. The server runs the PHP parts and sends plain HTML to the visitor. Modern PHP has types, good frameworks such as Laravel and much better speed.

> **Real-life example:** WordPress, which runs a large share of the world's websites, is written in PHP.

## A first taste

```php
<?php
$books = ["Binary" => 40, "Logic" => 55, "PHP" => 30];
foreach ($books as $title => $pages) {
    echo "$title has $pages pages\n";
}
```

To run it:

```bash
php hello.php
```

## Good at

- Websites and WordPress
- Cheap hosting everywhere
- Easy to put online

## Watch out for

- Inconsistent function names from its early years
- Old tutorials teach unsafe habits

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Install it and run the example above
2. Change one line, guess what will happen, then run it again
3. Learn variables, choices, loops and functions
4. Read three error messages slowly and fix what they point at

**Build this first:** A guestbook that saves messages to a database.

#### From a file to a running program

PHP is a language that mostly runs on web servers. When you open a page such as `shop.php`, the server runs the PHP code inside it and sends back plain HTML, so your browser never sees the PHP itself. You can also run PHP in a terminal, which is how every example on this page works.

> **Real-life example:** A restaurant's online menu is one PHP file. When you open it, the server reads today's dishes from a database and prints an HTML list, so the owner changes the menu without touching the page.

**Install it.** On Ubuntu or Debian, `sudo apt install php-cli`. On Fedora, `sudo dnf install php-cli`. On a Mac with Homebrew, `brew install php`. On Windows, use WSL with Ubuntu, or download it from php.net. Check it worked with `php --version`.

**Run it.** Save this as `hello.php` and type `php hello.php`:

```php
<?php
echo "Namaskara, PHP!\n";
echo "2 + 3 is " . (2 + 3) . "\n";
```
```text
Namaskara, PHP!
2 + 3 is 5
```

Every PHP file starts with `<?php`. `echo` prints text, `"\n"` starts a new line, and the dot `.` joins pieces of text. Each statement ends with a semicolon.

When something is wrong, PHP tells you the file and line. Forget the semicolon after the first `echo` and you get `PHP Parse error: syntax error, unexpected token "echo" ... on line 3`. It points at line 3 because that is where PHP noticed the problem, one line after the real mistake.

**Predict:** What does `echo "5" + "3";` print? *(Answer: 8. PHP turns text that looks like a number into a number when you use `+`. To join text, use the dot: `"5" . "3"` is `53`.)*

#### Values and names

A **variable** is a name for a value, and in PHP every variable name starts with a dollar sign: `$price`. You do not declare a type; PHP works it out from the value. The main types are whole numbers (`int`), decimals (`float`), text (`string`), `true` or `false` (`bool`), lists (`array`) and `null`, meaning no value.

> **Real-life example:** A kirana shop's billing screen keeps the item, its price and the quantity in named boxes, so the total is always the latest price times the latest quantity.

```php
<?php
$item = "Rice (5 kg)";
$price = 320;
$qty = 2;
$gst = 0.05;
$total = $price * $qty * (1 + $gst);
echo "$item x $qty = Rs $total\n";
var_dump($price, $gst, $item, $qty > 1);
echo 7 / 2, " ", intdiv(7, 2), " ", 7 % 2, "\n";
```
```text
Rice (5 kg) x 2 = Rs 672
int(320)
float(0.05)
string(11) "Rice (5 kg)"
bool(true)
3.5 3 1
```

Inside double quotes, PHP puts the variable's value in place of its name. Single quotes print the text exactly as written: `'$item'` prints `$item`. `var_dump` shows each value with its type, which is the quickest way to find out what a variable really holds.

Dividing two whole numbers with `/` gives a decimal when there is a remainder. `intdiv` gives the whole-number part and `%` gives the remainder.

**Predict:** What does `echo 'Total: $total';` print? *(Answer: exactly `Total: $total`, because single quotes never fill in variables.)*

#### Choices and loops

Programs make choices with `if`, `elseif` and `else`, and repeat work with loops. `for` counts, `foreach` walks through a list, and `while` repeats while a condition is true. PHP 8 also has `match`, a short way to pick a value from several cases.

> **Real-life example:** An electricity bill charges a different rate for each slab of units used. The program checks the units and picks the rate.

```php
<?php
$units = 260;
if ($units <= 100) {
    $bill = $units * 3.5;
} elseif ($units <= 200) {
    $bill = 100 * 3.5 + ($units - 100) * 4.6;
} else {
    $bill = 100 * 3.5 + 100 * 4.6 + ($units - 200) * 6.2;
}
echo "Units $units: Rs $bill\n";

$day = "Sun";
$open = match ($day) {
    "Sat", "Sun" => "10 AM to 2 PM",
    default => "9 AM to 6 PM",
};
echo "Open on $day: $open\n";

for ($i = 1; $i <= 3; $i++) {
    echo "Reminder $i sent\n";
}
```
```text
Units 260: Rs 1182
Open on Sun: 10 AM to 2 PM
Reminder 1 sent
Reminder 2 sent
Reminder 3 sent
```

Use `===` to compare. It is true only when both the value and the type match. The older `==` converts types first, so `"1" == "01"` is true and `0 == "a"` has changed meaning between PHP versions.

**Predict:** Which is true: `5 == "5"` or `5 === "5"`? *(Answer: only `5 == "5"`. The strict `===` also checks the type, and one is an int, the other a string.)*

#### Functions

A **function** is a named recipe you can run again and again. You can say what types it takes and gives back, and PHP checks them. Give a parameter a **default value** to make it optional.

> **Real-life example:** A food delivery app works out a delivery fee for every order with the same rule: a base fee plus a charge per kilometre, free above a certain order value.

```php
<?php
function deliveryFee(float $km, float $orderValue, float $freeAbove = 499): float
{
    if ($orderValue >= $freeAbove) {
        return 0;
    }
    return 25 + 8 * $km;
}

echo deliveryFee(3.5, 250), "\n";
echo deliveryFee(3.5, 650), "\n";
echo deliveryFee(km: 2, orderValue: 400, freeAbove: 599), "\n";
```
```text
53
0
41
```

Variables made inside a function belong to it alone; the function cannot see variables from outside unless you pass them in. The last call uses **named arguments**, which make the meaning of each value clear.

**Predict:** What happens with `deliveryFee("far", 250)`? *(Answer: PHP stops with a `TypeError`, because "far" cannot be turned into a float.)*

#### Arrays

An **array** holds many values. A list uses numbered positions starting at 0; an **associative array** uses names (keys) instead of numbers. One PHP array type does both.

> **Real-life example:** A cricket scorecard keeps each batter's name next to their runs. Sorting it shows the top scorer first.

```php
<?php
$scores = ["Rohit" => 45, "Virat" => 82, "Gill" => 12, "Pant" => 61];
arsort($scores);                       // sort by value, high to low, keep names
foreach ($scores as $name => $runs) {
    echo str_pad($name, 6) . $runs . "\n";
}
echo "Total: " . array_sum($scores) . ", batters: " . count($scores) . "\n";
$fifties = array_keys(array_filter($scores, fn($r) => $r >= 50));
echo "Fifties: " . implode(", ", $fifties) . "\n";
$overs = [4, 6, 0, 1];
$overs[] = 2;                          // add to the end
echo "Last ball: {$overs[4]}, first ball: {$overs[0]}\n";
```
```text
Virat 82
Pant  61
Rohit 45
Gill  12
Total: 200, batters: 4
Fifties: Virat, Pant
Last ball: 2, first ball: 4
```

`$overs[] = 2` adds to the end of a list. Inside double quotes, wrap array items in curly braces: `{$overs[4]}`.

**Predict:** What does `count([])` give, and what does `$overs[10]` give? *(Answer: 0, and `null` with a warning, because there is no item at position 10.)*

#### Theory recap

The lessons above each taught one idea; here is how they fit together. A PHP program is read from top to bottom by the **interpreter**, which turns your text into simple instructions and runs them. Values have types, but PHP decides them while the program runs (**dynamic typing**), so the same variable can hold a number now and text later. Type declarations on functions, like `float $km`, add checks at the points where mistakes are most costly.

Arrays in PHP are **ordered hash maps**: every item has a key, either a number or a string, and the order you add items is kept. That one structure works as a list, a dictionary and a queue, which is why PHP code uses arrays for almost everything.

On a web server, PHP starts fresh for every request: it runs your file, sends the output, and forgets every variable. Anything that must last between visits, like a guestbook message, has to go into a file or a database.

#### Worked example

> **Real-life example:** A small tuition centre wants a fee receipt: each subject's fee, a 10% discount for students taking three or more subjects, and 18% GST on the total.

1. Store the subjects and fees in an associative array.
2. Add them up with `array_sum`, and apply the discount with an `if`.
3. Work out GST, round to two places with `round`, and print a neat receipt with `printf`.

#### Code

```php
<?php
$fees = ["Maths" => 2500, "Physics" => 2200, "Chemistry" => 2200];
$subtotal = array_sum($fees);
$discount = count($fees) >= 3 ? round($subtotal * 0.10, 2) : 0;
$taxable = $subtotal - $discount;
$gst = round($taxable * 0.18, 2);

foreach ($fees as $subject => $fee) {
    printf("%-10s %8.2f\n", $subject, $fee);
}
printf("%-10s %8.2f\n%-10s %8.2f\n%-10s %8.2f\n", "Discount", -$discount, "GST 18%", $gst, "TOTAL", $taxable + $gst);
```

**What you should see:** Each subject on its own line, then the discount, the GST and the total, all lined up in columns.

```text
Maths       2500.00
Physics     2200.00
Chemistry   2200.00
Discount    -690.00
GST 18%     1117.80
TOTAL       7327.80
```

#### Try it yourself

1. Change the receipt so the discount is 15% for four or more subjects. *(Answer: replace the `? :` with `count($fees) >= 4 ? 0.15 : (count($fees) >= 3 ? 0.10 : 0)` times `$subtotal`.)*
2. What does `%-10s` mean in `printf`? *(Answer: print a string in a space 10 characters wide, lined up on the left.)*

#### Common mistakes

- Forgetting the `$` in front of a variable name, which makes PHP read it as a constant and stop with an error.
- Joining text with `+` instead of `.`, which tries to add the texts as numbers.
- Using `==` where you mean `===`, and being surprised by type conversion.

#### Diagram

What happens when someone opens a PHP page in a browser:

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Web server
    participant P as PHP
    participant D as Database
    B->>S: GET /menu.php
    S->>P: run menu.php
    P->>D: read today's dishes
    D-->>P: rows
    P-->>S: plain HTML
    S-->>B: the page
```

#### More worked examples

##### A times table for a primary school worksheet

> **Real-life example:** A teacher prints a times table for the class. Nested loops build it, and `str_pad` lines up the columns.

A loop inside a loop runs the inner loop completely for each turn of the outer one, which is exactly the shape of a table.

```php
<?php
$size = 5;
for ($row = 1; $row <= $size; $row++) {
    $line = "";
    for ($col = 1; $col <= $size; $col++) {
        $line .= str_pad((string)($row * $col), 4, " ", STR_PAD_LEFT);
    }
    echo $line . "\n";
}
```

**What you should see:** A 5 by 5 multiplication table with the numbers lined up on the right.

```text
   1   2   3   4   5
   2   4   6   8  10
   3   6   9  12  15
   4   8  12  16  20
   5  10  15  20  25
```

**Try it yourself.** Print only the even results and leave a blank space for odd ones. *(Answer: inside the inner loop, use `$v = $row * $col; $line .= str_pad($v % 2 == 0 ? (string)$v : "", 4, " ", STR_PAD_LEFT);`.)*

##### Checking a mobile number

> **Real-life example:** A sign-up form must reject a phone number before it is saved. Indian mobile numbers have 10 digits and start with 6, 7, 8 or 9.

A small function that returns `true` or `false` keeps the rule in one place. `preg_match` tests text against a **regular expression**, a pattern language for text.

```php
<?php
function isMobile(string $n): bool
{
    $n = preg_replace('/[\s-]/', '', $n);      // remove spaces and dashes
    if (str_starts_with($n, '+91')) {
        $n = substr($n, 3);
    }
    return preg_match('/^[6-9][0-9]{9}$/', $n) === 1;
}

foreach (["98450 12345", "+91-7012345678", "5123456789", "98450"] as $try) {
    echo str_pad($try, 16) . (isMobile($try) ? "ok" : "rejected") . "\n";
}
```

**What you should see:** The first two numbers accepted, one rejected because it starts with 5, and one rejected because it is too short.

```text
98450 12345     ok
+91-7012345678  ok
5123456789      rejected
98450           rejected
```

**Try it yourself.** What does the `^` and `$` in the pattern do? *(Answer: they tie the pattern to the start and end of the text, so nothing extra can come before or after the 10 digits.)*

#### Project for this level: a guestbook saved to a database

This is the "Build this first" project above, and it teaches the idea that makes PHP useful: saving data between visits.

1. Create an SQLite database file with a table `messages(id, name, text, created)` using PDO.
2. Write a function that adds a message with a prepared statement, and one that lists the latest ten.
3. Make `guestbook.php` show the list and a form, and save the form's contents when it is sent.
4. Start PHP's built-in server with `php -S localhost:8000` and try it in your browser.

**Done when:** a message you post is still there after you restart the server.

**Stretch goal:** show how long ago each message was written, such as "5 minutes ago".

### Level 2: Confident

- Forms and sessions
- Safe database queries
- Use Composer packages

#### Working with text

Much of a website's work is text: names, messages, prices and dates. PHP has hundreds of string functions. The most useful ones change case, find and replace, split and join, and format numbers.

> **Real-life example:** An online shop shows "Rs 1,24,999.00" for a laptop and trims the product title to fit a small card on a phone screen.

```php
<?php
$title = "  Lenovo IdeaPad Slim 5 (16 GB RAM, 512 GB SSD)  ";
$title = trim($title);
echo strlen($title), " characters\n";
echo strtoupper(substr($title, 0, 14)), "...\n";
echo str_replace("GB", "gigabytes", $title), "\n";
$parts = explode(" ", $title);
echo "Brand: {$parts[0]}, words: " . count($parts) . "\n";
echo "Rs " . number_format(124999, 2) . "\n";
$name = "asha";
echo sprintf("Hello %s, you have %d items worth Rs %.2f", ucfirst($name), 3, 1249.5), "\n";
echo strlen("ಕನ್ನಡ"), " bytes but ", mb_strlen("ಕನ್ನಡ"), " characters\n";
```
```text
45 characters
LENOVO IDEAPAD...
Lenovo IdeaPad Slim 5 (16 gigabytes RAM, 512 gigabytes SSD)
Brand: Lenovo, words: 10
Rs 124,999.00
Hello Asha, you have 3 items worth Rs 1249.50
15 bytes but 5 characters
```

`strlen` counts **bytes**, not letters. Kannada, Hindi and emoji use several bytes per letter in UTF-8, so use the `mb_` functions (`mb_strlen`, `mb_substr`) for text in any language other than English.

**Predict:** What does `substr("Bengaluru", -4)` give? *(Answer: `luru`. A negative start counts from the end.)*

#### Reading what a visitor sends

When a browser asks for a page, it can send data: in the address (`search.php?q=dosa&page=2`) or inside a form. PHP puts address data in the array `$_GET` and form data in `$_POST`. You must treat all of it as untrusted, because anyone can type anything into an address bar.

> **Real-life example:** A recipe site's search box sends the visitor's words to `search.php`. If the page printed those words back without care, an attacker could slip in a script that runs in other people's browsers.

Here the arrays are filled by hand, as the web server would fill them, so the example runs in a terminal:

```php
<?php
$_GET = ["q" => "masala dosa", "page" => "2"];
$query = trim($_GET["q"] ?? "");
$page = max(1, (int)($_GET["page"] ?? 1));
echo "Searching for '$query', page $page\n";

$_GET["q"] = '<script>steal()</script>';
$unsafe = $_GET["q"];
$safe = htmlspecialchars($_GET["q"], ENT_QUOTES);
echo "Printed raw:  $unsafe\n";
echo "Printed safe: $safe\n";
```
```text
Searching for 'masala dosa', page 2
Printed raw:  <script>steal()</script>
Printed safe: &lt;script&gt;steal()&lt;/script&gt;
```

`??` means "use this, or the value on the right if it is missing". Converting with `(int)` and `max(1, ...)` turns any rubbish into a sensible page number. `htmlspecialchars` turns `<` and `>` into codes the browser shows as text instead of running. Always use it when you print something a visitor sent.

To try a real page, save code as `index.php`, run `php -S localhost:8000` in that folder and open `http://localhost:8000/?q=idli`.

**Predict:** The address is `search.php` with no `?q=` at all. What is `$query`? *(Answer: an empty string, because `$_GET["q"] ?? ""` falls back to `""`.)*

#### Sessions: remembering a visitor

PHP forgets everything after each request. A **session** fixes that: PHP gives the browser a random ID in a cookie, and keeps that visitor's data on the server under the ID. `session_start()` loads it into `$_SESSION`, and whatever you store there is waiting on the next request.

> **Real-life example:** A shopping cart keeps your items while you move between pages, even though each page is a separate request.

This example runs two "requests" in one script to show the idea, saving the session in a temporary folder:

```php
<?php
session_save_path(sys_get_temp_dir());
ini_set('session.use_cookies', '0');
session_id('demo' . getmypid());

session_start();                          // request 1: add to cart
$_SESSION['cart'] = ['Idli' => 2];
session_write_close();

session_start();                          // request 2: the cart is still there
$_SESSION['cart']['Vada'] = 1;
echo "Cart: " . json_encode($_SESSION['cart']) . "\n";
echo "Items: " . array_sum($_SESSION['cart']) . "\n";
session_destroy();
```
```text
Cart: {"Idli":2,"Vada":1}
Items: 3
```

On a real site PHP sends the session ID as a cookie and reads it back automatically. Call `session_regenerate_id(true)` after someone logs in, so an attacker who knew the old ID cannot take over the account.

**Predict:** Where is the cart actually stored: in the browser or on the server? *(Answer: on the server. The browser only holds the random ID that points to it.)*

#### Safe database queries with PDO

**PDO** is PHP's standard way to talk to databases: SQLite, MySQL, PostgreSQL and others, with the same code. The most important rule in all web programming: never glue a visitor's text into an SQL query. Use a **prepared statement**, where the query has placeholders and the values are sent separately.

> **Real-life example:** A college's login page was once broken into by typing `' OR '1'='1` as the password. The query was built by joining text, so the typed text changed the query's meaning. This attack is called **SQL injection**.

```php
<?php
$db = new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec("CREATE TABLE users (name TEXT, password TEXT)");
$db->exec("INSERT INTO users VALUES ('asha', 'secret1'), ('ravi', 'hunter2')");

$typed = "' OR '1'='1";
$bad = "SELECT name FROM users WHERE password = '$typed'";        // never do this
echo "Joined text lets in: " . implode(", ", $db->query($bad)->fetchAll(PDO::FETCH_COLUMN)) . "\n";

$stmt = $db->prepare("SELECT name FROM users WHERE password = ?");
$stmt->execute([$typed]);
echo "Prepared statement lets in: " . (implode(", ", $stmt->fetchAll(PDO::FETCH_COLUMN)) ?: "nobody") . "\n";
```
```text
Joined text lets in: asha, ravi
Prepared statement lets in: nobody
```

With joined text, the typed quote ends the string and `OR '1'='1'` makes the condition always true, so every user is returned. With a prepared statement, the whole input is treated as one value and matches nobody. (Real sites also never store plain passwords; Level 4 shows how.)

**Predict:** Is `$db->query("SELECT * FROM users WHERE id = " . (int)$_GET['id'])` safe? *(Answer: it happens to be safe, because `(int)` forces a number, but a prepared statement is the habit that protects you every time.)*

#### Errors and exceptions

When something goes wrong that the code cannot handle right there, PHP **throws an exception**. You catch it with `try` and `catch`, and `finally` runs either way. Catch specific kinds of exception, so real bugs still show up.

> **Real-life example:** A payment page calls a bank's server. If the bank does not answer, the page should show "try again" rather than a blank screen, and the error should go to a log for the developers.

```php
<?php
class OutOfStock extends Exception {}

function buy(array &$stock, string $item, int $qty): string
{
    if (!isset($stock[$item])) {
        throw new InvalidArgumentException("No such item: $item");
    }
    if ($stock[$item] < $qty) {
        throw new OutOfStock("Only {$stock[$item]} $item left");
    }
    $stock[$item] -= $qty;
    return "Bought $qty $item";
}

$stock = ["pen" => 5, "notebook" => 1];
foreach ([["pen", 2], ["notebook", 3], ["eraser", 1]] as [$item, $qty]) {
    try {
        echo buy($stock, $item, $qty), "\n";
    } catch (OutOfStock $e) {
        echo "Sorry: ", $e->getMessage(), "\n";
    } catch (InvalidArgumentException $e) {
        echo "Error: ", $e->getMessage(), "\n";
    } finally {
        echo "  (stock now " . json_encode($stock) . ")\n";
    }
}
```
```text
Bought 2 pen
  (stock now {"pen":3,"notebook":1})
Sorry: Only 1 notebook left
  (stock now {"pen":3,"notebook":1})
Error: No such item: eraser
  (stock now {"pen":3,"notebook":1})
```

The `&` in `array &$stock` passes the array **by reference**, so the function changes the caller's array instead of a copy.

**Predict:** What happens if nothing catches an exception? *(Answer: PHP stops the script and prints "Fatal error: Uncaught ..." with the message and the line.)*

#### Packages with Composer

**Composer** is PHP's package manager. You list the libraries your project needs in `composer.json`, run `composer install`, and Composer downloads them into a `vendor/` folder and writes an **autoloader**, so any class is loaded the moment you use it. Packages come from Packagist, the public package list.

> **Real-life example:** A startup needs to send emails, read Excel files and call a payment API. Instead of writing each from scratch, it adds three well-known packages with Composer and keeps their exact versions in `composer.lock`, so every developer and server runs the same code.

```bash
composer init                 # answer the questions to make composer.json
composer require monolog/monolog   # add a logging library
```

```php
<?php
require __DIR__ . '/vendor/autoload.php';    // loads every package on demand
use Monolog\Logger;
use Monolog\Handler\StreamHandler;
$log = new Logger('shop');
$log->pushHandler(new StreamHandler('shop.log'));
$log->warning('Stock low', ['item' => 'notebook']);
```

(This example needs Composer and the package installed, so its output is not shown here.)

Commit `composer.json` and `composer.lock` to Git, never the `vendor/` folder. Before adding any package, check its name on Packagist and its repository, because attackers publish look-alike names.

**Predict:** You clone a project and run it, and PHP says it cannot find `vendor/autoload.php`. What did you forget? *(Answer: to run `composer install`, which downloads the packages listed in `composer.lock`.)*

#### Theory recap

The web is **stateless**: every request arrives alone. Everything in this level is a way to work safely with that. `$_GET` and `$_POST` bring in the visitor's input, which is untrusted, so it is checked, converted and escaped on the way out with `htmlspecialchars`. Sessions and databases carry state from one request to the next. Prepared statements keep data and code apart, which is the general rule behind most web security: **never let data be read as code**, whether SQL, HTML or shell commands.

Exceptions separate the normal path from the error path, so the main code stays readable. Composer and its lock file make a project **reproducible**: the same versions everywhere.

#### Worked example

> **Real-life example:** A library club keeps books in a database and lets members search by title. The search must be safe, the results sorted, and the number of matches shown.

1. Create the table and insert a few books with one prepared statement run several times.
2. Search with `LIKE` and a placeholder, adding the `%` wildcards to the value, not the query.
3. Print the matches with `htmlspecialchars`, as a real page would.

#### Code

```php
<?php
$db = new PDO('sqlite::memory:', options: [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
$db->exec("CREATE TABLE books (title TEXT, author TEXT, year INTEGER)");
$insert = $db->prepare("INSERT INTO books VALUES (?, ?, ?)");
foreach ([["Wings of Fire", "A. P. J. Abdul Kalam", 1999], ["The Guide", "R. K. Narayan", 1958],
          ["Malgudi Days", "R. K. Narayan", 1943], ["The White Tiger", "Aravind Adiga", 2008]] as $row) {
    $insert->execute($row);
}

$search = "the";
$stmt = $db->prepare("SELECT title, author, year FROM books WHERE title LIKE ? ORDER BY year");
$stmt->execute(["%$search%"]);
$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
echo count($rows) . " books match '" . htmlspecialchars($search) . "':\n";
foreach ($rows as $r) {
    echo "- {$r['title']} by {$r['author']} ({$r['year']})\n";
}
```

**What you should see:** Two books whose titles contain "the", oldest first, with their authors and years.

```text
2 books match 'the':
- The Guide by R. K. Narayan (1958)
- The White Tiger by Aravind Adiga (2008)
```

#### Try it yourself

1. Change the search to find books by author instead. *(Answer: use `WHERE author LIKE ?`; searching "Narayan" finds two books.)*
2. Why is `"%$search%"` built in PHP and not written in the SQL? *(Answer: the wildcards are part of the value; putting the visitor's text into the SQL itself would reopen the door to injection.)*

#### Common mistakes

- Printing `$_GET` or `$_POST` values without `htmlspecialchars`, which allows cross-site scripting.
- Building SQL by joining strings instead of using prepared statements.
- Catching `Exception` everywhere and hiding real bugs; catch the specific kinds you expect.

#### Diagram

How one form submission travels safely through a PHP page:

```mermaid
flowchart LR
    F[Form sent by the browser] --> G[$_POST: untrusted input]
    G --> V{Valid?}
    V -- no --> E[Show the form again with a message]
    V -- yes --> P[Prepared statement saves it]
    P --> R[Redirect to the results page]
    R --> H[Print with htmlspecialchars]
```

#### More worked examples

##### Reading a CSV export

> **Real-life example:** A coaching centre exports attendance from a spreadsheet as CSV and wants each student's attendance percentage.

`str_getcsv` splits one CSV line correctly, even when a name contains a comma inside quotes. `array_map` applies it to every line.

```php
<?php
$csv = <<<CSV
name,present,total
"Rao, Asha",42,45
Ravi,30,45
Meera,45,45
CSV;
$rows = array_map('str_getcsv', explode("\n", $csv));
$header = array_shift($rows);
foreach ($rows as $r) {
    $row = array_combine($header, $r);
    $pct = round(100 * $row['present'] / $row['total'], 1);
    $flag = $pct < 75 ? "  below 75%" : "";
    echo str_pad($row['name'], 11) . "$pct%$flag\n";
}
```

**What you should see:** Each student's attendance as a percentage, with Ravi flagged as below 75%.

```text
Rao, Asha  93.3%
Ravi       66.7%  below 75%
Meera      100%
```

**Try it yourself.** What does the `<<<CSV ... CSV;` syntax do? *(Answer: it is a heredoc, a way to write a long multi-line string without quote marks around it.)*

##### Working with dates

> **Real-life example:** A library sends a reminder three days before a book is due and charges Rs 2 a day once it is late.

`DateTimeImmutable` does date maths correctly across months and years, and `diff` gives the gap between two dates.

```php
<?php
$tz = new DateTimeZone('Asia/Kolkata');
$borrowed = new DateTimeImmutable('2026-12-20', $tz);
$due = $borrowed->modify('+14 days');
$reminder = $due->modify('-3 days');
$returned = new DateTimeImmutable('2027-01-07', $tz);

echo "Due: " . $due->format('l, j F Y') . "\n";
echo "Reminder on: " . $reminder->format('D j M') . "\n";
$late = (int)$due->diff($returned)->format('%r%a');
echo $late > 0 ? "Returned $late days late, fine Rs " . (2 * $late) . "\n" : "Returned on time\n";
```

**What you should see:** The due date two weeks after borrowing, the reminder three days before it, and the fine for returning four days late.

```text
Due: Sunday, 3 January 2027
Reminder on: Thu 31 Dec
Returned 4 days late, fine Rs 8
```

**Try it yourself.** Why use `DateTimeImmutable` instead of `DateTime`? *(Answer: `modify` on an immutable date returns a new date and leaves the original alone, so `$borrowed` cannot change by accident.)*

#### Project for this level: a contact form with sessions and a database

It joins every idea in this level into the pattern most websites use.

1. Build a form with name, email and message, and check each field on the server, showing errors next to the field.
2. Save valid messages with a prepared statement, then redirect, so refreshing the page does not send it twice.
3. Use the session to show a one-time "Thank you" message after the redirect.
4. Add a simple admin page that lists messages, printing everything with `htmlspecialchars`.

**Done when:** typing `<b>hi</b>` as a message shows the tags as text on the admin page, and refreshing after sending adds nothing.

**Stretch goal:** protect the form with a CSRF token stored in the session.

### Level 3: Advanced

- A framework such as Laravel or Symfony
- Caching
- Static analysis

#### Classes, interfaces and enums

A **class** describes a kind of object: the data it holds (properties) and what it can do (methods). Modern PHP makes classes short: **constructor promotion** declares and sets properties in one line, `readonly` stops a property from changing after it is set, and **enums** (PHP 8.1) list a fixed set of choices. An **interface** is a promise that a class provides certain methods.

> **Real-life example:** A food delivery app tracks each order's status: placed, cooking, on the way, delivered. An enum makes a typo like "deliverd" impossible, because only the listed cases exist.

```php
<?php
enum Status: string {
    case Placed = 'placed';
    case Cooking = 'cooking';
    case OnTheWay = 'on the way';
    case Delivered = 'delivered';

    public function next(): ?Status {
        return match ($this) {
            Status::Placed => Status::Cooking,
            Status::Cooking => Status::OnTheWay,
            Status::OnTheWay => Status::Delivered,
            Status::Delivered => null,
        };
    }
}

interface HasTotal { public function total(): float; }

final class Order implements HasTotal {
    public function __construct(
        public readonly int $id,
        private array $items,           // name => price
        public Status $status = Status::Placed,
    ) {}
    public function total(): float { return array_sum($this->items); }
    public function advance(): void { $this->status = $this->status->next() ?? $this->status; }
}

$o = new Order(101, ["Biryani" => 240, "Raita" => 40]);
while ($o->status !== Status::Delivered) {
    echo "Order {$o->id}: {$o->status->value}\n";
    $o->advance();
}
echo "Order {$o->id}: {$o->status->value}, total Rs {$o->total()}\n";
try {
    $o->id = 5;
} catch (Error $e) {
    echo get_class($e), ": ", $e->getMessage(), "\n";
}
```
```text
Order 101: placed
Order 101: cooking
Order 101: on the way
Order 101: delivered, total Rs 280
Error: Cannot modify readonly property Order::$id
```

`final` stops other classes from extending `Order`. Trying to change a `readonly` property throws an `Error`, which the last lines catch and show.

**Predict:** Can `Status::from('cancelled')` work? *(Answer: no. It throws a `ValueError`, because no case has that value; `Status::tryFrom('cancelled')` returns `null` instead.)*

#### Strict types and static analysis

By default PHP quietly converts values to the declared type: pass `"5"` to an `int` parameter and you get `5`. Putting `declare(strict_types=1);` at the top of a file turns that off, so a wrong type is an error at once. **Static analysis** tools such as PHPStan and Psalm read your code without running it and find type mistakes, missing methods and impossible conditions before users do.

> **Real-life example:** A payments team's code once added a discount passed as the text "10%" to a price. With loose types PHP turned "10%" into 10 with a warning and overcharged quietly. Strict types and PHPStan catch this on the developer's laptop.

```php
<?php
declare(strict_types=1);

function applyDiscount(float $price, int $percent): float
{
    return round($price * (100 - $percent) / 100, 2);
}

echo applyDiscount(1499.0, 10), "\n";
try {
    echo applyDiscount(1499.0, "10"), "\n";
} catch (TypeError $e) {
    echo "TypeError: ", explode(", called", $e->getMessage())[0], "\n";
}
```
```text
1349.1
TypeError: applyDiscount(): Argument #2 ($percent) must be of type int, string given
```

An `int` is still accepted where a `float` is expected, even in strict mode, because that conversion never loses information. Tools are run from the command line, for example `vendor/bin/phpstan analyse src --level 6`, and the level goes up as a codebase gets cleaner.

**Predict:** With strict types on, does `applyDiscount(1499, 10)` work? *(Answer: yes. An int may be passed as a float; it is the string "10" that fails.)*

#### Functions as values and generators

Functions can be stored in variables and passed around. An **arrow function** `fn($x) => $x * 2` is a short one that automatically sees variables from outside. `array_map`, `array_filter` and `usort` take functions. A **generator** uses `yield` to produce values one at a time, so it can walk through a huge file without loading it all into memory.

> **Real-life example:** A bank's system reads a statement file with a million lines to find large transactions. A generator keeps only one line in memory at a time.

```php
<?php
function transactions(int $n): Generator
{
    mt_srand(7);
    for ($i = 1; $i <= $n; $i++) {
        yield ['id' => $i, 'amount' => mt_rand(-50000, 90000)];
    }
}

$threshold = 80000;
$big = 0;
$net = 0;
foreach (transactions(100000) as $t) {
    $net += $t['amount'];
    if (abs($t['amount']) >= $threshold) {
        $big++;
    }
}
echo "big transactions: $big, net: Rs " . number_format($net) . "\n";
echo "peak memory under 4 MB: " . (memory_get_peak_usage() < 4 * 1024 * 1024 ? "yes" : "no") . "\n";

$prices = [499, 120, 3999, 45];
$withGst = array_map(fn($p) => round($p * 1.18), $prices);
usort($withGst, fn($a, $b) => $b <=> $a);
echo implode(", ", $withGst), "\n";
$format = number_format(...);        // a function as a value (PHP 8.1)
echo $format(1234567), "\n";
```
```text
big transactions: 7115, net: Rs 1,985,357,307
peak memory under 4 MB: yes
4719, 589, 142, 53
1,234,567
```

The `<=>` operator, nicknamed the spaceship, returns -1, 0 or 1, which is what `usort` needs to compare two items.

**Predict:** What does `iterator_to_array(transactions(3))` do to memory for a million items? *(Answer: it builds the whole array, which throws away the generator's saving; use `foreach` over the generator instead.)*

#### Caching and speed

**Caching** means keeping a result so you do not work it out again. PHP sites cache at several layers: **OPcache** keeps compiled code in memory so PHP does not reparse files on every request; an application cache (in a file, Redis or Memcached) keeps database results; and the browser or a CDN caches whole pages. Inside one request, a `static` variable in a function remembers results between calls.

> **Real-life example:** A news site's home page runs 40 database queries. Caching the result for 60 seconds means thousands of visitors share one set of queries instead of each running their own.

```php
<?php
function slowPrice(string $code): int
{
    global $slowCalls;
    $slowCalls++;
    usleep(20000);                       // stands for a 20 ms database query
    return crc32($code) % 1000 + 100;
}

function cachedPrice(string $code): int
{
    static $cache = [];
    return $cache[$code] ??= slowPrice($code);
}

$codes = array_merge(...array_fill(0, 10, ["A1", "B2", "C3"]));     // 30 lookups, 3 different items
foreach (['slowPrice', 'cachedPrice'] as $fn) {
    $slowCalls = 0;
    $sum = 0;
    foreach ($codes as $c) {
        $sum += $fn($c);
    }
    printf("%-11s sum %d, slow lookups %d, at least %d ms of waiting\n", $fn, $sum, $slowCalls, $slowCalls * 20);
}
```
```text
slowPrice   sum 17480, slow lookups 30, at least 600 ms of waiting
cachedPrice sum 17480, slow lookups 3, at least 60 ms of waiting
```

`??=` assigns only if the key is missing. The cached version does 3 slow lookups instead of 30, so it waits about 60 ms instead of 600. The hardest part of caching is knowing when a cached value is stale and must be thrown away.

**Predict:** The price of item A1 changes in the database during the request. What does `cachedPrice("A1")` return? *(Answer: the old price, because the cache never checks again. Real caches set an expiry time or are cleared when data changes.)*

#### How frameworks are built

Laravel and Symfony are large, but the core idea is small: every request goes to one file (the **front controller**), a **router** matches the address to a function (a **controller**), and the controller returns a response, often by filling a **template**. Building a tiny version shows what the frameworks do for you.

> **Real-life example:** A college fest website needs pages for events, one page per event and a registration form. A router keeps one small function per page instead of one PHP file per page.

```php
<?php
final class Router {
    private array $routes = [];
    public function get(string $pattern, callable $handler): void {
        $regex = '#^' . preg_replace('#\{(\w+)\}#', '(?P<$1>[^/]+)', $pattern) . '$#';
        $this->routes[] = [$regex, $handler];
    }
    public function dispatch(string $path): string {
        foreach ($this->routes as [$regex, $handler]) {
            if (preg_match($regex, $path, $m)) {
                return $handler(...array_filter($m, 'is_string', ARRAY_FILTER_USE_KEY));
            }
        }
        return "404 Not found: $path";
    }
}

$events = ["robotics" => "Robo Wars, 10 AM", "quiz" => "Tech Quiz, 2 PM"];
$app = new Router();
$app->get('/', fn() => "Welcome! " . count($events) . " events");
$app->get('/events/{slug}', fn($slug) => $events[$slug] ?? "No event called " . htmlspecialchars($slug));

foreach (['/', '/events/quiz', '/events/dance', '/tickets'] as $path) {
    echo str_pad($path, 15) . " -> " . $app->dispatch($path) . "\n";
}
```
```text
/               -> Welcome! 2 events
/events/quiz    -> Tech Quiz, 2 PM
/events/dance   -> No event called dance
/tickets        -> 404 Not found: /tickets
```

The router turns `{slug}` into a named group in a regular expression, then passes what it matched to the handler. Real frameworks add middleware (code that runs before every handler, such as checking login), dependency injection, a database layer (Eloquent in Laravel, Doctrine in Symfony) and templates (Blade, Twig).

**Predict:** What would `/events/` (with nothing after the slash) return? *(Answer: 404, because `[^/]+` needs at least one character.)*

#### Theory recap

This level moved from writing scripts to designing programs. Classes, interfaces and enums let the **type system** describe your domain, so impossible states, like an order with status "deliverd", cannot even be written. Strict types and static analysis move error-finding from run time, when users hit the bug, to development time.

Generators and first-class functions are about **separating what from how**: the code that produces data does not need to know what consumes it. Caching trades memory and freshness for speed, and every cache needs an answer to "when is this stale?". Frameworks package all of these patterns so a team can build quickly while following the same structure.

#### Worked example

> **Real-life example:** A movie-ticket site must never sell the same seat twice. Its booking code models seats as objects with a status, and rejects any change that breaks the rules.

1. Model a seat's state with an enum: free, held or sold.
2. Only allow the moves free to held, held to sold and held back to free; anything else throws an exception.
3. Run a few bookings, including a double booking that must fail.

#### Code

```php
<?php
declare(strict_types=1);

enum SeatState { case Free; case Held; case Sold; }

final class Seat {
    public function __construct(public readonly string $label, private SeatState $state = SeatState::Free) {}
    public function move(SeatState $to): void {
        $allowed = match ($this->state) {
            SeatState::Free => [SeatState::Held],
            SeatState::Held => [SeatState::Sold, SeatState::Free],
            SeatState::Sold => [],
        };
        if (!in_array($to, $allowed, true)) {
            throw new DomainException("{$this->label}: cannot go from {$this->state->name} to {$to->name}");
        }
        $this->state = $to;
    }
    public function state(): string { return $this->state->name; }
}

$seats = ["A1" => new Seat("A1"), "A2" => new Seat("A2")];
$steps = [["A1", SeatState::Held], ["A1", SeatState::Sold], ["A2", SeatState::Sold], ["A1", SeatState::Held]];
foreach ($steps as [$label, $to]) {
    try {
        $seats[$label]->move($to);
        echo "$label is now {$seats[$label]->state()}\n";
    } catch (DomainException $e) {
        echo "Refused: {$e->getMessage()}\n";
    }
}
```

**What you should see:** A1 held and then sold, A2 refused because it was never held, and a second hold on the sold seat A1 refused.

```text
A1 is now Held
A1 is now Sold
Refused: A2: cannot go from Free to Sold
Refused: A1: cannot go from Sold to Held
```

#### Try it yourself

1. Add a `Cancelled` state that only a sold seat can move to. *(Answer: add the case, then make `Sold => [SeatState::Cancelled]` and `Cancelled => []` in the `match`.)*
2. Why pass `true` as the third argument of `in_array`? *(Answer: it makes the comparison strict (`===`), so only the exact enum case matches.)*

#### Common mistakes

- Making every property public and changing objects from anywhere, which breaks the rules the class should protect.
- Turning on strict types in some files and not others, then being surprised when behaviour differs.
- Caching without an expiry or a way to clear the cache, so users see old data.

#### Diagram

How a request flows through a framework such as Laravel or Symfony:

```mermaid
flowchart LR
    R[Request] --> F[Front controller: index.php]
    F --> M[Middleware: login, CSRF check]
    M --> RT[Router matches the address]
    RT --> C[Controller]
    C --> DB[(Database through the ORM)]
    C --> T[Template fills the HTML]
    T --> S[Response sent]
```

#### More worked examples

##### Traits: sharing code between unrelated classes

> **Real-life example:** In a school system, students, teachers and invoices all need a "created at" timestamp and a short description for logs, but they are not kinds of the same thing.

A **trait** is a bundle of methods that several classes can include, without forcing them into one family tree.

```php
<?php
trait Timestamps {
    private string $created;
    public function touch(string $when): static { $this->created = $when; return $this; }
    public function createdAt(): string { return $this->created; }
}

final class Student { use Timestamps; public function __construct(public string $name) {} }
final class Invoice { use Timestamps; public function __construct(public int $amount) {} }

$s = (new Student("Asha"))->touch("2027-01-01 09:00");
$i = (new Invoice(12500))->touch("2027-01-01 09:05");
echo "{$s->name} joined at {$s->createdAt()}\n";
echo "Invoice for Rs {$i->amount} raised at {$i->createdAt()}\n";
echo "Student uses: " . implode(", ", class_uses($s)) . "\n";
```

**What you should see:** Both objects reporting their timestamps through the shared trait, and `class_uses` listing the trait.

```text
Asha joined at 2027-01-01 09:00
Invoice for Rs 12500 raised at 2027-01-01 09:05
Student uses: Timestamps
```

**Try it yourself.** Why does `touch` return `static`? *(Answer: returning the object itself allows chaining, as in `(new Student("Asha"))->touch(...)`, and `static` means the return type is whatever class used the trait.)*

##### Testing a function with assertions

> **Real-life example:** A fintech team must prove its interest calculation is right before every release. Automated tests run the function on known cases and fail loudly if anything changes.

Real projects use **PHPUnit** or **Pest**. The idea is the same as this small test runner: known inputs, expected outputs, and a clear report.

```php
<?php
function simpleInterest(float $principal, float $ratePercent, float $years): float
{
    if ($principal < 0 || $years < 0) throw new InvalidArgumentException("negative input");
    return round($principal * $ratePercent * $years / 100, 2);
}

$tests = [
    "one year at 8%"   => fn() => simpleInterest(10000, 8, 1) === 800.0,
    "half a year"      => fn() => simpleInterest(10000, 8, 0.5) === 400.0,
    "zero rate"        => fn() => simpleInterest(5000, 0, 3) === 0.0,
    "negative rejects" => function () {
        try { simpleInterest(-1, 8, 1); return false; } catch (InvalidArgumentException) { return true; }
    },
];
$passed = 0;
foreach ($tests as $name => $test) {
    $ok = $test();
    $passed += (int)$ok;
    echo ($ok ? "PASS " : "FAIL ") . $name . "\n";
}
echo "$passed of " . count($tests) . " tests passed\n";
```

**What you should see:** All four tests passing, including the one that checks a negative amount is rejected.

```text
PASS one year at 8%
PASS half a year
PASS zero rate
PASS negative rejects
4 of 4 tests passed
```

**Try it yourself.** Add a test for compound interest being larger than simple interest over 5 years. *(Answer: write a `compound()` function with `$p * (1 + $r / 100) ** $y - $p` and test that it is greater than `simpleInterest` for the same inputs.)*

#### Project for this level: a small REST API with a router and tests

It uses classes, strict types, a router and tests, the everyday tools of a PHP backend developer.

1. Build a router like the one above that also handles POST and returns JSON with `json_encode`.
2. Add endpoints to list, add and delete tasks, stored in SQLite through a small repository class.
3. Turn on strict types everywhere and run PHPStan at level 6 until it reports no errors.
4. Write PHPUnit tests for the repository and for each endpoint's JSON output.

**Done when:** `curl -X POST -d '{"title":"Revise DBMS"}' localhost:8000/tasks` adds a task and the tests pass.

**Stretch goal:** rebuild the same API in Laravel or Symfony and compare how much code each needed.

### Level 4: Master's and PhD level

- How PHP was made fast
- Web security research
- Moving large code to types

**A master's-size project:** Measure one site with and without a compiled cache, and explain where time goes.

#### How PHP runs your code

The program that runs PHP is the **Zend Engine**. For each file it does four steps: a **lexer** splits the text into tokens, a **parser** builds an abstract syntax tree (AST), a **compiler** turns the tree into **opcodes** (simple instructions for a virtual machine), and the **executor** runs them one by one. Without a cache, every request repeats all four steps for every file it includes.

**OPcache** stores the compiled opcodes in shared memory, so later requests skip straight to running them; on a large framework app this typically saves a big share of each request's time. PHP 7 (2015) rewrote the engine's internal data structures, roughly doubling speed over PHP 5.6, and PHP 8.0 (2020) added a **JIT** compiler that turns hot opcodes into machine code. The JIT helps most with maths-heavy code; ordinary web pages spend their time waiting on databases, so they gain much less.

> **Real-life example:** Facebook, with one of the largest PHP codebases in the world, found PHP too slow and built HipHop, which translated PHP to C++, and then HHVM, a JIT virtual machine. That pressure is part of why PHP 7 made its own engine so much faster.

You can see the tokens the lexer produces:

```php
<?php
$code = '<?php $total = $price * 2;';
foreach (token_get_all($code) as $t) {
    if (is_array($t)) {
        if ($t[0] !== T_WHITESPACE) echo str_pad(token_name($t[0]), 22) . $t[1] . "\n";
    } else {
        echo str_pad("(single character)", 22) . $t . "\n";
    }
}
echo "OPcache extension loaded: " . (extension_loaded('Zend OPcache') ? "yes" : "no") . "\n";
echo "PHP " . PHP_MAJOR_VERSION . "." . PHP_MINOR_VERSION . "\n";
```
```text
T_OPEN_TAG            <?php
T_VARIABLE            $total
(single character)    =
T_VARIABLE            $price
(single character)    *
T_LNUMBER             2
(single character)    ;
OPcache extension loaded: yes
PHP 8.3
```

To see opcodes too, the `vld` extension or `php -d opcache.opt_debug_level=0x10000` prints them. Reading opcodes for a slow function is the first step in understanding why it is slow.

**Predict:** A page spends 80% of its time waiting for the database. Could the JIT make it twice as fast? *(Answer: no. Even making the PHP part infinitely fast saves at most 20% of the time; this limit is Amdahl's law.)*

#### Values, reference counts and copy-on-write

Inside the engine every value is a **zval**: a small structure holding a type tag and either the value itself (for numbers and booleans) or a pointer to a larger structure (for strings, arrays and objects). Those larger structures carry a **reference count**. Assigning `$b = $a` for an array does not copy it; both names point to the same array and the count goes up. Only when one of them is changed does PHP make a real copy. This is **copy-on-write**, and it is why passing big arrays to functions is cheap.

Objects work differently: an object variable holds a handle to the object, so two variables really share one object, and changing it through one is visible through the other. When a count reaches zero the memory is freed at once; a separate **cycle collector** finds groups of objects that only point to each other.

> **Real-life example:** A reporting job loads a 50 MB array and passes it to ten functions. Thanks to copy-on-write it still uses about 50 MB, not 500, as long as the functions only read it.

```php
<?php
$start = memory_get_usage();
$a = range(1, 200000);
$afterA = memory_get_usage();
$b = $a;                                  // shares the same array
$afterB = memory_get_usage();
$b[] = 0;                                 // now PHP must copy it
$afterChange = memory_get_usage();

$kb = fn($n) => round($n / 1024) . " KB";
echo "array made:      +" . $kb($afterA - $start) . "\n";
echo "after \$b = \$a:   +" . $kb($afterB - $afterA) . " (no copy)\n";
echo "after changing:  +" . $kb($afterChange - $afterB) . " (the copy)\n";

$o1 = new stdClass; $o1->n = 1;
$o2 = $o1;                                // same object
$o2->n = 99;
echo "object shared: o1->n is {$o1->n}\n";
```
```text
array made:      +4100 KB
after $b = $a:   +0 KB (no copy)
after changing:  +4100 KB (the copy)
object shared: o1->n is 99
```

**Predict:** You pass a large array to a function that only counts its items. Is it copied? *(Answer: no. The function gets another reference to the same array, and no copy is made unless the function changes it.)*

#### Security research on the web

Most serious web attacks are one pattern: **data treated as code**. SQL injection, cross-site scripting (XSS), command injection and template injection all happen when untrusted text reaches an interpreter. PHP's history adds its own lessons: **type juggling** with `==` let some password checks accept the wrong input, because strings like `"0e123"` and `"0e456"` both look like the number 0 in scientific notation and so compare as equal. **Unserialising** untrusted data with `unserialize` could build attacker-chosen objects, leading to code execution. Researchers study these with **taint analysis**, which tracks untrusted data from input to dangerous calls, and fuzzing.

> **Real-life example:** Passwords must never be stored as plain text or with a fast hash like MD5, because leaked databases are cracked within hours. PHP's `password_hash` uses a slow, salted algorithm, and `password_verify` compares safely.

```php
<?php
var_dump("0e462097431906509019562988736854" == "0e830400451993494058024219903391");   // loose: true!
var_dump("0e462097431906509019562988736854" === "0e830400451993494058024219903391");  // strict: false

$hash = password_hash("monsoon-2027", PASSWORD_DEFAULT);
echo "hash starts with: " . substr($hash, 0, 7) . "... length " . strlen($hash) . "\n";
var_dump(password_verify("monsoon-2027", $hash), password_verify("monsoon-2026", $hash));
echo "same password hashed twice gives the same text: " . (password_hash("x", PASSWORD_DEFAULT) === password_hash("x", PASSWORD_DEFAULT) ? "yes" : "no") . "\n";
echo "safe comparison of tokens: " . (hash_equals("abc123", "abc123") ? "match" : "no match") . "\n";
```
```text
bool(true)
bool(false)
hash starts with: $2y$10$... length 60
bool(true)
bool(false)
same password hashed twice gives the same text: no
safe comparison of tokens: match
```

Each `password_hash` call adds a random **salt**, so the same password never gives the same stored text, and attackers cannot use precomputed tables. `hash_equals` compares in constant time, so an attacker cannot guess a token letter by letter from how long the check takes.

**Predict:** Why is `md5($password)` a bad way to store passwords even though it is a hash? *(Answer: MD5 is designed to be fast, so an attacker can try billions of guesses a second; password hashes are deliberately slow and salted.)*

#### Moving a large codebase to types

Old PHP code often has no types at all. Adding them to millions of lines cannot happen in one step, so teams use **gradual typing**: types are added file by file, tools such as PHPStan start at a low level and rise, and a **baseline** file records today's errors so only new ones fail the build. Research on gradual typing studies the cost of checks at the boundary between typed and untyped code, and how to infer types automatically from how code is used.

Facebook went further and created **Hack**, a PHP dialect with a sound static type checker, generics and async, running on HHVM. Many of its ideas, such as typed properties, union types and enums, later arrived in PHP itself through the public RFC process, where the community votes on each change.

> **Real-life example:** A company with a ten-year-old PHP shop adds `declare(strict_types=1)` and types to its payment module first, because a type bug there costs money, and leaves the rarely changed admin pages for later.

```php
<?php
declare(strict_types=1);

/** A tiny "inferrer": guess a parameter type from the values seen in calls. */
function inferType(array $seen): string
{
    $types = array_unique(array_map(fn($v) => get_debug_type($v), $seen));
    sort($types);
    return count($types) === 1 ? $types[0] : implode('|', $types);
}

$calls = [
    'price' => [499, 1299.5, 45],
    'name'  => ['Asha', 'Ravi'],
    'notes' => ['late', null, 'paid'],
];
foreach ($calls as $param => $values) {
    echo str_pad("\$$param", 8) . "-> " . inferType($values) . "\n";
}
```
```text
$price  -> float|int
$name   -> string
$notes  -> null|string
```

This toy shows the idea behind real type-inference tools: watch values, then propose a declared type such as `float|int` or `?string` for a human to confirm.

**Predict:** The inferrer proposes `float|int` for `$price`. What single type would you declare, and why? *(Answer: `float`, because PHP accepts an int wherever a float is declared, and one type is simpler to reason about.)*

#### Open questions

- **Speed without a JIT tax:** when does a JIT repay its compile time for typical web requests, and can engines share compiled code safely between processes?
- **Sound types for a dynamic language:** how much runtime checking does sound gradual typing need, and can static tools prove whole applications free of type errors?
- **Finding injection bugs automatically:** how precise can taint analysis be on large PHP applications that use dynamic features like variable variables and `eval`?

#### Theory recap

At this level, PHP is a subject of study rather than only a tool. The engine pipeline (lex, parse, compile, execute) explains why bytecode caches matter. Zvals, reference counting and copy-on-write explain PHP's memory behaviour and why arrays can be passed freely. Web security research generalises the rule from Level 2, keep data and code apart, into techniques such as taint analysis. Gradual typing explains how large, old codebases become safer without stopping work.

#### Worked example

> **Real-life example:** The master's-size project above: measure where a request's time goes before deciding whether OPcache or the JIT will help.

1. Split a fake request into three parts: including files (parse and compile), PHP work, and waiting for the database.
2. Time each part with `hrtime`.
3. Work out the best possible speed-up if the PHP parts became free, using Amdahl's law.

#### Code

```php
<?php
function timed(callable $f): float { $t = hrtime(true); $f(); return (hrtime(true) - $t) / 1e6; }

$dir = sys_get_temp_dir() . '/phpcost' . getmypid();
@mkdir($dir);
for ($i = 0; $i < 40; $i++) {
    file_put_contents("$dir/f$i.php", "<?php function f{$i}(\$x) { return \$x * $i + " . str_repeat('1 + ', 200) . "1; }");
}
$compile = timed(function () use ($dir) { for ($i = 0; $i < 40; $i++) require "$dir/f$i.php"; });
$work = timed(function () { $s = 0; for ($i = 0; $i < 300000; $i++) $s += f7($i) % 13; });
$db = timed(fn() => usleep(30000));       // stands for 30 ms of database queries
$total = $compile + $work + $db;
printf("share of time: compile %d%%, PHP work %d%%, database %d%%\n", 100 * $compile / $total, 100 * $work / $total, 100 * $db / $total);
printf("best possible speed-up if PHP parts cost nothing: %.1fx\n", $total / $db);
array_map('unlink', glob("$dir/*.php")); rmdir($dir);
```

**What you should see:** How the request's time splits between compiling, PHP work and the database wait, and the largest speed-up any PHP optimisation could give. The exact shares depend on your machine, and the database wait usually sets the limit.

```text
share of time: compile 0%, PHP work 76%, database 22%
best possible speed-up if PHP parts cost nothing: 4.4x
```

#### Try it yourself

1. Run the same script with `php -d opcache.enable_cli=1` twice in a row. Which share should shrink? *(Answer: the compile share, because OPcache serves the cached opcodes, though in the command line each run starts with an empty cache unless a file cache is set.)*
2. Why is the best speed-up limited by the database time? *(Answer: Amdahl's law: whatever PHP cannot speed up, here the database wait, is still there after every optimisation.)*

#### Common mistakes

- Turning on the JIT and expecting big gains for database-bound web pages.
- Comparing secrets with `==` or `===` instead of `hash_equals`, which can leak information through timing.
- Calling `unserialize` on data a user can change; use `json_decode` instead.

#### Diagram

The Zend Engine's path from source file to result, and where OPcache and the JIT fit:

```mermaid
flowchart LR
    S[.php file] --> L[Lexer: tokens]
    L --> P[Parser: syntax tree]
    P --> C[Compiler: opcodes]
    C --> O[(OPcache: shared memory)]
    O --> E[Executor runs opcodes]
    E -- hot code --> J[JIT: machine code]
    J --> E
```

#### Research questions

- How much of a typical web request can a JIT speed up, and can compiled code be shared safely between PHP processes? (Start with the HipHop virtual machine paper below.)
- Can static tools prove a whole PHP application free of type errors while keeping gradual adoption possible?
- How precise can taint analysis be on large PHP apps that use dynamic features like variable variables and `eval`?

#### More worked examples

##### Finding a cycle the reference counter cannot free

> **Real-life example:** A long-running PHP worker that processes queue jobs slowly eats memory, because objects that point at each other are never freed by reference counting alone.

Two objects pointing at each other keep each other's count above zero. PHP's **cycle collector** finds and frees such groups; `gc_collect_cycles()` runs it on demand.

```php
<?php
final class Node { public ?Node $other = null; public string $blob; }

gc_disable();
$before = memory_get_usage();
for ($i = 0; $i < 2000; $i++) {
    $a = new Node; $b = new Node;
    $a->blob = str_repeat('x', 1000);
    $a->other = $b; $b->other = $a;        // a cycle
}
unset($a, $b);
$leaked = memory_get_usage() - $before;
$freed = gc_collect_cycles();
gc_enable();
echo "memory held by cycles: about " . round($leaked / 1024) . " KB\n";
echo "objects freed by the cycle collector: $freed\n";
```

**What you should see:** About 2 MB held by 2,000 pairs of objects that point at each other, then the cycle collector freeing all 4,000 objects.

```text
memory held by cycles: about 2837 KB
objects freed by the cycle collector: 6000
```

**Try it yourself.** How could you avoid the cycle in the first place? *(Answer: set `$a->other = null` when done, or use `WeakReference` for the back link, which does not raise the reference count.)*

##### A tiny taint tracker

> **Real-life example:** Security researchers scan thousands of open-source PHP apps for places where `$_GET` flows into a database query without being cleaned. Their tools track "taint" through the code.

This toy marks values as tainted when they come from input, passes the mark through string joins, and removes it only when a value is escaped. A real analysis does this on the code itself, without running it.

```php
<?php
final class Val {
    public function __construct(public string $s, public bool $tainted) {}
}
function input(string $s): Val { return new Val($s, true); }
function lit(string $s): Val { return new Val($s, false); }
function concat(Val ...$parts): Val {
    return new Val(implode('', array_map(fn($p) => $p->s, $parts)), array_reduce($parts, fn($t, $p) => $t || $p->tainted, false));
}
function escapeHtml(Val $v): Val { return new Val(htmlspecialchars($v->s), false); }
function sink(string $where, Val $v): void {
    echo str_pad($where, 14) . ($v->tainted ? "WARNING: tainted data reaches here" : "ok") . "\n";
}

$name = input('<b>Asha</b>');
sink("echo (raw)", concat(lit("Hello "), $name));
sink("echo (escaped)", concat(lit("Hello "), escapeHtml($name)));
sink("SQL query", concat(lit("SELECT * FROM users WHERE name = '"), $name, lit("'")));
```

**What you should see:** Warnings where untrusted input reaches raw output and the SQL query, and "ok" where it was escaped first.

```text
echo (raw)    WARNING: tainted data reaches here
echo (escaped)ok
SQL query     WARNING: tainted data reaches here
```

**Try it yourself.** Escaping for HTML removes the taint here. Should it also count as safe for SQL? *(Answer: no. Each sink needs its own kind of cleaning; real taint tools track which sanitiser was applied, and prepared statements are the fix for SQL.)*

#### Project for this level: measure a real site with and without OPcache

This is the master's-size project above, with the steps spelled out.

1. Install a real PHP application, such as WordPress or a Laravel starter app, on your laptop with PHP's built-in server or PHP-FPM.
2. Load-test one page with a tool such as `ab` or `wrk`, first with OPcache off, then on, then with the JIT on, keeping everything else the same.
3. Profile one request with Xdebug or SPX to see which functions and queries take the time.
4. Write up the results with Amdahl's law: how much of the time each change could have saved, and how much it did.

**Done when:** you have a table of requests per second and median latency for the three settings, with an explanation of each difference.

**Stretch goal:** repeat the measurement on HHVM or FrankenPHP and compare the designs.

## Project: a link shortener, step by step

You will build the heart of a link-shortening service, like the ones that turn a long address into a short code. It runs in the terminal and stores links in SQLite. For each step, **try it yourself for ten minutes**, then open the solution.

**Step 1: turn a number into a short code.** Each saved link gets a number from the database (1, 2, 3...). Turn that number into a short code using the 62 characters 0 to 9, a to z and A to Z, the way decimal uses 10 digits. What is the code for 0?

<details><summary>Show step 1</summary>

```php
<?php
const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

function encode(int $n): string
{
    if ($n === 0) return ALPHABET[0];
    $code = '';
    while ($n > 0) {
        $code = ALPHABET[$n % 62] . $code;
        $n = intdiv($n, 62);
    }
    return $code;
}

foreach ([0, 61, 62, 125000] as $n) {
    echo "$n -> " . encode($n) . "\n";
}
```
```text
0 -> 0
61 -> Z
62 -> 10
125000 -> ww8
```

This is base 62: each position is worth 62 times the one to its right, just as in binary each is worth 2 times.

</details>

**Step 2: turn the code back into a number.** When someone opens a short link, you need the number to find the row. Reverse step 1. How do you find a character's value?

<details><summary>Show step 2</summary>

```php
<?php
const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

function decode(string $code): int
{
    $n = 0;
    foreach (str_split($code) as $ch) {
        $pos = strpos(ALPHABET, $ch);
        if ($pos === false) throw new InvalidArgumentException("bad character $ch");
        $n = $n * 62 + $pos;
    }
    return $n;
}

echo decode('10'), " ", decode('wws'), "\n";
```
```text
62 125020
```

`strpos` returns `false` for a missing character, and `0` for the first one, so the check must use `=== false`.

</details>

**Step 3: store links and count visits.** Create a table with an id, the long address and a visit counter. Write `shorten($url)` that checks the address with `filter_var`, saves it and returns its code, and `visit($code)` that adds one to the counter and returns the address. Which SQL keeps the counter correct if two visits arrive at once?

<details><summary>Show the whole program</summary>

```php
<?php
declare(strict_types=1);
const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

function encode(int $n): string {
    $code = '';
    do { $code = ALPHABET[$n % 62] . $code; $n = intdiv($n, 62); } while ($n > 0);
    return $code;
}
function decode(string $code): int {
    $n = 0;
    foreach (str_split($code) as $ch) {
        $pos = strpos(ALPHABET, $ch);
        if ($pos === false) throw new InvalidArgumentException("bad code");
        $n = $n * 62 + $pos;
    }
    return $n;
}

final class Shortener {
    public function __construct(private PDO $db) {
        $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $db->exec("CREATE TABLE IF NOT EXISTS links (id INTEGER PRIMARY KEY, url TEXT NOT NULL, visits INTEGER NOT NULL DEFAULT 0)");
    }
    public function shorten(string $url): string {
        if (!filter_var($url, FILTER_VALIDATE_URL) || !preg_match('#^https?://#', $url)) {
            throw new InvalidArgumentException("not a web address: $url");
        }
        $this->db->prepare("INSERT INTO links (url) VALUES (?)")->execute([$url]);
        return encode((int)$this->db->lastInsertId() + 1000);     // start codes at 3 characters
    }
    public function visit(string $code): ?string {
        $id = decode($code) - 1000;
        $this->db->prepare("UPDATE links SET visits = visits + 1 WHERE id = ?")->execute([$id]);
        $stmt = $this->db->prepare("SELECT url FROM links WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetchColumn() ?: null;
    }
    public function stats(): array {
        return $this->db->query("SELECT url, visits FROM links ORDER BY visits DESC")->fetchAll(PDO::FETCH_KEY_PAIR);
    }
}

$s = new Shortener(new PDO('sqlite::memory:'));
$a = $s->shorten('https://www.isro.gov.in/');
$b = $s->shorten('https://en.wikipedia.org/wiki/Alan_Turing');
echo "codes: $a, $b\n";
foreach ([$a, $b, $a, $a, 'zz9'] as $code) {
    echo "$code -> " . ($s->visit($code) ?? "not found") . "\n";
}
try {
    $s->shorten('javascript:alert(1)');
} catch (InvalidArgumentException $e) {
    echo "refused: {$e->getMessage()}\n";
}
print_r($s->stats());
```
```text
codes: g9, ga
g9 -> https://www.isro.gov.in/
ga -> https://en.wikipedia.org/wiki/Alan_Turing
g9 -> https://www.isro.gov.in/
g9 -> https://www.isro.gov.in/
zz9 -> not found
refused: not a web address: javascript:alert(1)
Array
(
    [https://www.isro.gov.in/] => 3
    [https://en.wikipedia.org/wiki/Alan_Turing] => 1
)
```

`visits = visits + 1` lets the database do the adding in one step, so two visits at the same moment cannot overwrite each other. Rejecting addresses that do not start with `http` or `https` stops someone from shortening a `javascript:` link that would run code in a visitor's browser.

</details>

**Step 4: put it on the web.** Make `index.php` that reads the code from the address, calls `visit`, and sends the visitor on with `header("Location: $url", true, 302)`, and a form that calls `shorten`. Run it with `php -S localhost:8000` and try your own links.

## Test yourself

```tutor
# Running PHP -> from-a-file-to-a-running-program
? How do you join two pieces of text in PHP?
* With a dot, as in `"a" . "b"`
- With a plus, as in `"a" + "b"`
- With a comma only
~ What does `+` do to text that looks like numbers?
! The dot joins text. `+` always tries to add numbers.
? What does this print?
| $n = 5;
| echo 'n is $n';
= n is $n
~ Do single quotes fill in variables?
! Single quotes print exactly what is written; double quotes fill in `$n`.
? PHP reports a syntax error on line 4, but line 4 looks fine. Where else should you look?
* The end of line 3, for a missing semicolon or bracket
- Line 5
- The first line of the file
~ Where did PHP notice the problem, and where could it have started?
! PHP notices a missing `;` only when the next line begins, so the real mistake is usually just before the line it names.
# Comparing values -> choices-and-loops
? Which comparison also checks the type?
* `===`
- `==`
- `=`
~ How many equals signs does the strict version have?
! `===` needs the same value and the same type; `=` assigns.
? What is the result of `"10" === 10`?
* false
- true
- an error
~ Is one of them a string?
! Same value, different types, so strict comparison is false.
? Why can `"0e12" == "0e99"` be true?
* PHP reads both as numbers in scientific notation, and both are 0
- They are the same length
- PHP compares only the first two characters
~ What number is 0 times ten to the power 12?
! Loose comparison converts number-like strings. This is why secrets must be compared with `===` or `hash_equals`.
# Arrays -> arrays
? What is the first position in a PHP list?
= 0
~ Does counting start at 0 or 1?
! Lists count from 0.
? Which line adds "Pant" to the end of the list `$team`?
* `$team[] = "Pant";`
- `$team + "Pant";`
- `$team[count] = "Pant";`
~ What do empty square brackets mean when you assign?
! `[] =` appends to the end.
? Which sort keeps each name next to its score and puts the highest score first?
* `arsort($scores)`
- `sort($scores)`
- `ksort($scores)`
~ Which one sorts by value, in reverse, keeping keys?
! `arsort` sorts by value, high to low, keeping the keys; `sort` throws the names away.
# Visitor input -> reading-what-a-visitor-sends
? Which function makes a visitor's text safe to print inside HTML?
= htmlspecialchars || htmlspecialchars()
~ Which function turns `<` into `&lt;`?
! `htmlspecialchars` stops the browser from running text as tags or scripts.
? What does `$_GET["q"] ?? ""` give if there is no `q` in the address?
* An empty string
- null with a warning
- The text "q"
~ What does `??` do when the left side is missing?
! `??` falls back to the right-hand value without a warning.
? A visitor types `<script>` into a search box and the page prints it raw. What is this attack called?
* Cross-site scripting (XSS)
- SQL injection
- A buffer overflow
~ Where does the script run: in the database or in the browser?
! The script runs in other visitors' browsers, which is cross-site scripting.
# Safe queries -> safe-database-queries-with-pdo
? What keeps a visitor's text from changing the meaning of an SQL query?
* A prepared statement with placeholders
- Putting the text in double quotes
- Removing all spaces
~ How can the query and the value be sent separately?
! Placeholders send the value apart from the SQL, so it can never be read as code.
? In `prepare("SELECT * FROM books WHERE title LIKE ?")`, where do the `%` wildcards go?
* In the value passed to `execute`, such as `["%$word%"]`
- Around the question mark in the SQL
- Nowhere, `LIKE` adds them
~ Is the wildcard part of the query or part of the search text?
! The wildcards are part of the value, so they go into the array you pass to `execute`.
? Why store passwords with `password_hash` instead of `md5`?
* It is slow and salted, so guessing is expensive and identical passwords look different
- It is shorter
- MD5 cannot handle long passwords
~ How fast can an attacker try guesses against each kind of hash?
! Password hashes are designed to be slow and add a random salt; MD5 is fast and unsalted.
# Classes and enums -> classes-interfaces-and-enums
? What does `readonly` on a property mean?
* It can be set once, in the constructor, and never changed after
- It can never be set
- Only the class can read it
~ When is a readonly property allowed to get its value?
! A readonly property is set once; changing it later throws an `Error`.
? What does `Status::tryFrom('cancelled')` return if no case has that value?
= null
~ Which of `from` and `tryFrom` throws an error?
! `from` throws a `ValueError`; `tryFrom` returns `null`.
? Why model an order's status with an enum instead of a string?
* Only the listed cases can exist, so a typo becomes an error
- Enums are faster to print
- Strings cannot be compared
~ What happens with a misspelled string status?
! With strings, "deliverd" is quietly accepted; with an enum, a wrong case does not exist.
# Inside the engine -> values-reference-counts-and-copy-on-write
? After `$b = $a;` for a large array, when does PHP actually copy it?
* Only when one of them is changed
- Immediately
- Never
~ What does copy-on-write mean?
! Both names share one array until one is changed; only then is a copy made.
? What does OPcache store?
* Compiled opcodes, so files are not parsed again on every request
- Database results
- The HTML of each page
~ Which step of running PHP does it let the engine skip?
! OPcache keeps the compiled opcodes in shared memory, skipping the lex, parse and compile steps.
? A page spends 90% of its time waiting for the database. What is the largest speed-up a faster PHP engine could give it?
* About 1.1 times
- About 2 times
- About 10 times
~ If the 10% that is PHP became free, what fraction of the time is left?
! Amdahl's law: 90% remains, so the best possible speed-up is 1 / 0.9, about 1.1 times.
```

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [The HipHop virtual machine](https://doi.org/10.1145/2660193.2660199) (Adams and others, 2014). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [PHP manual](https://www.php.net/manual/en/) (PHP project). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
