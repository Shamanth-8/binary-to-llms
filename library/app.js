/*
 * Binary to LLMs: the computing library.
 *
 * A static, framework-free front end. It loads library/library.json (built by
 * library/build_library.py from the Markdown files) and fetches each book's
 * Markdown at runtime, rendering it with marked and highlight.js.
 *
 * Routes (all in the URL hash, so it works on any static host or sub-path):
 *   #/                      lobby
 *   #/floor/<key>           a floor: "basement", "1972", ...
 *   #/read/<id>[/<anchor>]  reading room for a book (M5, C3, G1, T8, ...)
 *   #/doc/<path>[::anchor]  a non-book Markdown file (timeline.md, glossary.md, ...)
 *   #/start                 the "Start here" path for complete beginners
 *   #/part/<M|C|G|T>        every book of one part
 *   #/wing/reference        books not yet placed on the timeline
 *   #/map                   reading-progress map of every floor
 * A "?via=start" or "?via=floor:1972" suffix remembers how a book was reached,
 * so next / previous follow the same path.
 */
(function () {
  "use strict";

  var DATA_URL = "library/library.json";
  var STORE = { read: "b2l:read", theme: "b2l:theme", last: "b2l:last" };

  var lib = null;                 // library.json
  var books = {};                 // id -> book
  var booksByPath = {};           // path -> book
  var floors = {};                // key -> floor
  var floorOrder = [];            // keys bottom to top: basement, 1936 ... last
  var liftStops = [];             // keys the up/down buttons visit (no landings), plus "lobby"
  var eras = {};                  // n -> era
  var mdCache = new Map();
  var readSet = loadRead();
  var current = { view: "", floor: "lobby", book: null };
  var scrollHandler = null;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // ------------------------------------------------------------------ utils

  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") el.className = v;
        else if (k === "text") el.textContent = v;
        else if (k === "html") el.innerHTML = v;
        else if (k.slice(0, 2) === "on" && typeof v === "function") el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, "");
        else el.setAttribute(k, String(v));
      });
    }
    (Array.isArray(children) ? children : children === undefined ? [] : [children]).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      el.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    });
    return el;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function slugify(text) {
    // GitHub-style heading ids, so links written for GitHub keep working.
    return String(text).trim().toLowerCase()
      .replace(/<[^>]+>/g, "")
      .replace(/[^\p{L}\p{N}\s_-]/gu, "")
      .replace(/\s/g, "-");
  }

  function normalizePath(path) {
    var out = [];
    path.split("/").forEach(function (seg) {
      if (seg === "" || seg === ".") return;
      if (seg === "..") { if (out.length) out.pop(); else out.push(".."); }
      else out.push(seg);
    });
    return out.join("/");
  }

  function resolvePath(fromPath, href) {
    var dir = fromPath.indexOf("/") >= 0 ? fromPath.slice(0, fromPath.lastIndexOf("/") + 1) : "";
    return normalizePath(dir + href);
  }

  function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }

  function loadRead() {
    try { return new Set(JSON.parse(localStorage.getItem(STORE.read) || "[]")); }
    catch (e) { return new Set(); }
  }
  function saveRead() {
    try { localStorage.setItem(STORE.read, JSON.stringify(Array.from(readSet).sort())); } catch (e) {}
  }
  function store(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
  function recall(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  function announce(msg) {
    var a = $("#announcer");
    a.textContent = "";
    setTimeout(function () { a.textContent = msg; }, 30);
  }

  function plural(n, one, many) { return n + " " + (n === 1 ? one : (many || one + "s")); }

  function partName(p) { return (lib.parts[p] || {}).name || p; }

  function floorName(key) {
    if (key === "lobby") return "Lobby";
    if (key === "basement") return "Basement";
    if (key === "reference") return "Reference wing";
    return "Floor " + key;
  }

  function floorShort(key) {
    if (key === "lobby") return "G";
    if (key === "basement") return "B";
    if (key === "reference") return "R";
    return key;
  }

  function floorHref(key) { return key === "lobby" ? "#/" : key === "reference" ? "#/wing/reference" : "#/floor/" + key; }

  function eraOf(floor) { return floor && floor.era ? eras[floor.era] : null; }

  function floorProgress(floor) {
    var ids = floor.books || [];
    var done = ids.filter(function (i) { return readSet.has(i); }).length;
    return { done: done, total: ids.length };
  }

  // ------------------------------------------------------------ repository

  var repo = (function () {
    var meta = function (n) { var m = document.querySelector('meta[name="' + n + '"]'); return m ? m.content.trim() : ""; };
    var name = meta("library-repo");
    var branch = meta("library-branch") || "main";
    var root = meta("library-root").replace(/^\/+|\/+$/g, "");
    if (!name) {
      var m = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
      if (m) {
        var segs = location.pathname.split("/").filter(Boolean);
        if (segs.length && /\.html?$/.test(segs[segs.length - 1])) segs.pop();
        name = m[1] + "/" + (segs.length ? segs[0] : m[1] + ".github.io");
      }
    }
    return { name: name, branch: branch, root: root };
  })();

  function githubUrl(path, kind) {
    if (!repo.name) return null;
    var full = (repo.root ? repo.root + "/" : "") + path;
    return "https://github.com/" + repo.name + "/" + (kind || "blob") + "/" + repo.branch + "/" + full.split("/").map(encodeURIComponent).join("/");
  }

  // Link for a file or folder under code/: GitHub when known, else the local path.
  function codeLink(path) {
    var isReadme = /(^|\/)README\.md$/i.test(path);
    var isDir = isReadme || !/\.[A-Za-z0-9]+$/.test(path.split("/").pop());
    var target = isReadme ? path.replace(/\/?README\.md$/i, "") : path;
    var gh = githubUrl(target, isDir ? "tree" : "blob");
    if (gh) return { href: gh, external: true };
    // No GitHub address known (a local server): read the folder's README in the reader.
    var readme = isReadme ? path : target + "/README.md";
    if (isDir && (!lib || !lib.code_readmes || lib.code_readmes.indexOf(readme) >= 0)) return { href: "#/doc/" + encodeURI(readme), external: false };
    if (isDir) return { href: encodeURI(target) + "/", external: true };
    return { href: encodeURI(path), external: true };
  }

  // ---------------------------------------------------------------- render

  function setView(name, node, opts) {
    opts = opts || {};
    var main = $("#main");
    if (scrollHandler) { window.removeEventListener("scroll", scrollHandler); scrollHandler = null; }
    document.body.classList.toggle("is-reading", name === "read" || name === "doc");
    current.view = name;
    main.innerHTML = "";
    main.appendChild(node);
    if (!opts.keepScroll) window.scrollTo(0, 0);
    if (opts.focus !== false) main.focus({ preventScroll: true });
    closeLift();
  }

  function bookCard(book, opts) {
    opts = opts || {};
    var isRead = readSet.has(book.id);
    var cls = "book part-" + book.part + (isRead ? " is-read" : "");
    var meta = [book.reading_short || (book.minutes + " min"), partName(book.part)].filter(Boolean).join(" · ");
    var badges = [];
    if (opts.step) badges.push(h("span", { class: "book-step", text: "Step " + opts.step }));
    if (opts.newHere) badges.push(h("span", { class: "book-tag", text: "First shelved here" }));
    var href = "#/read/" + book.id + (opts.via ? "?via=" + encodeURIComponent(opts.via) : "");
    return h("li", { class: "shelf-item" }, h("a", {
      class: cls, href: href,
      "aria-label": book.id + ": " + book.title + ". " + meta + (isRead ? ". Read." : "")
    }, [
      h("span", { class: "book-spine", "aria-hidden": "true" }, h("span", { text: book.id })),
      h("span", { class: "book-body" }, [
        h("span", { class: "book-top" }, [h("span", { class: "book-label", text: book.id })].concat(badges)),
        h("span", { class: "book-title", text: book.title }),
        h("span", { class: "book-meta", text: meta }),
        isRead ? h("span", { class: "book-read", "aria-hidden": "true", text: "✓ Read" }) : null
      ])
    ]));
  }

  function shelf(ids, opts) {
    opts = opts || {};
    var list = h("ul", { class: "shelf", role: "list" });
    ids.forEach(function (id, i) {
      var b = books[id];
      if (!b) return;
      list.appendChild(bookCard(b, {
        via: opts.via,
        step: opts.numbered ? i + 1 : 0,
        newHere: opts.newIds ? opts.newIds.indexOf(id) >= 0 : false
      }));
    });
    return list;
  }

  function chip(id, via) {
    var b = books[id];
    if (!b) return null;
    return h("a", { class: "chip part-" + b.part + (readSet.has(id) ? " is-read" : ""), href: "#/read/" + id + (via ? "?via=" + encodeURIComponent(via) : ""), title: b.title }, [
      h("span", { class: "chip-id", text: id }), h("span", { class: "chip-title", text: b.title })
    ]);
  }

  function progressBar(done, total, label) {
    var pct = total ? Math.round(done / total * 100) : 0;
    return h("div", { class: "progress" }, [
      h("div", { class: "progress-track", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(total), "aria-valuenow": String(done), "aria-label": label || "Books read" },
        h("div", { class: "progress-fill", style: "width:" + pct + "%" })),
      h("span", { class: "progress-text", text: total ? done + " of " + plural(total, "book") + " read" : "No books yet" })
    ]);
  }

  // ------------------------------------------------------------------ lift

  function buildLift() {
    var shaft = $("#lift-shaft");
    shaft.innerHTML = "";
    var lastEra = null;
    // Top floor first, like a real lift panel.
    for (var i = floorOrder.length - 1; i >= 0; i--) {
      var key = floorOrder[i];
      var f = floors[key];
      if (key === "basement") {
        shaft.appendChild(liftItem("lobby"));
        lastEra = null;
      }
      if (f.era && f.era !== lastEra) {
        var era = eras[f.era];
        shaft.appendChild(h("li", { class: "lift-era era-" + f.era, "aria-hidden": "true" },
          h("span", { text: era ? era.start + " to " + (era.end >= lib.last_year ? "today" : era.end) + " · " + era.name : "" })));
        lastEra = f.era;
      }
      shaft.appendChild(liftItem(key));
    }
    if (lib.reference_wing.length) {
      shaft.appendChild(h("li", { class: "lift-era", "aria-hidden": "true" }, h("span", { text: "Side wing" })));
      shaft.appendChild(liftItem("reference"));
    }
  }

  function liftItem(key) {
    var f = floors[key];
    var landing = f && f.landing;
    var label, detail = "";
    if (key === "lobby") { label = "G"; detail = "Lobby"; }
    else if (key === "basement") { label = "B"; detail = "Basement: before " + lib.first_year; }
    else if (key === "reference") { label = "R"; detail = "Reference wing"; }
    else { label = key; }
    var count = key === "reference" ? lib.reference_wing.length : f ? (f.books || []).length : 0;
    var prog = f ? floorProgress(f) : { done: 0, total: 0 };
    var aria = floorName(key) + (landing ? ", landing: nothing written yet" :
      (f ? ", " + plural(f.events.length, "event") + ", " + plural(count, "book") + (prog.total ? ", " + prog.done + " read" : "") : ""));
    var btn = h("a", {
      class: "lift-stop" + (landing ? " is-landing" : "") + (prog.total && prog.done === prog.total ? " is-done" : ""),
      href: floorHref(key), "data-floor": key, "aria-label": aria, title: landing ? key + " (landing)" : (detail || floorName(key))
    }, landing ? [] : [
      h("span", { class: "lift-num", text: label }),
      detail ? h("span", { class: "lift-detail", text: detail }) : h("span", { class: "lift-dots", "aria-hidden": "true" }, dots(prog, count)),
    ]);
    return h("li", { class: "lift-row" + (landing ? " landing-row" : "") }, btn);
  }

  function dots(prog, count) {
    var n = Math.min(count, 6);
    var out = [];
    for (var i = 0; i < n; i++) out.push(h("i", { class: i < prog.done ? "on" : "" }));
    return out;
  }

  function updateLift(key) {
    var prev = current.floor;
    current.floor = key;
    $$(".lift-stop").forEach(function (a) {
      var on = a.getAttribute("data-floor") === key;
      a.classList.toggle("is-current", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    $("#lift-display-text").textContent = floorShort(key);
    $("#mini-label").textContent = floorName(key);
    var arrow = $("#lift-arrow");
    var dir = stopIndex(key) - stopIndex(prev);
    arrow.textContent = dir < 0 ? "▼" : "▲";
    arrow.classList.toggle("moving", dir !== 0);
    var cur = $('.lift-stop[data-floor="' + key + '"]');
    if (cur && cur.scrollIntoView) {
      var shaft = $("#lift-shaft");
      var top = cur.offsetTop - shaft.clientHeight / 2;
      if (shaft.scrollTo) shaft.scrollTo({ top: top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }

  function prefersReducedMotion() {
    return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function stopIndex(key) {
    if (key === "reference") return -2;
    var i = liftStops.indexOf(key);
    if (i >= 0) return i;
    // A landing: place it between its neighbours.
    var idx = floorOrder.indexOf(key);
    for (var j = idx; j >= 0; j--) { var k = liftStops.indexOf(floorOrder[j]); if (k >= 0) return k + 0.5; }
    return 0;
  }

  function move(delta) {
    var from = current.view === "read" && current.book ? current.book.floor : current.floor;
    if (from === "reference") from = "lobby";
    var idx = stopIndex(from);
    var next = delta > 0 ? Math.floor(idx) + 1 : Math.ceil(idx) - 1;
    if (next < 0 || next >= liftStops.length) { announce(delta > 0 ? "This is the top floor." : "This is the lowest floor."); return; }
    location.hash = floorHref(liftStops[next]);
  }

  function openLift() {
    document.body.classList.add("lift-open");
    $("#scrim").hidden = false;
    $("#mini-open").setAttribute("aria-expanded", "true");
    var cur = $(".lift-stop.is-current") || $(".lift-stop");
    if (cur) cur.focus();
  }
  function closeLift() {
    if (!document.body.classList.contains("lift-open")) return;
    document.body.classList.remove("lift-open");
    $("#scrim").hidden = true;
    $("#mini-open").setAttribute("aria-expanded", "false");
  }

  // ----------------------------------------------------------------- views

  function viewLobby() {
    var total = lib.books.length;
    var done = lib.books.filter(function (b) { return readSet.has(b.id); }).length;
    var last = recall(STORE.last);
    var nextStart = lib.start_here.filter(function (id) { return !readSet.has(id); })[0];
    var s = lib.stats;
    var yearsCovered = lib.floors.filter(function (f) { return f.year && !f.landing; }).length;

    var hero = h("section", { class: "hero", "aria-labelledby": "hero-title" }, [
      h("p", { class: "eyebrow", text: "Lobby · Ground floor" }),
      h("h1", { id: "hero-title", text: "Welcome to the library of computing" }),
      h("p", { class: "lead", text: "Every year of computing history is a floor. Every idea is a book on its shelves. Take the lift to any year, pull a book off the shelf, and read it in plain language, from the first on/off switch to today's AI." }),
      h("div", { class: "hero-actions" }, [
        h("a", { class: "btn btn-accent btn-big", href: "#/start" }, nextStart && done ? "Continue the beginner path" : "Start here: I'm a complete beginner"),
        h("a", { class: "btn btn-big", href: "#/floor/basement" }, "Begin at the basement"),
        h("a", { class: "btn btn-big", href: "#/floor/" + lib.last_year }, "Go to today (" + lib.last_year + ")")
      ]),
      last && books[last] ? h("p", { class: "resume" }, ["Last time you were reading ", chip(last)]) : null
    ]);

    var how = h("section", { class: "how", "aria-labelledby": "how-title" }, [
      h("h2", { id: "how-title", text: "How to use this library" }),
      h("ol", { class: "how-steps" }, [
        h("li", null, [h("strong", { text: "Ride the lift." }), " Each button is a year. Thin lines are landings: years with nothing written yet."]),
        h("li", null, [h("strong", { text: "Read the plaques." }), " Each floor lists what happened that year, in one line each."]),
        h("li", null, [h("strong", { text: "Pick a book." }), " Books explain an idea from zero, with code you can run. Mark them read as you go."]),
      ])
    ]);

    var stats = h("section", { class: "stats", "aria-label": "Library in numbers" }, h("ul", { class: "stat-list" }, [
      stat(s.books, "books"), stat(yearsCovered, "years with events"), stat(s.events, "timeline events"), stat(s.glossary_terms, "glossary words")
    ]));

    var progress = h("section", { class: "panel", "aria-labelledby": "prog-title" }, [
      h("div", { class: "panel-head" }, [h("h2", { id: "prog-title", text: "Your reading map" }), h("a", { href: "#/map", class: "link-more", text: "Open full map" })]),
      progressBar(done, total, "Books read in the whole library"),
      floorMap(true)
    ]);

    var wings = h("section", { class: "panel", "aria-labelledby": "wings-title" }, [
      h("h2", { id: "wings-title", text: "Browse by wing" }),
      h("ul", { class: "wing-list", role: "list" }, Object.keys(lib.parts).map(function (p) {
        var ids = lib.books.filter(function (b) { return b.part === p; });
        var d = ids.filter(function (b) { return readSet.has(b.id); }).length;
        return h("li", null, h("a", { class: "wing part-" + p, href: "#/part/" + p }, [
          h("span", { class: "wing-letter", "aria-hidden": "true", text: p }),
          h("span", { class: "wing-name", text: lib.parts[p].name }),
          h("span", { class: "wing-blurb", text: lib.parts[p].blurb }),
          h("span", { class: "wing-count", text: plural(ids.length, "book") + (d ? " · " + d + " read" : "") })
        ]));
      }).concat(lib.reference_wing.length ? [h("li", null, h("a", { class: "wing part-R", href: "#/wing/reference" }, [
        h("span", { class: "wing-letter", "aria-hidden": "true", text: "R" }),
        h("span", { class: "wing-name", text: "Reference wing" }),
        h("span", { class: "wing-blurb", text: "Books about choices and practice rather than one moment in time." }),
        h("span", { class: "wing-count", text: plural(lib.reference_wing.length, "book") })
      ]))] : []))
    ]);

    var routes = lib.routes.length ? h("section", { class: "panel", "aria-labelledby": "routes-title" }, [
      h("h2", { id: "routes-title", text: "Reading routes by career" }),
      h("p", { class: "muted", text: "Already know what you want to become? Follow a route." }),
      h("div", { class: "routes" }, lib.routes.map(function (r, i) {
        var d = r.books.filter(function (id) { return readSet.has(id); }).length;
        return h("details", { class: "route" }, [
          h("summary", null, [h("span", { class: "route-name", text: r.name }), h("span", { class: "route-count", text: d + "/" + r.books.length })]),
          h("div", { class: "chips" }, r.books.map(function (id) { return chip(id, "route:" + i); }))
        ]);
      }))
    ]) : null;

    var desk = h("section", { class: "panel", "aria-labelledby": "desk-title" }, [
      h("h2", { id: "desk-title", text: "Information desk" }),
      h("ul", { class: "desk-list" }, lib.docs.map(function (d) {
        return h("li", null, [h("a", { href: "#/doc/" + encodeURI(d.path), text: d.path.replace(/\.md$/, "") }), h("span", { class: "muted", text: " · " + d.title })]);
      }).concat(lib.updates.slice(0, 5).map(function (u) {
        return h("li", null, [h("a", { href: "#/doc/" + encodeURI(u.path), text: "Daily note " + u.date }), h("span", { class: "muted", text: " · " + u.title })]);
      })))
    ]);

    setView("lobby", h("div", { class: "lobby" }, [hero, stats, how, progress, wings, routes, desk]));
    updateLift("lobby");
    document.title = "Lobby · Binary to LLMs library";
  }

  function stat(n, label) {
    return h("li", { class: "stat" }, [h("strong", { text: String(n) }), h("span", { text: label })]);
  }

  function floorMap(compact) {
    var grid = h("ol", { class: "floor-map" + (compact ? " compact" : ""), "aria-label": "Reading progress for every floor" });
    floorOrder.forEach(function (key) {
      var f = floors[key];
      var p = floorProgress(f);
      var level = f.landing ? "landing" : !p.total ? "empty" : p.done === p.total ? "full" : p.done ? "some" : "none";
      var label = floorName(key) + (f.landing ? ": landing" : ": " + (p.total ? p.done + " of " + p.total + " read" : plural(f.events.length, "event")));
      grid.appendChild(h("li", null, h("a", { class: "map-cell level-" + level + (f.era ? " era-" + f.era : ""), href: floorHref(key), title: label, "aria-label": label },
        compact ? null : h("span", { text: floorShort(key) }))));
    });
    return grid;
  }

  function viewMap() {
    var legend = h("ul", { class: "map-legend", role: "list" }, [
      ["none", "Not started"], ["some", "Some books read"], ["full", "Every book read"], ["empty", "Events only"], ["landing", "Landing (nothing yet)"]
    ].map(function (x) { return h("li", null, [h("span", { class: "map-cell level-" + x[0], "aria-hidden": "true" }), x[1]]); }));
    var total = lib.books.length;
    var done = lib.books.filter(function (b) { return readSet.has(b.id); }).length;
    setView("map", h("div", { class: "page" }, [
      crumbs([["Lobby", "#/"], ["Reading map"]]),
      h("h1", { text: "Your reading map" }),
      h("p", { class: "lead", text: "Every square is a floor, oldest first. Colour shows how many of that floor's books you've marked read. Click a square to visit it." }),
      progressBar(done, total, "Books read in the whole library"),
      legend,
      floorMap(false),
      readSet.size ? h("p", null, h("button", { class: "btn btn-quiet", type: "button", onclick: function () {
        if (confirm("Clear every \"read\" mark in this browser?")) { readSet.clear(); saveRead(); buildLift(); viewMap(); }
      } }, "Clear my read marks")) : null
    ]));
    updateLift(current.floor);
    document.title = "Reading map · Binary to LLMs library";
  }

  function viewFloor(key) {
    var f = floors[key];
    if (!f) return viewNotFound("There is no floor called " + key + ".");
    var era = eraOf(f);
    var prog = floorProgress(f);
    var idx = floorOrder.indexOf(key);
    var below = idx > 0 ? floorOrder[idx - 1] : null;
    var above = idx < floorOrder.length - 1 ? floorOrder[idx + 1] : null;
    var levelNo = key === "basement" ? "Basement" : "Level " + (f.year - lib.first_year + 1);

    var head = h("header", { class: "floor-head" + (f.era ? " era-" + f.era : " era-0") }, [
      h("div", { class: "floor-badge", "aria-hidden": "true" }, [h("span", { class: "floor-badge-small", text: levelNo }), h("span", { class: "floor-badge-big", text: floorShort(key) })]),
      h("div", { class: "floor-titles" }, [
        h("p", { class: "eyebrow", text: era ? "Era " + era.n + " · " + era.name : key === "basement" ? "Below ground: where the ideas started" : "" }),
        h("h1", { id: "floor-title" }, key === "basement" ? "Basement: ideas before " + lib.first_year : "Floor " + key),
        f.landing ? h("p", { class: "lead", text: "A landing. Nothing from " + key + " has been written into the library yet. The lift keeps going." }) :
          h("p", { class: "lead", text: plural(f.events.length, "event") + " and " + plural(f.books.length, "book") + " on this floor." }),
        f.books.length ? progressBar(prog.done, prog.total, "Books read on this floor") : null
      ]),
      h("nav", { class: "floor-nav", "aria-label": "Neighbouring floors" }, [
        below ? h("a", { class: "btn", href: floorHref(below), "aria-label": "Down to " + floorName(below) }, "▼ " + floorShort(below)) : null,
        above ? h("a", { class: "btn", href: floorHref(above), "aria-label": "Up to " + floorName(above) }, floorShort(above) + " ▲") : null
      ])
    ]);

    var plaques = f.events.length ? h("section", { class: "plaques-wrap", "aria-labelledby": "plaques-title" }, [
      h("h2", { id: "plaques-title", text: key === "basement" ? "What was discovered" : "What happened in " + key }),
      h("ul", { class: "plaques", role: "list" }, f.events.map(function (e) {
        return h("li", { class: "plaque" + (e.highlight ? " is-highlight" : "") }, [
          h("span", { class: "plaque-date", text: e.label }),
          h("p", { class: "plaque-text", text: e.text }),
          (e.books.length || e.planned.length) ? h("div", { class: "chips" }, e.books.map(function (id) { return chip(id, "floor:" + key); }).concat(
            e.planned.map(function (p) { return h("span", { class: "chip chip-planned", title: "On the list of books still to write" }, [h("span", { class: "chip-id", text: "Soon" }), h("span", { class: "chip-title", text: p })]); }))) : null
        ]);
      }))
    ]) : null;

    var shelves = f.books.length ? h("section", { class: "shelves", "aria-labelledby": "shelf-title" }, [
      h("h2", { id: "shelf-title", text: "On the shelves" }),
      h("p", { class: "muted", text: "Books that tell this floor's story. \"First shelved here\" marks a book whose story starts on this floor." }),
      shelfByPart(f.books, { via: "floor:" + key, newIds: f.new_books })
    ]) : null;

    var landing = f.landing ? h("section", { class: "landing" }, [
      h("div", { class: "landing-art", "aria-hidden": "true" }, "⋯"),
      h("p", null, ["Try the nearest floors: ",
        nearest(idx, -1) ? h("a", { href: floorHref(nearest(idx, -1)), text: floorName(nearest(idx, -1)) }) : null,
        nearest(idx, -1) && nearest(idx, 1) ? " or " : "",
        nearest(idx, 1) ? h("a", { href: floorHref(nearest(idx, 1)), text: floorName(nearest(idx, 1)) }) : null, "."])
    ]) : null;

    setView("floor", h("article", { class: "floor", "aria-labelledby": "floor-title" }, [head, plaques, shelves, landing]));
    updateLift(key);
    document.title = floorName(key) + " · Binary to LLMs library";
    announce(floorName(key) + ". " + (f.landing ? "Landing." : plural(f.events.length, "event") + ", " + plural(f.books.length, "book") + "."));
  }

  function nearest(idx, dir) {
    for (var i = idx + dir; i >= 0 && i < floorOrder.length; i += dir) if (!floors[floorOrder[i]].landing) return floorOrder[i];
    return null;
  }

  function shelfByPart(ids, opts) {
    var wrap = h("div", { class: "shelf-groups" });
    Object.keys(lib.parts).forEach(function (p) {
      var group = ids.filter(function (id) { return books[id] && books[id].part === p; });
      if (!group.length) return;
      wrap.appendChild(h("div", { class: "shelf-group" }, [
        h("h3", { class: "shelf-label part-" + p }, [h("span", { class: "shelf-letter", "aria-hidden": "true", text: p }), lib.parts[p].name]),
        shelf(group, opts)
      ]));
    });
    return wrap;
  }

  function viewStart() {
    var ids = lib.start_here;
    var done = ids.filter(function (id) { return readSet.has(id); }).length;
    var next = ids.filter(function (id) { return !readSet.has(id); })[0];
    setView("start", h("div", { class: "page" }, [
      crumbs([["Lobby", "#/"], ["Start here"]]),
      h("p", { class: "eyebrow", text: "For complete beginners" }),
      h("h1", { text: "Start here" }),
      h("p", { class: "lead", text: "Never written code? Read these books in this order. Each one explains everything it uses, and the first one gets your computer ready. Go at your own pace: one book a day is plenty." }),
      progressBar(done, ids.length, "Beginner path progress"),
      next ? h("p", { class: "next-up" }, ["Next up: ", chip(next, "start")]) : h("p", { class: "next-up", text: "You've finished the beginner path. Pick a route in the lobby or a track for the field you want." }),
      shelf(ids, { via: "start", numbered: true }),
      h("p", { class: "muted" }, ["After this path, choose a ", h("a", { href: "#/part/T", text: "build-along track" }), " or a ", h("a", { href: "#/", text: "career route" }), "."])
    ]));
    updateLift(current.floor);
    document.title = "Start here · Binary to LLMs library";
  }

  function viewPart(p) {
    if (!lib.parts[p]) return viewNotFound("There is no wing called " + p + ".");
    var list = lib.books.filter(function (b) { return b.part === p; });
    var sections = [];
    list.forEach(function (b) { if (sections.indexOf(b.section) < 0) sections.push(b.section); });
    var done = list.filter(function (b) { return readSet.has(b.id); }).length;
    setView("part", h("div", { class: "page" }, [
      crumbs([["Lobby", "#/"], [lib.parts[p].name]]),
      h("p", { class: "eyebrow", text: "Wing " + p }),
      h("h1", { text: lib.parts[p].name }),
      h("p", { class: "lead", text: lib.parts[p].blurb }),
      progressBar(done, list.length, "Books read in this wing"),
      h("div", { class: "shelf-groups" }, sections.map(function (s) {
        var ids = list.filter(function (b) { return b.section === s; }).map(function (b) { return b.id; });
        return h("div", { class: "shelf-group" }, [sections.length > 1 ? h("h2", { class: "shelf-label part-" + p, text: s }) : null, shelf(ids, { via: "part:" + p })]);
      }))
    ]));
    updateLift(current.floor);
    document.title = lib.parts[p].name + " · Binary to LLMs library";
  }

  function viewReference() {
    var ids = lib.reference_wing;
    setView("reference", h("div", { class: "page" }, [
      crumbs([["Lobby", "#/"], ["Reference wing"]]),
      h("p", { class: "eyebrow", text: "Side wing" }),
      h("h1", { text: "Reference wing" }),
      h("p", { class: "lead", text: "These books are about choices and practice (which language to pick, how to build a whole kind of app) rather than one moment in history, so they aren't on a year's floor yet." }),
      shelfByPart(ids, { via: "floor:reference" })
    ]));
    updateLift("reference");
    document.title = "Reference wing · Binary to LLMs library";
  }

  function viewNotFound(msg) {
    setView("missing", h("div", { class: "page" }, [
      h("h1", { text: "This shelf is empty" }),
      h("p", { class: "lead", text: msg }),
      h("p", null, [h("a", { class: "btn btn-accent", href: "#/" }, "Back to the lobby")])
    ]));
  }

  function crumbs(items) {
    return h("nav", { class: "crumbs", "aria-label": "Breadcrumb" }, h("ol", null, items.map(function (it, i) {
      return h("li", null, it[1] && i < items.length - 1 ? h("a", { href: it[1], text: it[0] }) : h("span", { "aria-current": i === items.length - 1 ? "page" : null, text: it[0] }));
    })));
  }

  // ------------------------------------------------------------- reading

  function fetchText(path) {
    if (mdCache.has(path)) return Promise.resolve(mdCache.get(path));
    return fetch(encodeURI(path)).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status + " for " + path);
      return r.text();
    }).then(function (t) { mdCache.set(path, t); return t; });
  }

  var HL_ALIASES = { asm: "x86asm", nasm: "x86asm", s: "x86asm", cuda: "cpp", cu: "cpp", gdscript: "python", js: "javascript", ts: "typescript", make: "makefile", text: "plaintext", txt: "plaintext", toml: "ini", sh: "bash", console: "bash", shell: "bash", py: "python" };

  function renderMarkdown(md) {
    if (window.marked && typeof window.marked.parse === "function") {
      return window.marked.parse(md, { gfm: true });
    }
    return '<p class="notice">The Markdown renderer could not load (no internet, or the CDN is blocked), so this book is shown as plain text.</p><pre class="plain-md">' + escapeHtml(md) + "</pre>";
  }

  function enhanceArticle(article, docPath) {
    // Heading ids and the table of contents.
    var used = {};
    var toc = [];
    $$("h1, h2, h3, h4", article).forEach(function (hd) {
      var base = slugify(hd.textContent) || "section";
      var id = base, n = 1;
      while (used[id]) id = base + "-" + n++;
      used[id] = true;
      hd.id = id;
      if (hd.tagName === "H2" || hd.tagName === "H3") toc.push({ id: id, text: hd.textContent, level: hd.tagName === "H2" ? 2 : 3 });
    });

    // Links: other books open in the reader, code goes to GitHub, the web opens in a new tab.
    $$("a[href]", article).forEach(function (a) {
      var href = a.getAttribute("href");
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) {
        if (/^https?:/i.test(href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; a.classList.add("ext"); }
        return;
      }
      if (href.charAt(0) === "#") {
        var anchor = safeDecode(href.slice(1));
        a.setAttribute("href", hereHref(anchor));
        a.setAttribute("data-anchor", anchor);
        return;
      }
      var parts = href.split("#");
      var target = resolvePath(docPath, safeDecode(parts[0].split("?")[0]));
      var frag = parts[1] ? safeDecode(parts[1]) : "";
      var book = booksByPath[target];
      if (book) { a.setAttribute("href", "#/read/" + book.id + (frag ? "/" + encodeURIComponent(frag) : "")); a.classList.add("book-link"); return; }
      if (target.indexOf("code/") === 0) {
        var cl = codeLink(target);
        a.setAttribute("href", cl.href);
        if (cl.external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
        a.classList.add("code-link");
        a.title = repo.name ? "Opens the code on GitHub" : "Opens the code folder";
        return;
      }
      if (/\.md$/i.test(target)) { a.setAttribute("href", "#/doc/" + encodeURI(target) + (frag ? "::" + encodeURIComponent(frag) : "")); return; }
      if (/\/$/.test(parts[0]) || !/\.[a-z0-9]+$/i.test(target)) {
        var gh = githubUrl(target, "tree");
        a.setAttribute("href", gh || encodeURI(target + "/"));
        a.target = "_blank"; a.rel = "noopener noreferrer";
        return;
      }
      a.setAttribute("href", encodeURI(target));
    });

    // Images are relative to the Markdown file, not to index.html.
    $$("img[src]", article).forEach(function (img) {
      var src = img.getAttribute("src");
      if (!/^([a-z]+:|\/|data:)/i.test(src)) img.setAttribute("src", encodeURI(resolvePath(docPath, src)));
      img.loading = "lazy";
      if (!img.hasAttribute("alt")) img.alt = "";
    });

    // Tables scroll sideways on small screens.
    $$("table", article).forEach(function (t) {
      var wrap = h("div", { class: "table-wrap", tabindex: "0", role: "region", "aria-label": "Table" });
      t.parentNode.insertBefore(wrap, t);
      wrap.appendChild(t);
    });

    // Code: highlight and add a copy button.
    $$("pre > code", article).forEach(function (code) {
      var m = (code.className || "").match(/language-([\w+-]+)/);
      var lang = m ? m[1].toLowerCase() : "";
      var real = HL_ALIASES[lang] || lang;
      if (window.hljs) {
        try {
          if (real && window.hljs.getLanguage(real)) {
            code.innerHTML = window.hljs.highlight(code.textContent, { language: real, ignoreIllegals: true }).value;
            code.classList.add("hljs");
          } else if (!lang) {
            code.classList.add("hljs");
          }
        } catch (e) { /* leave as plain text */ }
      }
      var pre = code.parentNode;
      pre.classList.add("code-block");
      if (lang) pre.setAttribute("data-lang", lang);
      pre.setAttribute("tabindex", "0");
      var btn = h("button", { class: "copy-btn", type: "button", "aria-label": "Copy code" }, "Copy");
      btn.addEventListener("click", function () {
        var text = code.textContent;
        var done = function () { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy"; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { btn.textContent = "Select and copy"; });
        else btn.textContent = "Select and copy";
      });
      pre.appendChild(btn);
    });

    // "Check yourself" answers in <details> stay collapsible; give them a hint.
    $$("details", article).forEach(function (d) { d.classList.add("answer"); });
    return toc;
  }

  // The address of a section of the page that is open now.
  function hereHref(anchor) {
    var enc = encodeURIComponent(anchor);
    if (current.view === "read" && current.book) return "#/read/" + current.book.id + "/" + enc + (current.via ? "?via=" + encodeURIComponent(current.via) : "");
    if (current.view === "doc" && current.docPath) return "#/doc/" + encodeURI(current.docPath) + "::" + enc;
    return "#/";
  }

  function viaInfo(via) {
    if (!via) return null;
    if (via === "start") return { list: lib.start_here, label: "Start here", href: "#/start" };
    var m = via.match(/^route:(\d+)$/);
    if (m && lib.routes[+m[1]]) return { list: lib.routes[+m[1]].books, label: lib.routes[+m[1]].name + " route", href: "#/" };
    m = via.match(/^part:([A-Z])$/);
    if (m && lib.parts[m[1]]) return { list: lib.books.filter(function (b) { return b.part === m[1]; }).map(function (b) { return b.id; }), label: lib.parts[m[1]].name, href: "#/part/" + m[1] };
    m = via.match(/^floor:(.+)$/);
    if (m && m[1] === "reference") return { list: lib.reference_wing, label: "Reference wing", href: "#/wing/reference", floor: "reference" };
    if (m && floors[m[1]]) return { list: floors[m[1]].books, label: floorName(m[1]), href: floorHref(m[1]), floor: m[1] };
    return null;
  }

  function viewRead(id, anchor, via) {
    var book = books[id];
    if (!book) return viewNotFound("There is no book called " + id + " yet. It may still be on the list of topics to write.");
    current.book = book;
    current.via = via || "";
    var ctx = viaInfo(via);
    var order = ctx && ctx.list.indexOf(id) >= 0 ? ctx.list : lib.books.filter(function (b) { return b.part === book.part; }).map(function (b) { return b.id; });
    var pos = order.indexOf(id);
    var prevId = pos > 0 ? order[pos - 1] : null;
    var nextId = pos >= 0 && pos < order.length - 1 ? order[pos + 1] : null;
    var viaQ = via ? "?via=" + encodeURIComponent(via) : "";
    var homeFloor = ctx && ctx.floor ? ctx.floor : book.floor;

    var bar = h("div", { class: "read-progress", "aria-hidden": "true" }, h("div", { class: "read-progress-fill" }));
    var article = h("article", { class: "prose", id: "book-article", "aria-labelledby": "book-h1", "aria-busy": "true" },
      h("p", { class: "muted", text: "Taking " + book.id + " off the shelf…" }));
    var tocList = h("ol", { class: "toc-list" });
    var markBtns = [];
    function markButton(extraClass) {
      var b = h("button", { type: "button", class: "btn mark-btn " + (extraClass || ""), "aria-pressed": readSet.has(id) ? "true" : "false" });
      markBtns.push(b);
      b.addEventListener("click", function () { toggleRead(id); syncMark(); });
      return b;
    }
    function syncMark() {
      var on = readSet.has(id);
      markBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", on ? "true" : "false");
        b.textContent = on ? "✓ Read" : "Mark as read";
        b.classList.toggle("is-on", on);
      });
    }

    var floorsHere = (book.timeline_years || []).map(function (y) { return y < lib.first_year ? "basement" : String(y); })
      .filter(function (k, i, a) { return a.indexOf(k) === i; });

    var aside = h("aside", { class: "reader-side", "aria-label": "About this book" }, [
      h("details", { class: "toc", open: true }, [h("summary", { text: "Contents" }), h("nav", { "aria-label": "Contents of " + book.id }, tocList)]),
      h("div", { class: "facts" }, [
        h("p", { class: "fact" }, [h("span", { class: "fact-k", text: "Wing" }), h("a", { href: "#/part/" + book.part, text: partName(book.part) })]),
        book.era ? h("p", { class: "fact" }, [h("span", { class: "fact-k", text: "Era" }), book.era]) : null,
        h("p", { class: "fact" }, [h("span", { class: "fact-k", text: "Time" }), book.reading_time || book.minutes + " minutes"]),
        floorsHere.length ? h("div", { class: "fact" }, [h("span", { class: "fact-k", text: "On floors" }), h("span", { class: "floor-chips" }, floorsHere.map(function (k) {
          return h("a", { class: "floor-chip", href: floorHref(k), text: floorShort(k) === "B" ? "Basement" : k });
        }))]) : h("p", { class: "fact" }, [h("span", { class: "fact-k", text: "Shelf" }), h("a", { href: floorHref(book.floor), text: floorName(book.floor) })]),
        book.prereqs.length ? h("div", { class: "fact" }, [h("span", { class: "fact-k", text: "Read first" }), h("span", { class: "chips" }, book.prereqs.map(function (p) { return chip(p); }))]) : null,
        book.code_dirs.length ? h("div", { class: "fact" }, [h("span", { class: "fact-k", text: "Code" }), h("span", { class: "code-links" }, book.code_dirs.slice(0, 3).map(function (d) {
          var cl = codeLink(d + "/README.md");
          return h("a", { href: cl.href, target: cl.external ? "_blank" : null, rel: cl.external ? "noopener noreferrer" : null, class: "code-link", text: d + "/" });
        }))]) : null,
        githubUrl(book.path, "blob") ? h("p", { class: "fact" }, [h("a", { href: githubUrl(book.path, "blob"), target: "_blank", rel: "noopener noreferrer", text: "View this book on GitHub" })]) : null
      ]),
      markButton("mark-side")
    ]);

    var foot = h("footer", { class: "reader-foot" }, [
      h("div", { class: "finish" }, [h("p", { text: "Finished this book?" }), markButton("btn-accent mark-foot")]),
      h("nav", { class: "pager", "aria-label": "Next and previous book" }, [
        prevId ? h("a", { class: "pager-link prev", href: "#/read/" + prevId + viaQ, rel: "prev" }, [h("span", { class: "pager-k", text: "← Previous" }), h("span", { class: "pager-t", text: prevId + ": " + books[prevId].title })]) : h("span"),
        nextId ? h("a", { class: "pager-link next", href: "#/read/" + nextId + viaQ, rel: "next" }, [h("span", { class: "pager-k", text: "Next →" }), h("span", { class: "pager-t", text: nextId + ": " + books[nextId].title })]) : h("span")
      ]),
      ctx ? h("p", { class: "muted", text: "Following: " + ctx.label + " (" + (pos + 1) + " of " + order.length + ")" }) : null
    ]);

    var top = h("div", { class: "reader-top" }, [
      crumbs([["Lobby", "#/"], ctx ? [ctx.label, ctx.href] : [floorName(homeFloor), floorHref(homeFloor)], [book.id + ": " + book.title]]),
    ]);

    var room = h("div", { class: "reader part-" + book.part }, [bar, top, h("div", { class: "reader-grid" }, [aside, h("div", { class: "reader-main" }, [article, foot])])]);
    syncMark();
    setView("read", room, { focus: false });
    updateLift(homeFloor);
    document.title = book.id + ": " + book.title + " · Binary to LLMs library";
    store(STORE.last, id);

    fetchText(book.path).then(function (md) {
      if (current.book !== book) return;
      article.innerHTML = renderMarkdown(md);
      var h1 = $("h1", article);
      var toc = enhanceArticle(article, book.path);
      if (h1) h1.id = "book-h1";
      article.removeAttribute("aria-busy");
      fillToc(tocList, toc);
      startProgress(bar.firstChild);
      if (anchor) scrollToAnchor(anchor); else $("#main").focus({ preventScroll: true });
    }).catch(function (err) {
      article.removeAttribute("aria-busy");
      article.innerHTML = "";
      article.appendChild(h("div", { class: "notice" }, [h("p", { text: "This book couldn't be fetched (" + err.message + ")." }),
        h("p", null, ["If you opened index.html straight from your disk, start a small web server in this folder instead: ", h("code", { text: "python3 -m http.server" }), ", then open http://localhost:8000."])]));
    });
  }

  function viewDoc(path, anchor) {
    current.book = null;
    var bar = h("div", { class: "read-progress", "aria-hidden": "true" }, h("div", { class: "read-progress-fill" }));
    var article = h("article", { class: "prose", "aria-busy": "true" }, h("p", { class: "muted", text: "Fetching " + path + "…" }));
    var tocList = h("ol", { class: "toc-list" });
    var gh = githubUrl(path, "blob");
    var room = h("div", { class: "reader part-D" }, [bar,
      h("div", { class: "reader-top" }, crumbs([["Lobby", "#/"], ["Information desk", "#/"], [path]])),
      h("div", { class: "reader-grid" }, [
        h("aside", { class: "reader-side", "aria-label": "About this page" }, [
          h("details", { class: "toc", open: true }, [h("summary", { text: "Contents" }), h("nav", { "aria-label": "Contents" }, tocList)]),
          gh ? h("p", { class: "fact" }, h("a", { href: gh, target: "_blank", rel: "noopener noreferrer", text: "View on GitHub" })) : null
        ]),
        h("div", { class: "reader-main" }, article)
      ])]);
    setView("doc", room, { focus: false });
    document.title = path + " · Binary to LLMs library";
    fetchText(path).then(function (md) {
      article.innerHTML = renderMarkdown(md);
      fillToc(tocList, enhanceArticle(article, path));
      article.removeAttribute("aria-busy");
      startProgress(bar.firstChild);
      if (anchor) scrollToAnchor(anchor); else $("#main").focus({ preventScroll: true });
    }).catch(function (err) {
      article.removeAttribute("aria-busy");
      article.textContent = "This page couldn't be fetched (" + err.message + ").";
    });
  }

  function fillToc(list, toc) {
    list.innerHTML = "";
    var parent = list;
    toc.forEach(function (t) {
      var li = h("li", { class: "toc-" + t.level }, h("a", { href: hereHref(t.id), "data-anchor": t.id, text: t.text }));
      list.appendChild(li);
    });
    if (!toc.length) list.appendChild(h("li", { class: "muted", text: "No sections" }));
    return parent;
  }

  function scrollToAnchor(anchor) {
    var el = document.getElementById(anchor) || document.getElementById(slugify(anchor));
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }

  function startProgress(fill) {
    var tocLinks = $$(".toc-list a");
    var heads = tocLinks.map(function (a) { return document.getElementById(a.getAttribute("data-anchor")); });
    var ticking = false;
    scrollHandler = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        var pct = max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 100;
        fill.style.width = pct + "%";
        var active = -1;
        for (var i = 0; i < heads.length; i++) if (heads[i] && heads[i].getBoundingClientRect().top < 120) active = i;
        tocLinks.forEach(function (a, i) {
          a.classList.toggle("is-active", i === active);
          if (i === active) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
        });
      });
    };
    window.addEventListener("scroll", scrollHandler, { passive: true });
    scrollHandler();
  }

  function toggleRead(id) {
    if (readSet.has(id)) { readSet.delete(id); announce(id + " marked as not read."); }
    else { readSet.add(id); announce(id + " marked as read."); }
    saveRead();
    buildLift();
    updateLift(current.floor);
  }

  // ---------------------------------------------------------------- search

  var searchIndex = [];
  function buildSearchIndex() {
    searchIndex = [];
    lib.books.forEach(function (b) {
      searchIndex.push({ type: "Book", key: b.id, title: b.id + ": " + b.title, sub: (b.summary[0] || partName(b.part)),
        hay: (b.id + " " + b.title + " " + b.summary.join(" ") + " " + b.era + " " + partName(b.part)).toLowerCase(),
        titleHay: (b.id + " " + b.title).toLowerCase(), href: "#/read/" + b.id });
    });
    lib.glossary.forEach(function (g) {
      searchIndex.push({ type: "Word", key: g.term, title: g.term, sub: g.definition,
        hay: (g.term + " " + g.definition).toLowerCase(), titleHay: g.term.toLowerCase(),
        href: g.books.length ? "#/read/" + g.books[0] : "#/doc/glossary.md", extra: g.books });
    });
    lib.floors.forEach(function (f) {
      f.events.forEach(function (e) {
        searchIndex.push({ type: "Event", key: f.key, title: e.label + ": " + e.text, sub: floorName(f.key),
          hay: (e.label + " " + e.text).toLowerCase(), titleHay: e.text.toLowerCase(), href: floorHref(f.key) });
      });
    });
  }

  function search(q) {
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    var res = [];
    searchIndex.forEach(function (item) {
      for (var i = 0; i < terms.length; i++) if (item.hay.indexOf(terms[i]) < 0) return;
      var score = 0;
      var t0 = terms[0];
      if (item.titleHay === q.toLowerCase() || item.key.toLowerCase() === q.toLowerCase()) score += 100;
      if (item.titleHay.indexOf(t0) === 0) score += 40;
      terms.forEach(function (t) { if (item.titleHay.indexOf(t) >= 0) score += 15; });
      score += { Book: 6, Word: 4, Event: 2 }[item.type];
      res.push({ item: item, score: score });
    });
    res.sort(function (a, b) { return b.score - a.score || a.item.title.localeCompare(b.item.title); });
    var counts = { Book: 0, Word: 0, Event: 0 };
    return res.filter(function (r) { return ++counts[r.item.type] <= 6; }).slice(0, 14).map(function (r) { return r.item; });
  }

  function setupSearch() {
    var input = $("#search-input");
    var box = $("#search-results");
    var active = -1;
    var items = [];

    function close() { box.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); active = -1; }
    function highlight(i) {
      items.forEach(function (el, j) { el.classList.toggle("is-active", j === i); el.setAttribute("aria-selected", j === i ? "true" : "false"); });
      active = i;
      if (items[i]) { input.setAttribute("aria-activedescendant", items[i].id); items[i].scrollIntoView({ block: "nearest" }); }
    }
    function go(href) { close(); input.value = ""; input.blur(); location.hash = href; }

    input.addEventListener("input", function () {
      var q = input.value.trim();
      box.innerHTML = "";
      items = [];
      if (!q) { close(); return; }
      var res = search(q);
      if (!res.length) {
        box.appendChild(h("p", { class: "search-empty", text: "Nothing found for \u201c" + q + "\u201d. Try a simpler word, like \"binary\" or \"Java\"." }));
      }
      var lastType = "";
      res.forEach(function (r, i) {
        if (r.type !== lastType) { box.appendChild(h("p", { class: "search-group", role: "presentation", text: { Book: "Books", Word: "Glossary", Event: "Timeline" }[r.type] })); lastType = r.type; }
        var el = h("a", { class: "search-item type-" + r.type.toLowerCase(), id: "sr-" + i, role: "option", href: r.href, "aria-selected": "false" }, [
          h("span", { class: "search-title", text: r.title }),
          h("span", { class: "search-sub", text: r.sub + (r.extra && r.extra.length ? " (" + r.extra.join(", ") + ")" : "") })
        ]);
        el.addEventListener("mousedown", function (e) { e.preventDefault(); });
        el.addEventListener("click", function (e) { e.preventDefault(); go(r.href); });
        box.appendChild(el);
        items.push(el);
      });
      box.hidden = false;
      input.setAttribute("aria-expanded", "true");
      active = -1;
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); if (items.length) highlight((active + 1) % items.length); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (items.length) highlight((active - 1 + items.length) % items.length); }
      else if (e.key === "Enter") { var t = items[active >= 0 ? active : 0]; if (t) { e.preventDefault(); go(t.getAttribute("href")); } }
      else if (e.key === "Escape") { if (!box.hidden) { e.stopPropagation(); close(); } else input.blur(); }
    });
    input.addEventListener("blur", function () { setTimeout(close, 120); });
    input.addEventListener("focus", function () { if (input.value.trim()) input.dispatchEvent(new Event("input")); });
  }

  // ----------------------------------------------------------------- theme

  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var light = $("#hljs-light"), dark = $("#hljs-dark");
    if (light) light.disabled = t === "dark";
    if (dark) dark.disabled = t !== "dark";
    var btn = $("#theme-toggle");
    if (btn) btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
  function toggleTheme() {
    var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    store(STORE.theme, t);
    applyTheme(t);
  }

  // ---------------------------------------------------------------- router

  function route() {
    if (!lib) return;
    var raw = location.hash.replace(/^#\/?/, "");
    var q = "";
    var qi = raw.indexOf("?");
    if (qi >= 0) { q = raw.slice(qi + 1); raw = raw.slice(0, qi); }
    var params = {};
    q.split("&").forEach(function (kv) { if (!kv) return; var p = kv.split("="); params[safeDecode(p[0])] = safeDecode(p[1] || ""); });
    var segs = raw.split("/");
    var head = segs[0];

    if (head === "read" && segs[1]) {
      var anchor = segs[2] ? safeDecode(segs.slice(2).join("/")) : "";
      // Same book, new anchor: just scroll.
      if (current.view === "read" && current.book && current.book.id === segs[1] && (params.via || "") === current.via && anchor && $("#book-article:not([aria-busy])")) {
        scrollToAnchor(anchor);
        return;
      }
      return viewRead(segs[1], anchor, params.via || "");
    }
    current.book = null;
    if (head === "doc" && segs[1]) {
      var rest = safeDecode(segs.slice(1).join("/"));
      var parts = rest.split("::");
      var path = normalizePath(parts[0]);
      if (!/\.md$/i.test(path) || path.indexOf("..") === 0) return viewNotFound("Only Markdown pages in this library can be opened here.");
      if (current.view === "doc" && current.docPath === path && parts[1]) { scrollToAnchor(parts[1]); return; }
      current.docPath = path;
      if (booksByPath[path]) { location.replace("#/read/" + booksByPath[path].id + (parts[1] ? "/" + encodeURIComponent(parts[1]) : "")); return; }
      return viewDoc(path, parts[1] || "");
    }
    current.docPath = null;
    if (head === "floor" && segs[1]) return viewFloor(safeDecode(segs[1]));
    if (head === "start") return viewStart();
    if (head === "part" && segs[1]) return viewPart(segs[1].toUpperCase());
    if (head === "wing") return viewReference();
    if (head === "map") return viewMap();
    if (head === "" || head === "lobby") return viewLobby();
    return viewNotFound("That address doesn't match any room in the library.");
  }

  // Clicks on in-page anchors (table of contents, "#section" links) scroll without a full re-render.
  function onClick(e) {
    var a = e.target.closest && e.target.closest("a[data-anchor]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    var anchor = a.getAttribute("data-anchor");
    history.replaceState(null, "", hereHref(anchor));
    scrollToAnchor(anchor);
  }

  function onKey(e) {
    var tag = (e.target.tagName || "").toLowerCase();
    var typing = tag === "input" || tag === "textarea" || tag === "select" || e.target.isContentEditable;
    if (e.key === "Escape") {
      if (document.body.classList.contains("lift-open")) { closeLift(); $("#mini-open").focus(); return; }
      if (!typing && current.view === "read" && current.book) { location.hash = floorHref(current.floor); return; }
      return;
    }
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if ($("#help-dialog").open) return;

    // Inside the lift: arrow keys move between floor buttons.
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !e.shiftKey && e.target.classList && e.target.classList.contains("lift-stop")) {
      e.preventDefault();
      var stops = $$(".lift-stop");
      var i = stops.indexOf(e.target) + (e.key === "ArrowDown" ? 1 : -1);
      if (stops[i]) stops[i].focus();
      return;
    }
    var k = e.key;
    if (k === "/") { e.preventDefault(); $("#search-input").focus(); }
    else if (k === "]" || k === "k" || (e.shiftKey && k === "ArrowUp")) { e.preventDefault(); move(1); }
    else if (k === "[" || k === "j" || (e.shiftKey && k === "ArrowDown")) { e.preventDefault(); move(-1); }
    else if (k === "t") toggleTheme();
    else if (k === "?") openHelp();
    else if (k === "g") location.hash = "#/";
    else if (k === "s") location.hash = "#/start";
    else if (current.view === "read" && current.book) {
      if (k === "n") { var nx = $(".pager-link.next"); if (nx) location.hash = nx.getAttribute("href"); }
      else if (k === "p") { var pv = $(".pager-link.prev"); if (pv) location.hash = pv.getAttribute("href"); }
      else if (k === "m") { var mb = $(".mark-btn"); if (mb) mb.click(); }
    }
  }

  function openHelp() {
    var d = $("#help-dialog");
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }

  // ------------------------------------------------------------------ boot

  function index(data) {
    lib = data;
    books = {}; booksByPath = {}; floors = {}; eras = {};
    lib.books.forEach(function (b) { books[b.id] = b; booksByPath[b.path] = b; });
    lib.floors.forEach(function (f) { floors[f.key] = f; });
    lib.eras.forEach(function (e) { eras[e.n] = e; });
    floorOrder = lib.floors.map(function (f) { return f.key; });
    liftStops = [];
    floorOrder.forEach(function (k) {
      if (k === "basement") { liftStops.push(k); liftStops.push("lobby"); return; }
      if (!floors[k].landing) liftStops.push(k);
    });
    if (floorOrder.indexOf("basement") < 0) liftStops.unshift("lobby");
    // Drop read marks for books that no longer exist.
    readSet.forEach(function (id) { if (!books[id]) readSet.delete(id); });
  }

  function boot() {
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
    $("#theme-toggle").addEventListener("click", toggleTheme);
    $("#help-toggle").addEventListener("click", openHelp);
    $("#lift-up").addEventListener("click", function () { move(1); });
    $("#lift-down").addEventListener("click", function () { move(-1); });
    $("#mini-up").addEventListener("click", function () { move(1); });
    $("#mini-down").addEventListener("click", function () { move(-1); });
    $("#mini-open").addEventListener("click", function () { document.body.classList.contains("lift-open") ? closeLift() : openLift(); });
    $("#lift-close").addEventListener("click", function () { closeLift(); $("#mini-open").focus(); });
    $("#scrim").addEventListener("click", closeLift);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", route);
    window.addEventListener("storage", function (e) { if (e.key === STORE.read) { readSet = loadRead(); buildLift(); route(); } });
    setupSearch();

    fetch(DATA_URL, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (data) {
      index(data);
      buildSearchIndex();
      buildLift();
      route();
    }).catch(function (err) {
      var main = $("#main");
      main.innerHTML = "";
      main.appendChild(h("div", { class: "page" }, [
        h("h1", { text: "The library doors are stuck" }),
        h("p", { class: "lead", text: "The catalogue (library/library.json) couldn't be loaded: " + err.message + "." }),
        h("p", null, ["If you opened index.html straight from your disk, run ", h("code", { text: "python3 -m http.server" }), " in this folder and open http://localhost:8000. If the file is missing, run ", h("code", { text: "python3 library/build_library.py" }), "."]),
        h("p", null, ["You can still read the books as plain Markdown, starting with ", h("a", { href: "README.md", text: "README.md" }), "."])
      ]));
    });
  }

  // Exposed for tests and the browser console.
  window.B2L = { route: route, search: search, state: function () { return { lib: lib, current: current, read: Array.from(readSet) }; } };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
