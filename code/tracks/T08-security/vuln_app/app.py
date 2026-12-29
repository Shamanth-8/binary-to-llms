"""
Track 8, build-along (b): a TINY, DELIBERATELY VULNERABLE Flask app for learning.

  !!! For your own machine only. It listens on 127.0.0.1 and must never be  !!!
  !!! deployed, exposed with a tunnel, or run on a shared network.          !!!

Run:
    pip install flask          (inside a virtual environment)
    python3 app.py
    open http://127.0.0.1:5000

Each bug has two routes: /vuln/... (broken on purpose) and /safe/... (fixed).
"""

from flask import Flask, request
from markupsafe import escape

import db

app = Flask(__name__)

PAGE = """<!doctype html><html><head><meta charset="utf-8"><title>Track 8 lab</title></head>
<body style="font-family:sans-serif;max-width:720px;margin:2em auto">{body}
<p><a href="/">back to the lab index</a></p></body></html>"""

LOGIN_FORM = """<h2>{title}</h2>
<form method="post"><label>Username <input name="username"></label>
<label>Password <input name="password" type="password"></label>
<button>Log in</button></form>"""


@app.get("/")
def index():
    return PAGE.format(body="""<h1>Track 8 vulnerable lab (localhost only)</h1>
<h3>1. SQL injection</h3>
<ul><li><a href="/vuln/login">VULNERABLE login</a> | <a href="/safe/login">FIXED login</a></li>
<li><a href="/vuln/search?term=asha">VULNERABLE search</a> |
    <a href="/safe/search?term=asha">FIXED search</a></li></ul>
<h3>2. Cross-site scripting (XSS)</h3>
<ul><li><a href="/vuln/hello?name=Asha">VULNERABLE greeting</a> |
    <a href="/safe/hello?name=Asha">FIXED greeting</a></li></ul>""")


# ---------------- SQL injection ----------------
def _login(handler, title):
    if request.method == "GET":
        return PAGE.format(body=LOGIN_FORM.format(title=title))
    with db.connect() as conn:
        row = handler(conn, request.form.get("username", ""), request.form.get("password", ""))
    if row:
        return PAGE.format(body=f"<h2>Welcome, {escape(row[0])}</h2><p>Your note: {escape(row[1])}</p>")
    return PAGE.format(body="<h2>Login failed</h2>"), 401


@app.route("/vuln/login", methods=["GET", "POST"])
def vuln_login():
    return _login(db.login_vulnerable, "VULNERABLE login (string-built SQL)")


@app.route("/safe/login", methods=["GET", "POST"])
def safe_login():
    return _login(db.login_fixed, "FIXED login (parameterised SQL + scrypt)")


def _search(handler):
    term = request.args.get("term", "")
    with db.connect() as conn:
        try:
            rows = handler(conn, term)
        except Exception as err:            # a SQL error is itself a clue for attackers
            return PAGE.format(body=f"<p>Database error: {escape(err)}</p>"), 500
    items = "".join(f"<li>{escape(u)}: {escape(n)}</li>" for u, n in rows) or "<li>no match</li>"
    return PAGE.format(body=f"<h2>Results for {escape(term)}</h2><ul>{items}</ul>")


@app.get("/vuln/search")
def vuln_search():
    return _search(db.search_vulnerable)


@app.get("/safe/search")
def safe_search():
    return _search(db.search_fixed)


# ---------------- Cross-site scripting ----------------
@app.get("/vuln/hello")
def vuln_hello():
    # VULNERABLE: user input goes into HTML as-is, so a <script> tag in ?name= runs
    # in the visitor's browser. Try:  /vuln/hello?name=<script>alert('XSS')</script>
    name = request.args.get("name", "friend")
    return PAGE.format(body=f"<h2>Hello, {name}!</h2>")


@app.get("/safe/hello")
def safe_hello():
    # FIXED: escape() turns < > & " ' into harmless HTML entities (&lt; and so on),
    # so the browser shows the text instead of running it. Jinja templates in Flask
    # do this automatically; the bug usually appears when people build HTML by hand.
    name = request.args.get("name", "friend")
    resp = app.make_response(PAGE.format(body=f"<h2>Hello, {escape(name)}!</h2>"))
    # Defence in depth: a Content Security Policy that blocks inline scripts.
    resp.headers["Content-Security-Policy"] = "default-src 'self'; script-src 'self'"
    return resp


if __name__ == "__main__":
    db.reset_db()
    # host="127.0.0.1" keeps it on your machine. debug stays False: Flask's debug
    # console can run code, which you never want on a reachable app.
    app.run(host="127.0.0.1", port=5000, debug=False)
