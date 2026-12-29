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
