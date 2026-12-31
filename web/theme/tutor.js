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
