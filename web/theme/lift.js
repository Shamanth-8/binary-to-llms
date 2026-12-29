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
