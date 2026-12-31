/*
 * Binary to LLMs: the computing library, page behaviour.
 *
 * Every page is plain HTML that works without this file. This script adds:
 * read marks (saved only in this browser), search, keyboard lift navigation,
 * light/dark mode, the reading progress bar, the table of contents highlight
 * and copy buttons on code. No framework, no tracking, no network calls except
 * the search index from this same site.
 */
(function () {
  "use strict";

  var html = document.documentElement;
  var body = document.body;
  var ROOT = html.getAttribute("data-root") || "";
  var KEY = { read: "b2l:read", theme: "b2l:theme", last: "b2l:last" };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function recall(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function reduced() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }

  var live = document.createElement("div");
  live.className = "visually-hidden";
  live.setAttribute("aria-live", "polite");
  body.appendChild(live);
  function announce(msg) { live.textContent = ""; setTimeout(function () { live.textContent = msg; }, 40); }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  // ------------------------------------------------------------ read marks

  var readSet = (function () {
    try { return new Set(JSON.parse(recall(KEY.read) || "[]")); } catch (e) { return new Set(); }
  })();
  function saveRead() { store(KEY.read, JSON.stringify(Array.from(readSet).sort())); }
  function ids(el, attr) { return (el.getAttribute(attr) || "").split(/\s+/).filter(Boolean); }

  function applyRead() {
    $$("[data-book]").forEach(function (el) {
      if (el === body) return;
      var r = readSet.has(el.getAttribute("data-book"));
      el.classList.toggle("is-read", r);
    });
    $$("[data-mark]").forEach(function (b) {
      b.setAttribute("aria-pressed", readSet.has(b.getAttribute("data-mark")) ? "true" : "false");
    });
    $$(".progress[data-books]").forEach(function (p) {
      var list = ids(p, "data-books");
      var done = list.filter(function (i) { return readSet.has(i); }).length;
      var pct = list.length ? Math.round(done / list.length * 100) : 0;
      var track = $(".progress-track", p);
      $(".progress-fill", p).style.width = pct + "%";
      track.setAttribute("aria-valuenow", String(done));
      $(".progress-text", p).textContent = done + " of " + list.length + (list.length === 1 ? " book" : " books") + " read";
    });
    $$(".lift-stop[data-books], .floor-btn[data-books]").forEach(function (el) {
      var list = ids(el, "data-books");
      var done = list.filter(function (i) { return readSet.has(i); }).length;
      el.classList.toggle("is-done", list.length > 0 && done === list.length);
      el.classList.toggle("is-some", done > 0 && done < list.length);
    });
    $$("[data-count]").forEach(function (el) {
      var list = ids(el, "data-count");
      var done = list.filter(function (i) { return readSet.has(i); }).length;
      el.textContent = done + " / " + list.length + " read";
    });
    var start = ids(body, "data-start");
    var cont = $("[data-continue]");
    var card = $("[data-continue-card]");
    if (card && start.length) {
      var up = start.filter(function (i) { return !readSet.has(i); })[0];
      if (up && up !== start[0]) { $("strong", card).textContent = "Continue the beginner path"; $("span", card).textContent = "Your next book is " + up + "."; card.setAttribute("href", ROOT + "books/" + up + ".html"); }
    }
    if (cont && start.length) {
      var next = start.filter(function (i) { return !readSet.has(i); })[0];
      var any = start.some(function (i) { return readSet.has(i); });
      if (any && next) { cont.textContent = "Continue the beginner path (" + next + ")"; cont.setAttribute("href", ROOT + "books/" + next + ".html"); }
      if (any && !next) { cont.textContent = "You finished the beginner path: pick a wing"; cont.setAttribute("href", ROOT + "catalogue.html"); }
    }
  }

  function toggleRead(id) {
    if (!id) return;
    var on = !readSet.has(id);
    if (on) readSet.add(id); else readSet.delete(id);
    saveRead();
    applyRead();
    var named = $("[data-mark-name]");
    var name = named ? named.getAttribute("data-mark-name") : id;
    announce(on ? name + " marked as read." : name + " marked as not read.");
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-mark]");
    if (b) toggleRead(b.getAttribute("data-mark"));
  });

  // Remember the last book opened, for "pick up where you left off".
  var bookId = body.getAttribute("data-book");
  if (bookId) {
    var h1 = $(".book-head h1");
    store(KEY.last, JSON.stringify({ id: bookId, title: h1 ? h1.textContent.replace(/^\s*\S+\s+/, "").trim() : bookId }));
  }
  var resume = $("[data-resume]");
  if (resume) {
    try {
      var last = JSON.parse(recall(KEY.last) || "null");
      if (last && /^[MCGT]\d+$/.test(last.id)) {
        resume.innerHTML = "Pick up where you left off: <a href=\"" + ROOT + "books/" + last.id + ".html\">" + esc(last.id + ": " + last.title) + "</a>";
        resume.hidden = false;
      }
    } catch (e) {}
  }

  window.addEventListener("storage", function (e) {
    if (e.key === KEY.read) {
      try { readSet = new Set(JSON.parse(e.newValue || "[]")); } catch (x) {}
      applyRead();
    }
  });

  // ----------------------------------------------------------------- theme

  function setTheme(t) {
    html.setAttribute("data-theme", t);
    store(KEY.theme, t);
    var b = $("#theme-toggle");
    if (b) b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
  function toggleTheme() { setTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark"); }
  var tb = $("#theme-toggle");
  if (tb) {
    tb.addEventListener("click", toggleTheme);
    tb.setAttribute("aria-label", html.getAttribute("data-theme") === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }

  // ------------------------------------------------------------------ help

  var help = $("#help-dialog");
  function openHelp() { if (help && help.showModal && !help.open) help.showModal(); }
  var hb = $("#help-toggle");
  if (hb) hb.addEventListener("click", openHelp);

  // ---------------------------------------------------------------- search

  var input = $("#search-input");
  var box = $("#search-results");
  var index = null, loading = null, results = [], sel = -1;
  var KIND = { guide: "Guide", language: "Language", field: "Field", book: "Full book", section: "Chapter", term: "Word", event: "Year", floor: "Floor" };
  var WEIGHT = { guide: 48, language: 45, field: 42, book: 40, floor: 30, term: 25, event: 15, section: 10 };

  function loadIndex() {
    if (index || loading) return loading;
    loading = fetch(ROOT + "assets/search-index.json").then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (d) {
      index = d.items.map(function (it) {
        it._t = it.t.toLowerCase(); it._s = (it.s || "").toLowerCase(); it._id = (it.id || "").toLowerCase();
        return it;
      });
      return index;
    }).catch(function () { index = null; loading = null; throw new Error("unavailable"); });
    return loading;
  }

  function score(it, words, q) {
    var s = 0;
    if (it.k === "book" && it._id === q) s += 200;
    if (it._t === q) s += 120;
    else if (it._t.indexOf(q) === 0) s += 70;
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var inT = it._t.indexOf(w), inS = it._s.indexOf(w);
      if (inT < 0 && inS < 0 && it._id !== w) return 0;
      if (inT === 0 || (inT > 0 && /\W/.test(it._t.charAt(inT - 1)))) s += 30;
      else if (inT > 0) s += 15;
      if (inS >= 0) s += 5;
    }
    return s + (WEIGHT[it.k] || 0);
  }

  function highlight(text, words) {
    var out = esc(text);
    words.forEach(function (w) {
      if (w.length < 2) return;
      var re = new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
      out = out.replace(re, "<mark>$1</mark>");
    });
    return out;
  }

  function show(list, words, message) {
    results = list; sel = list.length ? 0 : -1;
    if (message) {
      box.innerHTML = "<div class=\"r-empty\">" + esc(message) + "</div>";
    } else {
      box.innerHTML = list.map(function (it, i) {
        var title = (it.k === "book" ? it.id + ": " : "") + it.t;
        return "<a role=\"option\" id=\"r-" + i + "\" href=\"" + ROOT + it.u + "\" aria-selected=\"" + (i === 0) + "\">" +
          "<span class=\"r-kind\">" + (KIND[it.k] || it.k) + "</span>" +
          "<span class=\"r-title\">" + highlight(title, words) + "</span>" +
          "<span class=\"r-text\">" + highlight(it.s || "", words) + "</span></a>";
      }).join("");
    }
    box.hidden = false;
    input.setAttribute("aria-expanded", "true");
    if (sel >= 0) input.setAttribute("aria-activedescendant", "r-0"); else input.removeAttribute("aria-activedescendant");
  }

  function hide() {
    box.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant");
  }

  function run() {
    var q = input.value.trim().toLowerCase();
    if (q.length < 1) { hide(); return; }
    var p = loadIndex();
    if (!p) return;
    p.then(function () {
      if (input.value.trim().toLowerCase() !== q) return;
      var words = q.split(/\s+/).filter(Boolean);
      var hits = [];
      for (var i = 0; i < index.length; i++) {
        var s = score(index[i], words, q);
        if (s > 0) hits.push([s, i]);
      }
      hits.sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; });
      var list = hits.slice(0, 12).map(function (h) { return index[h[1]]; });
      show(list, words, list.length ? "" : "Nothing found for \u201c" + input.value.trim() + "\u201d. Try a shorter word.");
      announce(list.length ? list.length + " results" : "No results");
    }, function () {
      show([], [], "Search needs the site to be served by a web server (it can't load when the page is opened as a file).");
    });
  }

  function choose(i) {
    var opts = $$("[role=option]", box);
    if (!opts.length) return;
    sel = (i + opts.length) % opts.length;
    opts.forEach(function (o, k) { o.setAttribute("aria-selected", k === sel ? "true" : "false"); });
    input.setAttribute("aria-activedescendant", "r-" + sel);
    opts[sel].scrollIntoView({ block: "nearest" });
  }

  if (input && box) {
    var timer = null;
    input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(run, 80); });
    input.addEventListener("focus", function () { loadIndex(); if (input.value.trim()) run(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); choose(sel + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); choose(sel - 1); }
      else if (e.key === "Enter") {
        var opt = $$("[role=option]", box)[sel];
        if (opt && !box.hidden) { e.preventDefault(); location.href = opt.getAttribute("href"); }
      } else if (e.key === "Escape") { if (!box.hidden) { hide(); } else { input.value = ""; input.blur(); } }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".search")) hide();
    });
  }

  // -------------------------------------------------------------- keyboard

  function go(attr) {
    var u = body.getAttribute(attr);
    if (u) { location.href = ROOT + u; return true; }
    return false;
  }

  document.addEventListener("keydown", function (e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (help && help.open) return;
    var k = e.key;
    if (k === "/") { if (input) { e.preventDefault(); input.focus(); input.select(); } return; }
    if (k === "?") { e.preventDefault(); openHelp(); return; }
    if (k === "]" || k === "k" || (k === "ArrowUp" && e.shiftKey)) { if (go("data-up")) e.preventDefault(); else announce("This is the top floor."); return; }
    if (k === "[" || k === "j" || (k === "ArrowDown" && e.shiftKey)) { if (go("data-down")) e.preventDefault(); else announce("This is the lowest floor."); return; }
    if (k === "n") { if (!go("data-next")) announce("No next book."); return; }
    if (k === "p") { if (!go("data-prev")) announce("No previous book."); return; }
    if (k === "m" && bookId) { toggleRead(bookId); return; }
    if (k === "g") { location.href = ROOT + "index.html"; return; }
    if (k === "s") { location.href = ROOT + "start.html"; return; }
    if (k === "t") { toggleTheme(); return; }
  });

  // ------------------------------------------------- reading room helpers

  // Reading progress bar.
  var bar = $(".read-progress span");
  var article = $(".book-page");
  if (bar && article) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var r = article.getBoundingClientRect();
      var total = r.height - window.innerHeight;
      var pct = total > 0 ? Math.min(100, Math.max(0, -r.top / total * 100)) : 100;
      bar.style.width = pct.toFixed(1) + "%";
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  // Table of contents: fold on small screens, follow the scroll.
  var toc = $("details.toc");
  if (toc && window.matchMedia && matchMedia("(max-width: 900px)").matches) toc.removeAttribute("open");
  var tocLinks = $$(".toc a[href^='#']");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[decodeURIComponent(a.getAttribute("href").slice(1))] = a; });
    var heads = $$(".prose h2[id], .prose h3[id]").filter(function (h) { return byId[h.id]; });
    var active = null;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          if (active) active.classList.remove("is-active");
          active = byId[en.target.id];
          if (active) active.classList.add("is-active");
        }
      });
    }, { rootMargin: "-15% 0px -75% 0px" });
    heads.forEach(function (h) { obs.observe(h); });
  }

  // Copy buttons on code.
  $$(".code-block").forEach(function (blk) {
    var code = $("code", blk);
    if (!code) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.setAttribute("aria-label", "Copy this code");
    btn.addEventListener("click", function () {
      var text = code.innerText;
      var done = function () {
        btn.textContent = "Copied!"; btn.classList.add("is-done"); announce("Code copied.");
        setTimeout(function () { btn.textContent = "Copy"; btn.classList.remove("is-done"); }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text) && done(); });
      } else if (fallbackCopy(text)) done();
    });
    blk.appendChild(btn);
  });
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    body.removeChild(ta);
    return ok;
  }

  // Keep the current floor in view inside the lift.
  var cur = $(".lift-stop[aria-current]");
  var shaft = $(".lift-shaft");
  if (cur && shaft) {
    if (shaft.scrollHeight > shaft.clientHeight) shaft.scrollTop = cur.offsetTop - shaft.clientHeight / 2;
    if (shaft.scrollWidth > shaft.clientWidth) cur.scrollIntoView({ block: "nearest", inline: "center", behavior: reduced() ? "auto" : "smooth" });
  }

  // Open a folded answer when a link points into it.
  function openTarget() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (el && el.closest) { var d = el.closest("details"); if (d) d.open = true; }
  }
  window.addEventListener("hashchange", openTarget);
  openTarget();

  applyRead();
})();

/*
 * Binary to LLMs: the entrance, the topic floors and the lift doors.
 *
 * Everything here is an extra on top of plain links and text. Without
 * JavaScript, without WebGL or with "reduce motion" on, the pages still read
 * from top to bottom; only the walking, the riding and the flying stop.
 */
(function () {
  "use strict";

  var html = document.documentElement, body = document.body;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

  // ---------------------------------------------------------- the 3D hall

  var hall = $("[data-hall]");
  function canDraw() {
    try { var c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && c.getContext("webgl2")); } catch (e) { return false; }
  }
  if (hall && canDraw()) {
    var canvas = $("canvas", hall), mode = hall.getAttribute("data-hall");
    var plain = function () { hall.classList.remove("is-live", "is-ready"); };
    if (!still) hall.classList.add("is-live");
    var progress = function () {
      if (still) return 0.3;
      var r = hall.getBoundingClientRect(), room = r.height - window.innerHeight;
      return room > 0 ? Math.min(1, Math.max(0, -r.top / room)) : 0;
    };
    loadScene(function () {
      try {
        window.LibraryHall.start(canvas, {
          mode: mode, accent: hall.getAttribute("data-accent") || "", still: still, progress: progress,
          onReady: function () { hall.classList.add("is-ready"); }, onLost: plain
        });
      } catch (e) { plain(); }
    }, plain);
    // The title fades as you walk past it, so it never sits on top of the doors.
    var title = $(".sign-title", hall);
    if (title && !still) window.addEventListener("scroll", function () {
      title.style.opacity = Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.34)).toFixed(2);
      title.style.visibility = title.style.opacity === "0.00" ? "hidden" : "";
    }, { passive: true });
  }

  // ------------------------------------------------- the lift you can call

  var lift = null;
  $$("[data-lift-hall]").forEach(function (box) {
    if (!canDraw()) return;
    var canvas = $("canvas", box), rooms = $$(".cut-room", box), wanted = null;
    var name = $("[data-now-name]", box), number = $("[data-now-number]", box);
    var floors = JSON.parse(canvas.getAttribute("data-floors"));
    box.classList.add("has-model");
    var fail = function () { box.classList.remove("has-model", "is-ready"); lift = null; };
    var begin = function () {
      loadScene(function () {
        try {
          lift = window.LibraryHall.building(canvas, { floors: floors, still: still, at: 1, onReady: function () { box.classList.add("is-ready"); }, onLost: fail });
        } catch (e) { fail(); return; }
        lift.onArrive = function (n) {
          number.textContent = n; name.textContent = floors[n - 1].title;
          rooms.forEach(function (a) { a.classList.toggle("is-here", Number(a.getAttribute("data-lift-to")) === n); });
          if (wanted) { var go = wanted; wanted = null; go(); }
        };
        lift.onArrive(1);
      }, fail);
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); begin(); } }, { rootMargin: "900px 0px" });
      io.observe(box);
    } else begin();
    var timer = 0;
    var call = function (e) {
      var a = e.target.closest && e.target.closest(".cut-room");
      if (!a || !lift || wanted) return;
      clearTimeout(timer);
      timer = setTimeout(function () { if (lift && !wanted) lift.goTo(Number(a.getAttribute("data-lift-to"))); }, 90);
    };
    box.addEventListener("mouseover", call);
    box.addEventListener("focusin", call);
    // Pressing a floor: the lift travels there first, then its doors open onto the page.
    box.rideTo = function (n, done) {
      clearTimeout(timer); wanted = done; lift.goTo(n);
      setTimeout(function () { if (wanted) { var go = wanted; wanted = null; go(); } }, 2600);
    };
  });

  function loadScene(ok, bad) {
    if (window.LibraryHall) { ok(); return; }
    var script = document.querySelector("script[data-scene]");
    if (!script) {
      script = document.createElement("script");
      script.setAttribute("data-scene", "");
      script.src = html.getAttribute("data-hall-src");
      document.head.appendChild(script);
    }
    script.addEventListener("load", ok);
    script.addEventListener("error", bad);
  }

  // ------------------------------------------------ the building, cut open

  $$("[data-cutaway]").forEach(function (cut) {
    var cabin = $("[data-cut-cabin]", cut), shaft = $(".cut-shaft", cut);
    function call(room) {
      if (!room) return;
      var a = room.getBoundingClientRect(), b = shaft.getBoundingClientRect();
      cabin.style.transform = "translateY(" + (a.top - b.top + a.height / 2 - cabin.offsetHeight / 2) + "px)";
    }
    var rooms = $$(".cut-room", cut);
    call(rooms[rooms.length - 1]);
    var pick = function (e) { call(e.target.closest && e.target.closest(".cut-room")); };
    cut.addEventListener("mouseover", pick);
    cut.addEventListener("focusin", pick);
    cut.addEventListener("keydown", function (e) {
      var i = rooms.indexOf(document.activeElement);
      if (i < 0 || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
      var next = rooms[i + (e.key === "ArrowUp" ? -1 : 1)];
      if (next) { e.preventDefault(); next.focus(); }
    });
  });

  // ------------------------------------------------------- the lift doors

  function remember(v) { try { if (v) sessionStorage.setItem("b2l:ride", v); else sessionStorage.removeItem("b2l:ride"); } catch (e) {} }
  if (html.classList.contains("arriving")) {
    remember("");
    setTimeout(function () { html.classList.remove("arriving"); }, 1300);
  }

  var here = Number(body.getAttribute("data-level") || 0), riding = null;
  function ride(link) {
    var target = Number(link.getAttribute("data-lift-to"));
    riding = document.createElement("div");
    riding.className = "ride";
    riding.innerHTML = '<span class="ride-door"></span><span class="ride-door"></span><p class="ride-dial" role="status"><b></b><span></span></p>';
    var num = $("b", riding);
    num.textContent = here || "G";
    $("span:last-child", $("p", riding)).textContent = link.getAttribute("data-lift-name");
    body.appendChild(riding);
    var steps = Math.abs(target - here), n = 0, dir = target > here ? 1 : -1;
    var each = steps ? Math.min(110, 620 / steps) : 0;
    setTimeout(function count() {
      if (n < steps) { n++; num.textContent = here + dir * n || "G"; setTimeout(count, each); return; }
      remember(String(target));
      setTimeout(function () { location.href = link.href; }, 160);
    }, 420);
  }
  function plainClick(e) { return !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey; }

  document.addEventListener("click", function (e) {
    if (!plainClick(e) || still || !e.target.closest) return;
    var link = e.target.closest("a[data-lift-to]");
    if (link) {
      e.preventDefault();
      var hallBox = link.closest("[data-lift-hall]");
      if (riding) return;
      if (hallBox && lift) hallBox.rideTo(Number(link.getAttribute("data-lift-to")), function () { here = Number(link.getAttribute("data-lift-to")); if (!riding) ride(link); });
      else ride(link);
      return;
    }
    // Pull the book out of the shelf before opening it.
    var book = e.target.closest("a.spine[data-open-book]");
    if (book) {
      e.preventDefault();
      book.classList.add("is-taken");
      setTimeout(function () { location.href = book.href; }, 260);
    }
  });
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    if (riding) { riding.remove(); riding = null; }
    remember("");
    html.classList.remove("arriving");
    $$(".is-taken").forEach(function (b) { b.classList.remove("is-taken"); });
  });

  // ------------------------------------------- books slide onto the shelf

  if (!still && "IntersectionObserver" in window) {
    var shelves = $$(".spines").filter(function (s) { return s.getBoundingClientRect().top > window.innerHeight * 0.9; });
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (en) { if (en.isIntersecting) { en.target.classList.remove("is-waiting"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    shelves.forEach(function (s) {
      $$(".spine", s).forEach(function (b, i) { b.style.setProperty("--n", Math.min(i, 24)); });
      s.classList.add("is-waiting"); io.observe(s);
    });
  }

  // ---------------------------------------------------- find a book by name

  $$("[data-finder]").forEach(function (box) {
    box.hidden = false;
    var input = $("input", box), status = $("[data-finder-status]", box), groups = $$("[data-find-group]");
    input.addEventListener("input", function () {
      var words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean), total = 0;
      groups.forEach(function (g) {
        var n = 0;
        $$("[data-find]", g).forEach(function (li) {
          var text = li.getAttribute("data-find");
          var hit = words.every(function (w) { return text.indexOf(w) >= 0; });
          li.hidden = !hit; if (hit) n++;
        });
        g.hidden = !n; g.classList.toggle("is-filtered", words.length > 0); total += n;
      });
      status.textContent = !words.length ? "" : total ? total + " found" : "Nothing found. Try a shorter word.";
    });
  });
})();

/*
 * Binary to LLMs: the lift.
 *
 * Every lift button is a plain link to a floor page, so the library works
 * without this file. This script only adds the ride: the cabin moves up or
 * down the tower, the pixel display counts the years, the doors close, and
 * then the browser opens the floor. With "reduce motion" switched on, or a
 * modifier key held, links open at once.
 *
 * Keyboard: on a lift button, Up and Down move to the next floor (the cabin
 * follows), Home and End jump to the top and the basement, Enter rides.
 */
(function () {
  "use strict";

  var body = document.body;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function reduced() { return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function remember(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function recall(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }

  var tower = $("[data-tower]");
  var scene = $("[data-tower-scene]");
  var hereKey = body.getAttribute("data-floor") || "";
  var herePos = Number(body.getAttribute("data-pos") || 1);
  var riding = false;

  // Position -> label ("B", "G", "1936" ...), from every lift button on the page.
  var labels = {};
  $$("[data-floor][data-pos]").forEach(function (b) {
    if (b.getAttribute("data-floor") !== "reference") labels[b.getAttribute("data-pos")] = b.getAttribute("data-label");
  });
  var positions = Object.keys(labels).map(Number).sort(function (a, b) { return a - b; });
  function labelAt(pos) { return labels[String(pos)] || ""; }

  // ------------------------------------------------------------ display

  function booksLine(btn) {
    var key = btn.getAttribute("data-floor");
    var ids = (btn.getAttribute("data-books") || "").split(/\s+/).filter(Boolean);
    if (key === "lobby") return "Ground floor";
    return ids.length ? "Books: " + ids.join(" · ") : "Empty shelf: new books arrive daily";
  }
  function setScreen(btn, opts) {
    opts = opts || {};
    $$("[data-ls-year]").forEach(function (el) { if (!opts.keepYear) el.textContent = btn.getAttribute("data-label") || ""; });
    $$("[data-ls-title]").forEach(function (el) { el.textContent = btn.getAttribute("data-title") || ""; });
    $$("[data-ls-books]").forEach(function (el) { el.textContent = booksLine(btn); });
  }
  function setYear(text) { $$("[data-ls-year]").forEach(function (el) { el.textContent = text; }); }
  function setArrow(text) { $$("[data-ls-arrow]").forEach(function (el) { el.textContent = text; }); }
  function say(msg) {
    var live = $("[data-ls-live]");
    if (!live) return;
    live.textContent = "";
    setTimeout(function () { live.textContent = msg; }, 30);
  }
  var homeBtn = $("[data-lift-panel] [data-floor][aria-current]") || $("[data-lift-panel] [data-floor='" + hereKey + "']");
  function restoreScreen() { if (homeBtn && !riding) setScreen(homeBtn); }

  // -------------------------------------------------------------- tower

  function markStorey(key, cls) {
    if (!tower) return;
    $$(".storey." + cls, tower).forEach(function (s) { s.classList.remove(cls); });
    var s = key && $(".storey[data-go='" + key + "']", tower);
    if (s) s.classList.add(cls);
  }
  function moveTower(pos, seconds) {
    if (!tower) return;
    tower.style.setProperty("--ride", seconds + "s");
    tower.style.setProperty("--pos", String(pos));
  }

  if (tower) {
    // Coming back from a floor: the cabin rides down to the lobby.
    var from = Number(recall("b2l:pos") || 0);
    if (from && from !== herePos && !reduced()) {
      moveTower(from, 0);
      void tower.offsetHeight;
      requestAnimationFrame(function () {
        moveTower(herePos, Math.min(2, 0.6 + Math.abs(from - herePos) * 0.02));
      });
    }
    markStorey(hereKey, "is-here");
    if (scene) scene.classList.add("doors-open");
  }
  remember("b2l:pos", String(herePos));

  // --------------------------------------------------------------- ride

  function ride(btn, href) {
    if (riding) return;
    var target = Number(btn.getAttribute("data-pos") || 1);
    var key = btn.getAttribute("data-floor");
    if (reduced() || key === "reference") { location.href = href; return; }
    riding = true;
    var dist = Math.abs(target - herePos);
    var secs = tower ? Math.min(2.6, 0.7 + dist * 0.035) : Math.min(1.3, 0.45 + dist * 0.02);
    var up = target > herePos;
    body.classList.add("is-riding");
    setScreen(btn, { keepYear: true });
    setArrow(target === herePos ? "◆" : up ? "▲" : "▼");
    say((target === herePos ? "Staying on " : up ? "Going up to " : "Going down to ") + (btn.getAttribute("data-label") || "") + ": " + (btn.getAttribute("data-title") || ""));
    if (scene) scene.classList.remove("doors-open");
    if (!tower) body.classList.add("is-leaving");
    markStorey(key, "is-here");
    moveTower(target, secs);

    // Count the floors on the display as the cabin passes them.
    var path = positions.filter(function (p) { return up ? p > herePos && p <= target : p < herePos && p >= target; });
    if (!up) path.reverse();
    var start = performance.now();
    (function tick(now) {
      var t = Math.min(1, (now - start) / (secs * 1000));
      var eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      if (path.length) setYear(labelAt(path[Math.min(path.length - 1, Math.floor(eased * path.length))]));
      if (t < 1) requestAnimationFrame(tick);
      else {
        setYear(btn.getAttribute("data-label") || "");
        setArrow("◆");
        if (scene) scene.classList.add("doors-open");
        remember("b2l:pos", String(target));
        setTimeout(function () { location.href = href; }, tower ? 380 : 120);
      }
    })(start);
  }

  function liftLink(el) {
    if (!el || !el.closest) return null;
    var a = el.closest("a[data-floor][data-pos]");
    if (a) return a;
    var r = el.closest("a[data-ride]");
    if (r) return $("[data-lift-panel] a[data-floor='" + r.getAttribute("data-ride") + "']") ? r : null;
    return null;
  }

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // A click on a storey of the tower presses that floor's button.
    var storey = e.target.closest && e.target.closest(".storey[data-go]");
    if (storey && tower) {
      var b = $("[data-lift-panel] a[data-floor='" + storey.getAttribute("data-go") + "']");
      if (b && storey.getAttribute("data-go") !== hereKey) { e.preventDefault(); ride(b, b.getAttribute("href")); }
      return;
    }
    var a = liftLink(e.target);
    if (!a) return;
    var btn = a.hasAttribute("data-floor") ? a : $("[data-lift-panel] a[data-floor='" + a.getAttribute("data-ride") + "']");
    if (!btn || btn.getAttribute("aria-current") === "page") return;
    e.preventDefault();
    ride(btn, a.getAttribute("href"));
  });

  // ------------------------------------------------- preview and keyboard

  $$("[data-lift-panel]").forEach(function (panel) {
    panel.addEventListener("mouseover", function (e) {
      var b = e.target.closest && e.target.closest("a[data-floor]");
      if (b && !riding) { setScreen(b); markStorey(b.getAttribute("data-floor"), "is-selected"); }
    });
    panel.addEventListener("focusin", function (e) {
      var b = e.target.closest && e.target.closest("a[data-floor]");
      if (b && !riding) { setScreen(b); markStorey(b.getAttribute("data-floor"), "is-selected"); }
    });
    panel.addEventListener("mouseleave", function () { restoreScreen(); markStorey("", "is-selected"); });

    panel.addEventListener("keydown", function (e) {
      if (riding) return;
      var cur = e.target.closest && e.target.closest("a[data-floor]");
      if (!cur || e.ctrlKey || e.metaKey || e.altKey) return;
      var k = e.key;
      if (k !== "ArrowUp" && k !== "ArrowDown" && k !== "Home" && k !== "End") return;
      var list = $$("a[data-floor]", panel).filter(function (a) { return a.getAttribute("data-floor") !== "reference"; })
        .sort(function (a, b) { return Number(a.getAttribute("data-pos")) - Number(b.getAttribute("data-pos")); });
      var i = list.indexOf(cur);
      if (i < 0) return;
      var next = k === "ArrowUp" ? list[i + 1] : k === "ArrowDown" ? list[i - 1] : k === "Home" ? list[list.length - 1] : list[0];
      e.preventDefault();
      if (!next) { say(k === "ArrowUp" ? "This is the top floor." : "This is the lowest floor."); return; }
      $$(".is-selected", panel).forEach(function (x) { x.classList.remove("is-selected"); });
      next.classList.add("is-selected");
      next.focus();
      if (next.scrollIntoView) next.scrollIntoView({ block: "nearest" });
      // In the lobby the cabin follows the selection, so you can see where you would go.
      if (tower && panel.closest(".lift-console")) {
        moveTower(Number(next.getAttribute("data-pos")), reduced() ? 0 : 0.35);
        markStorey(next.getAttribute("data-floor"), "is-here");
      }
    });
  });

  // The side lift beside a room: keep the current floor in view.
  var cur = $(".lift-call-panel [aria-current]");
  if (cur) {
    var call = cur.closest("details");
    if (call) call.addEventListener("toggle", function () { if (call.open && cur.scrollIntoView) cur.scrollIntoView({ block: "center" }); });
  }

  // Leaving with the browser's back button: put the display back.
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) {
      riding = false;
      body.classList.remove("is-riding", "is-leaving");
      setArrow("◆");
      restoreScreen();
      moveTower(herePos, 0);
      markStorey(hereKey, "is-here");
      if (scene) scene.classList.add("doors-open");
    }
  });
})();

/*
 * The tutor on language pages. Method: Jane Street's "socratic-tutor" skill (MIT licence),
 * adapted to run without a chatbot: a short diagnostic, a skill map from 0 to 5, one question
 * at a time, a hint before any answer, surprise reviews and a final mixed test.
 * Progress stays in this browser. Without this file the page shows the questions as a plain list.
 */
(function () {
  "use strict";
  var box = document.querySelector("[data-tutor]");
  if (!box) return;
  var data;
  try { data = JSON.parse(box.querySelector("script").textContent); } catch (e) { return; }
  var KEY = "b2l:tutor:" + box.getAttribute("data-tutor");
  var NAMES = ["not started", "seen it", "can follow", "can do with help", "can do alone", "can teach it"];
  var TARGET = 4;
  var skills = data.skills;
  var all = [];
  skills.forEach(function (s, i) { s.qs.forEach(function (q, n) { all.push({ q: q, skill: i, n: n }); }); });

  // One record per question: r = ever right, c = clean (right first time, no hint) on the
  // latest try, d = day of the first clean answer, o = clean again on a later day, t = when last asked.
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function rec(q) { return state[q.id] || {}; }

  function mark(q, right, clean) {
    var r = state[q.id] || (state[q.id] = {}), today = Math.floor(Date.now() / 864e5);
    r.t = Date.now();
    if (right) r.r = 1;
    if (clean) {
      if (!r.c) { r.c = 1; r.d = today; } else if (today > r.d) r.o = 1;
    } else { delete r.c; delete r.d; delete r.o; }
    save();
  }
  function level(s) {
    var seen = 0, right = 0, clean = 0, old = 0;
    s.qs.forEach(function (q) { var r = rec(q); if (r.t) seen++; if (r.r) right++; if (r.c) clean++; if (r.o) old++; });
    if (clean === s.qs.length) return old ? 5 : 4;
    return clean >= 2 ? 3 : right ? 2 : seen ? 1 : 0;
  }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function button(text, cls, fn) { var b = el("button", "btn " + (cls || "")); b.type = "button"; b.textContent = text; b.addEventListener("click", fn); return b; }
  function row() { var d = el("div", "tutor-actions"); for (var i = 0; i < arguments.length; i++) if (arguments[i]) d.appendChild(arguments[i]); return d; }
  function lesson(s) { return '<a href="#' + s.at + '">' + esc(s.name) + "</a>"; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  box.innerHTML = "";
  box.classList.add("is-live");
  var stage = el("div", "tutor-stage"), map = el("div", "tutor-map");
  stage.setAttribute("tabindex", "-1");
  box.appendChild(stage); box.appendChild(map);
  function show(nodes, focus) {
    stage.innerHTML = "";
    nodes.forEach(function (n) { if (n) stage.appendChild(n); });
    drawMap();
    if (focus) stage.focus({ preventScroll: true });
  }

  function drawMap(now) {
    var sum = 0;
    var rows = skills.map(function (s, i) {
      var l = level(s); sum += l;
      return '<li' + (i === now ? ' class="is-now"' : "") + '><span class="map-name">' + lesson(s) + '</span><span class="map-bar" aria-hidden="true">' +
        [1, 2, 3, 4, 5].map(function (k) { return '<i class="' + (k <= l ? "on" : "") + '"></i>'; }).join("") + '</span><span class="map-level">' + l + "/5 " + NAMES[l] + "</span></li>";
    }).join("");
    map.innerHTML = '<p class="tutor-map-title">Your skill map <span>' + Math.round(sum * 100 / (skills.length * 5)) + '% overall</span></p><ol role="list">' + rows + "</ol>";
  }

  function home(focus) {
    var started = Object.keys(state).length, ready = skills.every(function (s) { return level(s) >= TARGET; });
    var intro = el("p", "", started
      ? "Welcome back. The tutor picks up where you stopped, and sometimes asks an old question again to see if it stuck."
      : "The tutor asks one question at a time. A wrong answer gets you a hint, not the solution. Start with five questions to find your level, or go straight to practice.");
    show([el("h3", "", ready ? "Ready for the final test" : started ? "Keep going" : "Where should you start?"), intro, row(
      ready ? button("Take the final test", "btn-accent", final) : null,
      !started ? button("Find my level", "btn-accent", diagnose) : null,
      button(started ? "Continue practice" : "Practise from the start", started && !ready ? "btn-accent" : "", function () { practise(); }),
      button("Continue with an AI tutor", "btn-quiet", handOver),
      started ? button("Start over", "btn-quiet", startOver) : null)], focus);
  }

  function startOver() {
    show([el("h3", "", "Erase your progress on this page?"), el("p", "", "Your skill map goes back to zero."), row(
      button("Yes, erase it", "btn-accent", function () { state = {}; save(); home(true); }), button("No, go back", "", function () { home(true); }))], true);
  }

  // Asks one question. opts.exam: one try, no hints and no feedback until the end.
  function ask(item, label, opts, next) {
    var q = item.q, tries = 0, helped = false, finished = false;
    var head = el("p", "tutor-label", esc(label)), text = el("div", "tutor-q", "<p>" + q.q + "</p>" + (q.code ? "<pre><code>" + esc(q.code) + "</code></pre>" : ""));
    var form = el("form", "tutor-form"), say = el("div", "tutor-say"), acts;
    say.setAttribute("aria-live", "polite");

    function finish(right, clean, html) {
      finished = true;
      mark(q, right, clean);
      Array.prototype.forEach.call(form.elements, function (x) { x.disabled = true; });
      if (opts.exam) { next(right); return; }
      say.className = "tutor-say " + (right ? "is-right" : "is-told");
      say.innerHTML = html + "<p>" + q.why + "</p><p>Lesson: " + lesson(skills[item.skill]) + "</p>";
      acts.innerHTML = "";
      var go = button("Next question", "btn-accent", next);
      acts.appendChild(go); acts.appendChild(button("Stop here", "btn-quiet", function () { home(true); }));
      drawMap(item.skill);
      go.focus({ preventScroll: true });
    }
    function answerText() { return q.right || "<code>" + esc(q.typed[0]) + "</code>"; }
    function hint(lead) { helped = true; say.className = "tutor-say is-hint"; say.innerHTML = "<p>" + lead + q.hint + "</p>"; }
    function check(right) {
      if (finished) return;
      tries++;
      if (right) finish(true, !helped, "<p><strong>Right.</strong>" + (helped ? " The tutor will ask again later, without the hint." : "") + "</p>");
      else if (opts.exam) finish(false, false, "");
      else if (tries >= 3 || (!q.typed.length && tries >= q.wrong.length)) finish(false, false, "<p><strong>Not this time.</strong> The answer is " + answerText() + ".</p>");
      else hint("<strong>Not quite.</strong> ");
    }

    if (q.typed.length) {
      var norm = function (s) { return s.trim().replace(/^[`"']+|[`"';.]+$/g, "").replace(/\s+/g, " ").toLowerCase(); };
      var input = el("input");
      input.type = "text"; input.autocomplete = "off"; input.spellcheck = false;
      input.setAttribute("autocapitalize", "off"); input.setAttribute("aria-label", "Your answer"); input.placeholder = "Type your answer";
      var send = el("button", "btn btn-accent"); send.type = "submit"; send.textContent = "Check";
      form.appendChild(input); form.appendChild(send);
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!input.value.trim()) return;
        check(q.typed.some(function (a) { return norm(a) === norm(input.value); }));
        if (!finished) input.select();
      });
    } else {
      form.addEventListener("submit", function (e) { e.preventDefault(); });
      shuffle([[q.right, true]].concat(q.wrong.map(function (w) { return [w, false]; }))).forEach(function (c) {
        var b = el("button", "tutor-choice", c[0]); b.type = "button";
        b.addEventListener("click", function () { if (!c[1]) { b.disabled = true; b.classList.add("is-wrong"); } else if (!opts.exam) b.classList.add("is-right"); check(c[1]); });
        form.appendChild(b);
      });
    }
    acts = opts.exam ? row(button("I don't know", "btn-quiet", function () { check(false); }))
      : row(button("Give me a hint", "btn-quiet", function () { hint(""); }), button("Just tell me", "btn-quiet", function () { finish(false, false, "<p>The answer is " + answerText() + ".</p>"); }), button("Stop here", "btn-quiet", function () { home(true); }));
    show([head, text, form, say, acts], true);
    drawMap(item.skill);
  }

  function diagnose() {
    var n = skills.length, picks = [0, 1, 2, 3, 4].map(function (i) { return Math.round(i * (n - 1) / 4); })
      .filter(function (x, i, a) { return a.indexOf(x) === i; }).map(function (s) { return { q: skills[s].qs[1], skill: s }; });
    var miss = -1, i = 0;
    (function step(last) {
      if (i && !last && miss < 0) miss = picks[i - 1].skill;
      if (i < picks.length) { i++; ask(picks[i - 1], "Finding your level: question " + i + " of " + picks.length, { exam: true }, step); return; }
      var s = skills[miss];
      show([el("h3", "", s ? "Start here: " + lesson(s) : "You know the ground already"),
        el("p", "", s ? "You were steady up to this point. Read that lesson, then practise. The levels on the map are strict on purpose: each one needs more than one right answer."
          : "All five were right. Practise to fill the map, or jump to the project and the master's level."),
        row(button("Practise", "btn-accent", function () { practise(); }), button("Back", "btn-quiet", function () { home(true); }))], true);
    })(true);
  }

  var recent = [], asked = 0;
  function pick() {
    var fresh = function (x) { return recent.indexOf(x.q.id) < 0; };
    asked++;
    if (asked % 4 === 0) {
      var old = all.filter(function (x) { return rec(x.q).c && fresh(x); }).sort(function (a, b) { return rec(a.q).t - rec(b.q).t; })[0];
      if (old) return { item: old, why: "Surprise review" };
    }
    var todo = all.filter(function (x) { return !rec(x.q).c; });
    var next = todo.filter(fresh)[0] || todo[0];
    if (next) return { item: next, why: "Practice" };
    return { item: all.slice().sort(function (a, b) { return rec(a.q).t - rec(b.q).t; })[0], why: "Review" };
  }
  function practise() {
    if (asked && skills.every(function (s) { return level(s) >= TARGET; })) { asked = 0; home(true); return; }
    var p = pick();
    recent.push(p.item.q.id); if (recent.length > 3) recent.shift();
    ask(p.item, p.why + ": " + skills[p.item.skill].name, {}, practise);
  }

  function final() {
    var list = shuffle(skills.map(function (s, i) { return { q: s.qs[s.qs.length - 1], skill: i }; })), i = 0, wrong = [];
    (function step(last) {
      if (i && !last) wrong.push(list[i - 1].skill);
      if (i < list.length) { i++; ask(list[i - 1], "Final test: question " + i + " of " + list.length, { exam: true }, step); return; }
      var pass = wrong.length <= 1;
      show([el("h3", "", pass ? "Passed: " + (list.length - wrong.length) + " of " + list.length : "Not yet: " + (list.length - wrong.length) + " of " + list.length),
        el("p", "", (wrong.length ? "Look again at " + wrong.map(function (w) { return lesson(skills[w]); }).join(", ") + ". " : "") + (pass ? "Next: the project, then the reading list. Come back on another day to reach level 5." : "A pass allows one mistake. Practise those lessons, then try again.")),
        row(button("Back to the tutor", "btn-accent", function () { home(true); }))], true);
    })(true);
  }

  // Questions here are fixed. A chatbot can follow the full method, so hand it the same map.
  function handOver() {
    var text = "Be my strict Socratic tutor for " + data.topic + ". Teach by asking one question at a time and wait for my answer. If I am wrong, do not give the answer: ask a narrower question that shows me the contradiction, and explain only after two or three failed tries. Raise a level only after two separate right answers. Now and then, re-test something old without warning. End with a mixed final test.\n\nMy skill map (0 = unaware, 5 = could teach it):\n" +
      skills.map(function (s) { return "- " + s.name + ": " + level(s) + "/5"; }).join("\n") + "\n\nStart with my weakest skill.";
    var area = el("textarea"); area.value = text; area.readOnly = true; area.rows = 10; area.setAttribute("aria-label", "Message for an AI tutor");
    var note = el("p", "tutor-label"); note.setAttribute("aria-live", "polite");
    show([el("h3", "", "Continue with an AI tutor"), el("p", "", "Paste this into any AI chat. It explains the method and carries your skill map. AI tutors make mistakes, so run the code they give you."), area,
      row(button("Copy", "btn-accent", function () {
        var ok = function () { note.textContent = "Copied."; }, no = function () { area.select(); note.textContent = "Press Ctrl+C or Cmd+C to copy."; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, no); else no();
      }), button("Back", "btn-quiet", function () { home(true); })), note], true);
  }

  home(false);
})();
