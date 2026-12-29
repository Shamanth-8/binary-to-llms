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
