# Lesson M10: The internet and the web

**Era:** 1969 to 2010s · **Time to read:** about 30 minutes

## What you'll learn

- The difference between the **internet** and the **web**
- How data travels: packets, IP addresses, TCP, DNS
- What actually happens when you open a website
- HTML, CSS and JavaScript, and why JavaScript runs in every browser
- Frontend vs backend, and what an API is

---

## 1. Internet vs web

- The **internet** is the global network of connected computers and the rules (protocols) they use to send data. It's the roads.
- The **World Wide Web** is one service running on top of the internet: pages linked together, viewed in a browser. It's one kind of traffic on those roads. Email, video calls and online games are others.

## 2. A short history

| Year | Milestone |
|---|---|
| 1969 | **ARPANET** (US research network) sends its first message between UCLA and Stanford Research Institute |
| 1971 | First network email (Ray Tomlinson picks the `@` sign) |
| 1974 | Vint Cerf and Bob Kahn publish the design of **TCP/IP** |
| 1 Jan 1983 | ARPANET switches to TCP/IP. Often called the birth of the modern internet |
| 1983 | **DNS** (Domain Name System) designed |
| 1989 | Tim Berners-Lee, at CERN, proposes the **World Wide Web** |
| 1991 | The web is opened to the public; first website goes live |
| 1993 | **Mosaic** browser makes the web graphical and popular |
| 1995 | **JavaScript** (Brendan Eich, Netscape), Amazon and eBay launch |
| 1998 | Google founded |
| 2004–06 | "Web 2.0": Gmail, Facebook, YouTube; pages that update without reloading (AJAX) |
| 2007–08 | Smartphones put the web in everyone's pocket |

## 3. How data travels

### Packets

Data isn't sent as one big stream. It's chopped into small **packets**, each labelled with where it's going. Packets may take different routes and arrive out of order; the receiver puts them back together. This is called **packet switching**, and it makes the network robust: if one route breaks, packets go another way.

### IP addresses

Every device on the internet has an **IP address**, like a postal address.

- **IPv4**: four numbers, e.g. `142.250.183.14`. Only about 4.3 billion possible (2³², remember Lesson 1), which ran out.
- **IPv6**: much longer addresses with 2¹²⁸ possibilities, slowly replacing IPv4.

### TCP and UDP

- **TCP** guarantees delivery: it numbers packets, resends lost ones, and puts them in order. Used for web pages, email, file downloads.
- **UDP** just sends and hopes: faster, no guarantees. Used for live video calls and games, where a late packet is useless anyway.

### DNS: the internet's phone book

Humans remember `google.com`; computers need an IP address. **DNS** translates names into addresses.

### Layers again

Networking is built in layers, just like the computer stack:

```
Application   HTTP, email, DNS      ← what apps speak
Transport     TCP / UDP             ← reliable or fast delivery
Internet      IP                    ← addressing and routing
Link          Wi-Fi, Ethernet, 4G/5G ← the physical hop
```

## 4. What happens when you open a website

You type `https://example.com` and press Enter:

1. Your browser asks **DNS** for example.com's IP address.
2. It opens a **TCP** connection to that address and sets up **TLS** encryption (that's the "S" in HTTPS and the padlock icon).
3. It sends an **HTTP request**: `GET / HTTP/1.1` ("please give me the home page").
4. The **server** (a computer running web server software) processes the request, maybe looks things up in a **database**, and sends back an **HTTP response**: a status code (`200 OK`, `404 Not Found`, `500 Internal Server Error`) plus content.
5. The browser reads the **HTML**, fetches the **CSS** and **JavaScript** and images it mentions, and draws the page.

That request/response pattern is called the **client-server model**: your browser is the client; the remote machine is the server.

## 5. The three languages of the browser

| Language | Role | Analogy |
|---|---|---|
| **HTML** (1991) | Structure and content: headings, paragraphs, links, buttons | The skeleton |
| **CSS** (1996) | Style: colours, fonts, layout, mobile vs desktop | The clothes |
| **JavaScript** (1995) | Behaviour: react to clicks, fetch data, update the page | The muscles |

```html
<button id="hi">Say hi</button>
<script>
  document.getElementById("hi").onclick = () => alert("Hi Sham!");
</script>
```

### Why JavaScript is everywhere

Here's an important "why this language" lesson: **JavaScript is the only programming language every web browser runs natively.** It wasn't chosen for being the best-designed language (it was famously created in about ten days). It won because it was in the browser. If you want code to run inside a web page, you write JavaScript, or something that turns into JavaScript, like **TypeScript** (2012, adds static types). **WebAssembly** (2017) now also lets other languages like C++ and Rust run in browsers for heavy tasks.

Then in 2009 **Node.js** let JavaScript run on servers too. Suddenly one language could cover both sides of a web app, which is why JavaScript/TypeScript dominates "full-stack" web development.

## 6. Frontend, backend, full-stack

- **Frontend**: what runs in the user's browser or phone: HTML, CSS, JavaScript, frameworks like **React** (2013), Vue, Angular, Next.js.
- **Backend**: what runs on the server: handling requests, business rules, security, databases. Written in almost anything: Python (Django, Flask, FastAPI), JavaScript (Node/Express), Java (Spring), Go, C#, PHP, Ruby (Rails).
- **Full-stack**: someone who works on both.

## 7. APIs: programs talking to programs

An **API (Application Programming Interface)** is a set of rules for how one program can ask another for something. On the web, APIs usually mean a server URL that returns data instead of a page, often in **JSON** format:

```
GET https://api.weather.example/today?city=Bangalore
```
```json
{"city": "Bangalore", "temp_c": 24, "sky": "cloudy"}
```

- **REST** is the most common style: URLs for things, HTTP verbs for actions (`GET` read, `POST` create, `PUT/PATCH` update, `DELETE` remove).
- **GraphQL** (Facebook, open-sourced 2015) lets the client ask for exactly the fields it wants.

APIs are how a phone app talks to its server, how your app gets payments from a payment service, and how you send prompts to an LLM (the OpenAI and Anthropic APIs are just HTTP APIs that take text in and return text out).

In Python, calling an API takes a few lines:

```python
import requests
r = requests.get("https://api.github.com/users/Shamanth-8")
print(r.json()["public_repos"])
```

---

## Key terms

- **Internet vs web**: the network vs one service on it
- **Packet / IP address / TCP / UDP / DNS**: the basics of moving data
- **HTTP / HTTPS / TLS**: how browsers and servers talk, securely
- **Client-server**: requester and responder
- **HTML / CSS / JavaScript**: structure, style, behaviour
- **Frontend / backend / full-stack**
- **API / REST / JSON**: how programs request data from each other

## Check yourself

1. Is email part of the web? Why or why not?
2. Why would a video call use UDP instead of TCP?
3. List the steps between typing a URL and seeing a page.
4. Why did JavaScript, not Python, become the language of the browser?

**Previous:** [Lesson 9](09-personal-computers-and-oop.md) · **Next:** [Lesson 11: Data, databases and SQL](11-data-databases-and-sql.md)
