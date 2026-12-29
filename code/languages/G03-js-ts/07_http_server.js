// 07_http_server.js: a tiny web server with only Node's standard library.
// It starts on a free port on 127.0.0.1, calls itself with fetch, prints, then stops.
// Run: node 07_http_server.js        (add --serve to keep it running on port 3000)
const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello from Node\n");
  } else if (req.method === "GET" && req.url === "/api/time") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ now: new Date().toISOString() }));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found\n");
  }
});

if (process.argv.includes("--serve")) {
  server.listen(3000, "127.0.0.1", () => console.log("http://127.0.0.1:3000"));
} else {
  server.listen(0, "127.0.0.1", async () => {
    const base = `http://127.0.0.1:${server.address().port}`;
    for (const p of ["/", "/api/time", "/nope"]) {
      const r = await fetch(base + p);
      console.log(r.status, p, (await r.text()).trim());
    }
    server.close();
  });
}
