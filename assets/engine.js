/* ICT, Hands On: lesson engine.
   Words live in /data. This file only knows how to show screens.
   Teacher mode: class pages list ready lessons; #/t/<key> is a printable lesson plan and #/sl/<key>/<n> projector slides.
   Screen types: lesson, choice, sort, order, lab, game, trace, code, mcq, cq, end.
   Routes: #/  #/c/<class>  #/ch/<key>/<step>  #/ws/<key>  #/t/<key> (lesson plan)  #/sl/<key>/<slide>
   Nothing is sent anywhere: progress is kept in this browser's localStorage only. */
(function () {
  "use strict";
  var D = window.ICT, U = D.ui, C = D.course, LABS = window.ICT_LABS || {}, PY = window.ICT_PY, ART = window.ICT_ART;
  function I(n, c) { return ART.icon(n, c); }
  var party = false;             // set when an answer deserves confetti
  var KEY = "ict1";

  /* ---------- storage ---------- */
  function get(k, d) { try { var v = JSON.parse(localStorage.getItem(KEY + "." + k)); return v == null ? d : v; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(KEY + "." + k, JSON.stringify(v)); } catch (e) {} }
  var lang = get("lang", "bn") === "en" ? "en" : "bn";
  var mode = get("mode", "student") === "teacher" ? "teacher" : "student";
  var big = get("big", false);
  var ANS = get("ans", {}), DONE = get("done", {});
  var reveal = {};               // teacher "show all answers" per screen, not saved
  var present = false, presFs = false, presBack = "";   // presBack: the slide to return to after an activity   // teacher focus mode (full screen, one step at a time), not saved
  var cleanups = [];
  var track = get("track", "gen"), ctx = get("ctx", "");
  if (!(C.tracks || []).some(function (x) { return x.id === track; })) track = "gen";
  function save() { put("lang", lang); put("mode", mode); put("big", big); put("ans", ANS); put("done", DONE); put("track", track); put("ctx", ctx); }

  /* ---------- text helpers ---------- */
  function L(o) { if (o == null) return ""; if (typeof o === "string" || typeof o === "number") return String(o); if (Array.isArray(o)) return o; return o[lang] != null ? o[lang] : (o.bn != null ? o.bn : ""); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]; }); }
  function T(o) { return esc(L(o)); }
  // Light inline marks: `code` and **bold**. Applied after escaping.
  function rich(s) { return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>"); }
  function R(o) { return rich(L(o)); }
  function num(n) { var s = String(n); return lang === "bn" ? s.replace(/[0-9]/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }) : s; }
  function paras(p, cls) { if (!p) return ""; var a = Array.isArray(p) ? p : [p]; return a.map(function (x) { return "<p" + (cls ? ' class="' + cls + '"' : "") + ">" + R(x) + "</p>"; }).join(""); }
  function fill(o, m) { var s = L(o); Object.keys(m).forEach(function (k) { s = s.split("{" + k + "}").join(m[k]); }); return s; }
  var H = {L: L, T: T, R: R, esc: esc, num: num, U: U, lang: function () { return lang; }, mode: function () { return mode; }};

  /* ---------- course access ---------- */
  function clsOf(id) { return C.classes.filter(function (c) { return c.id === id; })[0]; }
  function keyOf(cls, n) { return cls + "-" + n; }
  function chOf(k) { return D.chapters[k]; }
  function ans(k, id) { return (ANS[k] || {})[id]; }
  function setAns(k, id, v) { (ANS[k] || (ANS[k] = {}))[id] = v; save(); }
  function livePlan(cls) { var c = clsOf(cls); return c ? c.ch.map(function (t, i) { var k = t.k || keyOf(cls, i + 1); return {n: i + 1, t: t, k: k, live: !!chOf(k)}; }) : []; }
  // Tracks: general, madrasah (Dakhil and Alim) and technical. A class may reuse another class's chapter (ch entry with k).
  function trOf(c) { return c.tr || "gen"; }
  function colOf(id) { var c = clsOf(id); return c ? (c.col || c.id) : id; }
  // The class a chapter is being read under: the class page the student came from, if that class lists it.
  function ctxOf(k) { var c = clsOf(ctx); if (c && livePlan(ctx).some(function (x) { return x.k === k; })) return ctx; return chOf(k).cls; }
  function numOf(k) { var x = livePlan(ctxOf(k)).filter(function (y) { return y.k === k; })[0]; return x ? x.n : chOf(k).n; }

  /* ---------- routing ---------- */
  var R0 = {v: "home"};
  function parse() {
    var h = (location.hash || "").replace(/^#\/?/, "").split("/");
    if (h[0] === "c" && clsOf(h[1])) return {v: "class", c: h[1]};
    if (h[0] === "ch" && chOf(h[1])) return {v: "ch", k: h[1], i: Math.max(0, parseInt(h[2], 10) || 0)};
    if (h[0] === "ws" && chOf(h[1])) return {v: "ws", k: h[1]};
    if (h[0] === "t" && chOf(h[1])) return {v: "t", k: h[1]};
    if (h[0] === "sl" && chOf(h[1])) return {v: "sl", k: h[1], i: Math.max(0, Math.min(slidesOf(h[1]).length - 1, parseInt(h[2], 10) || 0))};
    return {v: "home"};
  }
  function nav(hash) { if (location.hash === hash) render(); else location.hash = hash; }

  /* ---------- scoring ---------- */
  function chStats(k) {
    var c = chOf(k), A = ANS[k] || {}, st = {mcqOk: 0, mcqN: 0, codeOk: 0, codeN: 0, cq: 0, cqMax: 0};
    c.screens.forEach(function (s) {
      var a = A[s.id];
      if (s.type === "mcq") { st.mcqN += s.qs.length; s.qs.forEach(function (q, i) { if (a && a[i] === q.a) st.mcqOk++; }); }
      if (s.type === "code") { st.codeN++; if (a && a.pass) st.codeOk++; }
      if (s.type === "cq") { s.parts.forEach(function (p, i) { st.cqMax += p.m; if (a && a.self && a.self[i] != null) st.cq += a.self[i]; }); }
    });
    return st;
  }

  // One star for each thing done well: best pick, perfect sort, right order, lab done, code passed, right MCQ.
  function stars(k) {
    var c = chOf(k), A = ANS[k] || {}, n = 0;
    c.screens.forEach(function (s) {
      var a = A[s.id];
      if (a == null) return;
      if (s.type === "choice" && s.opts[a] && s.opts[a].s >= 2) n++;
      if (s.type === "sort" && a.done && s.items.every(function (it, i) { return a.pick[i] === it.b; })) n++;
      if (s.type === "order" && a.seq && a.seq.length === s.steps.length) n++;
      if ((s.type === "lab" || s.type === "game") && a.done) n++;
      if (s.type === "code" && a.pass) n++;
      if (s.type === "mcq") s.qs.forEach(function (q, i) { if (a[i] === q.a) n++; });
    });
    return n;
  }
  function counts(c) {
    var n = {screens: c.screens.length, games: 0, labs: 0, code: 0};
    c.screens.forEach(function (s) { if (s.type === "choice" || s.type === "sort" || s.type === "order" || s.type === "game") n.games++; if (s.type === "lab") n.labs++; if (s.type === "code" || s.type === "trace") n.code++; });
    return n;
  }
  function progress(k) { var A = ANS[k], c = chOf(k); if (!A || !c) return 0; if (DONE[k]) return 100; return Math.min(99, Math.round(100 * ((A._max || A._i || 0) + 1) / (c.screens.length + 1))); }
  // A friendly line from Tuni. The pick depends on the screen, so it stays the same when the page redraws.
  function cheer(kind, seed) {
    var list = L(U.cheer[kind]), h = 0, str = String(seed);
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    var mood = kind === "good" ? "happy" : (kind === "mid" ? "hi" : "think");
    return '<div class="cheer ' + kind + '">' + ART.tuni(mood) + '<p class="say">' + esc(list[h % list.length]) + "</p></div>";
  }

  /* ---------- shared pieces ---------- */
  function tag(t) { return t ? '<p class="tag">' + T(t) + "</p>" : ""; }
  function head(s) { return tag(s.tag) + (s.h ? "<h2>" + T(s.h) + "</h2>" : "") + paras(s.p, "cap"); }
  function box(b) { return b ? '<div class="remember">' + ART.tuni("hi", "mini") + '<div><span class="rl">' + T(b.h || U.remember) + "</span>" + paras(b.t) + "</div></div>" : ""; }
  function tnote(s) { return mode === "teacher" && s.tnote ? '<div class="tnote"><span class="rl">' + T(U.teacherNote) + "</span>" + paras(s.tnote) + "</div>" : ""; }
  function points(a, ordered) { if (!a) return ""; var tg = ordered ? "ol" : "ul"; return "<" + tg + ' class="pts">' + a.map(function (x) { return "<li>" + R(x) + "</li>"; }).join("") + "</" + tg + ">"; }
  function codeBlock(src, opt) {
    opt = opt || {};
    var lines = String(src).split("\n");
    return '<div class="codeb">' + (opt.file ? '<div class="code-top">' + esc(opt.file) + "</div>" : "") + "<pre>" + lines.map(function (l, i) {
      return '<span class="cl' + (opt.hl === i + 1 ? " hl" : "") + '"><span class="lno" aria-hidden="true">' + (i + 1) + "</span>" + esc(l) + "</span>";
    }).join("\n") + "</pre></div>";
  }

  /* ---------- mock screens: popup, sms, post, chat, table ---------- */
  var MOCK = {
    popup: function (m) {
      return '<div class="m-popup"><div class="mp-top"><span>' + T(m.title) + '</span><span class="x" aria-hidden="true">✕</span></div><div class="mp-body"><p class="mp-warn">⚠ ' + T(m.warn) + "</p>" + paras(m.lines) + '<div class="row">' + (m.btns || []).map(function (b, i) { return '<span class="mp-btn' + (i === 0 ? " hot" : "") + '">' + T(b) + "</span>"; }).join("") + "</div></div></div>";
    },
    sms: function (m) {
      return '<div class="m-phone"><div class="ph-top"><span class="av">' + esc(L(m.from).charAt(0)) + "</span><span>" + T(m.from) + (m.sub ? "<small>" + T(m.sub) + "</small>" : "") + '</span></div><div class="ph-body">' + m.msgs.map(function (x) {
        return '<div class="bub' + (x.me ? " me" : "") + '">' + R(x.t) + (x.time ? '<span class="tm">' + T(x.time) + "</span>" : "") + "</div>";
      }).join("") + "</div></div>";
    },
    post: function (m) {
      return '<div class="m-post"><div class="pp-top"><span class="av">' + esc(L(m.who).charAt(0)) + "</span><b>" + T(m.who) + "</b><small>" + T(m.when) + '</small></div><div class="pp-body">' + R(m.t) + (m.img ? '<div class="pp-img">' + T(m.img) + "</div>" : "") + '</div><div class="pp-foot">' + T(m.foot) + "</div></div>";
    },
    table: function (m) {
      return '<div class="tscroll"><table class="tbl"><tr>' + m.cols.map(function (c) { return "<th>" + R(c) + "</th>"; }).join("") + "</tr>" + m.rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + R(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div>";
    },
    code: function (m) { return codeBlock(m.src, m); }
  };
  function mock(m) { if (!m) return ""; var f = MOCK[m.type]; return f ? f(m) : ""; }
  function fig(name) { var f = LABS.figs && LABS.figs[name]; return f ? '<figure class="fig">' + f(H) + "</figure>" : ""; }

  /* ---------- screens ---------- */
  var V = {};

  V.lesson = function (s) {
    return head(s) + mock(s.mock) + fig(s.fig) + paras(s.p2, "cap") + points(s.pts, s.ordered) + (s.terms ? '<dl class="terms">' + s.terms.map(function (x) { return "<dt>" + T(x[0]) + "</dt><dd>" + R(x[1]) + "</dd>"; }).join("") + "</dl>" : "") + box(s.box) + tnote(s);
  };

  V.choice = function (s, k) {
    var a = ans(k, s.id), top = head(s), pic = mock(s.mock), html = s.q ? '<h3 class="q">' + T(s.q) + "</h3>" : "";
    var showAll = mode === "teacher" && reveal[k + s.id];
    function wrap(x) { return top + (pic ? '<div class="duo"><div class="duo-a">' + pic + '</div><div class="duo-b">' + x + "</div></div>" : x); }
    if (a == null && !showAll) {
      html += '<div class="opts">' + s.opts.map(function (o, i) { return '<button class="opt" data-act="opt" data-i="' + i + '"><span class="ol">' + esc(L(U.optL)[i] || "") + "</span><span>" + R(o.t) + "</span></button>"; }).join("") + "</div>";
      return wrap(html) + tnote(s) + teacherReveal(k, s);
    }
    if (showAll && a == null) {
      return wrap(html + '<ul class="review">' + s.opts.map(function (o) { return '<li class="' + (o.s >= 2 ? "good" : (o.s === 1 ? "mid" : "bad")) + '"><b>' + R(o.t) + '</b><span class="why">' + R(o.res) + "</span></li>"; }).join("") + "</ul>") + box(s.box) + tnote(s) + teacherReveal(k, s);
    }
    var mine = s.opts[a], best = s.opts.reduce(function (m, o) { return o.s > m.s ? o : m; }, s.opts[0]);
    var cls = mine.s >= 2 ? "good" : (mine.s === 1 ? "mid" : "bad");
    html += cheer(cls, k + s.id + a) + '<div class="result ' + cls + '"><span class="rl">' + T(U.yourPick) + "</span><p><b>" + R(mine.t) + "</b></p>" + paras(mine.res) + "</div>";
    if (mine !== best) html += '<div class="result good"><span class="rl">' + T(U.bestPick) + "</span><p><b>" + R(best.t) + "</b></p>" + paras(best.res) + "</div>";
    return wrap(html + '<div class="row"><button class="btn ghost small" data-act="optReset">' + I("redo") + T(U.tryAgain) + "</button></div>") + box(s.box) + tnote(s);
  };
  function teacherReveal(k, s) {
    if (mode !== "teacher") return "";
    var on = reveal[k + s.id];
    return '<div class="row"><button class="btn ghost small" data-act="reveal">' + T(on ? U.hideAnswers : U.showAnswers) + "</button></div>";
  }

  V.sort = function (s, k) {
    var a = ans(k, s.id) || {pick: {}, done: false};
    var html = head(s);
    if (!a.done) {
      html += '<div class="sortl">' + s.items.map(function (it, i) {
        return '<div class="sorti"><p>' + R(it.t) + '</p><div class="row" role="group" aria-label="' + T(U.pickBucket) + '">' + s.buckets.map(function (b, bi) {
          var on = a.pick[i] === bi;
          return '<button class="chip' + (on ? " on" : "") + '" data-act="sortPick" data-i="' + i + '" data-b="' + bi + '" aria-pressed="' + on + '">' + T(b) + "</button>";
        }).join("") + "</div></div>";
      }).join("") + "</div>";
      var all = s.items.every(function (x, i) { return a.pick[i] != null; });
      return html + '<div class="row"><button class="btn" data-act="sortDone"' + (all ? "" : " disabled") + ">" + T(U.sortCheck) + "</button></div>" + (all ? "" : '<p class="hint">' + T(U.sortAll) + "</p>") + tnote(s);
    }
    var ok = 0;
    var rows = s.items.map(function (it, i) {
      var r = a.pick[i] === it.b; if (r) ok++;
      return '<li class="' + (r ? "good" : "bad") + '"><b>' + (r ? "✓ " : "✕ ") + R(it.t) + "</b> → " + T(s.buckets[it.b]) + (it.why ? '<span class="why">' + R(it.why) + "</span>" : "") + "</li>";
    }).join("");
    return html + cheer(ok === s.items.length ? "good" : (ok * 2 >= s.items.length ? "mid" : "bad"), k + s.id + ok) + '<p class="scoreline">' + num(ok) + " / " + num(s.items.length) + '</p><ul class="review">' + rows + '</ul><div class="row"><button class="btn ghost small" data-act="sortReset">' + T(U.tryAgain) + "</button></div>" + box(s.box) + tnote(s);
  };

  V.order = function (s, k) {
    var a = ans(k, s.id) || {seq: [], miss: 0};
    var done = a.seq.length === s.steps.length;
    var html = head(s) + (done ? "" : '<p class="hint">' + T(U.orderTap) + "</p>");
    html += '<ol class="ordered">' + a.seq.map(function (i) { return '<li class="good">' + R(s.steps[i]) + "</li>"; }).join("") + "</ol>";
    if (!done) {
      // Shuffle deterministically so the list never shows the answer order.
      var left = s.steps.map(function (x, i) { return i; }).filter(function (i) { return a.seq.indexOf(i) < 0; });
      left.sort(function (x, y) { return ((x * 7 + 3) % 11) - ((y * 7 + 3) % 11); });
      html += '<div class="opts">' + left.map(function (i) { return '<button class="opt" data-act="ordPick" data-i="' + i + '">' + R(s.steps[i]) + "</button>"; }).join("") + "</div>";
      html += '<p class="err" id="orderr" hidden>' + T(U.orderBad) + "</p>";
    } else {
      html += cheer("good", k + s.id) + '<p class="win">' + T(U.orderGood) + "</p>" + paras(s.after);
    }
    return html + '<div class="row"><button class="btn ghost small" data-act="ordReset">' + T(U.orderReset) + "</button></div>" + box(done ? s.box : null) + tnote(s);
  };

  V.lab = function (s, k) {
    var f = LABS[s.lab];
    return head(s) + '<div class="lab" id="lab">' + (f ? f.html(s, H, ans(k, s.id)) : "") + "</div>" + box(s.box) + tnote(s);
  };
  // A game screen works like a lab, but its plug-in comes from games.js (s.game) and it unlocks Next when won.
  V.game = function (s, k) {
    var f = LABS[s.game];
    return head(s) + '<div class="lab game g-' + esc(s.game) + '" id="lab">' + (f ? f.html(s, H, ans(k, s.id)) : "") + "</div>" + box(s.box) + tnote(s);
  };

  V.trace = function (s, k) {
    var i = (ans(k, s.id) || {i: 0}).i, st = s.steps[i];
    var names = s.vars;
    var rows = s.steps.slice(0, i + 1).map(function (x, j) {
      return "<tr" + (j === i ? ' class="now"' : "") + "><td>" + num(j + 1) + "</td><td>" + num(x.line) + "</td>" + names.map(function (n) { return "<td><code>" + esc(x.vars[n] == null ? "–" : x.vars[n]) + "</code></td>"; }).join("") + "<td>" + R(x.note || "") + "</td></tr>";
    }).join("");
    var out = s.steps.slice(0, i + 1).map(function (x) { return x.out; }).filter(function (x) { return x != null; }).join("\n");
    return head(s) + '<div class="trace">' + codeBlock(s.src, {hl: st.line, file: s.file}) +
      '<div><div class="tscroll"><table class="tbl trt"><tr><th>#</th><th>' + T(U.errLine) + "</th>" + names.map(function (n) { return "<th><code>" + esc(n) + "</code></th>"; }).join("") + "<th></th></tr>" + rows + "</table></div>" +
      '<div class="outp"><span class="rl">' + T(U.outputL) + "</span><pre>" + esc(out || "") + "</pre></div></div></div>" +
      '<div class="row"><button class="btn ghost small" data-act="trPrev"' + (i === 0 ? " disabled" : "") + ">◀</button><b>" + num(i + 1) + " / " + num(s.steps.length) + '</b><button class="btn small" data-act="trNext"' + (i === s.steps.length - 1 ? " disabled" : "") + ">▶</button></div>" +
      (i === s.steps.length - 1 ? paras(s.after) + box(s.box) : "") + tnote(s);
  };

  V.code = function (s, k) {
    var a = ans(k, s.id) || {};
    var code = a.code != null ? a.code : (s.starter || "");
    var inputs = a.inputs != null ? a.inputs : (s.inputs || []).join("\n");
    var html = head(s) + '<div class="duo code-duo"><div class="duo-a">' + (s.task ? '<div class="task">' + paras(s.task) + "</div>" : "") +
      '<div class="pystat" id="pystat" aria-live="polite"></div>' +
      '<label class="lbl" for="code">Python</label><textarea id="code" class="code-in" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="' + Math.max(6, code.split("\n").length + 2) + '">' + esc(code) + "</textarea>" +
      (s.noInput ? "" : '<label class="lbl" for="inputs">' + T(U.inputsL) + '</label><textarea id="inputs" class="code-in small" spellcheck="false" rows="' + Math.max(2, (s.inputs || []).length) + '">' + esc(inputs) + "</textarea>") +
      '<div class="row"><button class="btn" data-act="pyRun">' + T(U.run) + '</button><button class="btn ghost" data-act="pyCheck">' + T(U.checkCode) + '</button><button class="btn ghost small" data-act="pyHint">' + T(U.hint) + "</button>" +
      '<button class="btn ghost small" data-act="pySol">' + T(U.solution) + '</button><button class="btn ghost small" data-act="pyReset">' + T(U.reset) + "</button></div></div><div class=\"duo-b\">" +
      '<div class="outp" id="outp"><span class="rl">' + T(U.outputL) + "</span><pre>" + esc(a.out || "") + "</pre></div>" +
      '<div id="pyres">' + (a.res || "") + "</div>" +
      (a.hint ? '<div class="remember">' + ART.tuni("think", "mini") + '<div><span class="rl">' + T(U.hint) + "</span>" + paras(s.hint) + "</div></div>" : "") +
      (a.sol ? '<div class="remember"><div><span class="rl">' + T(U.solution) + "</span>" + codeBlock(s.solution) + paras(s.solNote) + "</div></div>" : "") + "</div></div>";
    return html + (a.pass ? box(s.box) : "") + tnote(s);
  };

  V.mcq = function (s, k) {
    var a = ans(k, s.id) || {}, showAll = mode === "teacher" && reveal[k + s.id];
    var ok = 0, n = 0;
    var html = head(s) + s.qs.map(function (q, qi) {
      var pick = a[qi], shown = pick != null || showAll;
      if (pick != null) { n++; if (pick === q.a) ok++; }
      var st = q.st ? '<ol class="romans">' + q.st.map(function (x) { return "<li>" + R(x) + "</li>"; }).join("") + "</ol>" : "";
      return '<div class="mq"><p class="mqq"><b>' + num(qi + 1) + ".</b> " + R(q.q) + "</p>" + (q.code ? codeBlock(q.code) : "") + st + '<div class="mqo">' + q.o.map(function (o, oi) {
        var cls = "";
        if (shown) { if (oi === q.a) cls = " right"; else if (oi === pick) cls = " wrongp"; }
        return '<button class="opt small' + cls + '" data-act="mcq" data-q="' + qi + '" data-o="' + oi + '"' + (shown ? " disabled" : "") + '><span class="ol">' + esc(L(U.optL)[oi]) + "</span> " + R(o) + "</button>";
      }).join("") + "</div>" + (shown ? '<p class="why ' + (pick == null || pick === q.a ? "good" : "bad") + '">' + (pick == null ? "" : (pick === q.a ? "✓ " + T(U.correct) + ". " : "✕ " + T(U.wrong) + ". ")) + R(q.why) + "</p>" : "") + "</div>";
    }).join("");
    if (n) html += '<p class="scoreline">' + esc(fill(U.mcqScore, {a: num(ok), b: num(s.qs.length)})) + "</p>";
    return html + '<div class="row"><button class="btn ghost small" data-act="mcqReset">' + T(U.tryAgain) + "</button></div>" + teacherReveal(k, s) + tnote(s);
  };

  V.cq = function (s, k) {
    var a = ans(k, s.id) || {txt: {}, open: {}, self: {}};
    var html = '<p class="tag">' + T(U.cqH) + "</p>" + (s.h ? "<h2>" + T(s.h) + "</h2>" : "") +
      '<div class="stem"><span class="rl">' + T(U.stem) + "</span>" + paras(s.stem) + (s.code ? codeBlock(s.code) : "") + mock(s.mock) + "</div>";
    html += s.parts.map(function (p, i) {
      var open = a.open[i] || (mode === "teacher" && reveal[k + s.id]);
      return '<div class="cqp"><p class="cqq"><b>' + esc(L(U.parts)[i]) + ".</b> " + R(p.q) + ' <span class="lvl">' + T(U.lv[p.lv]) + " · " + num(p.m) + " " + T(U.marks) + "</span></p>" +
        (mode === "teacher" ? "" : '<textarea class="cqa" data-i="' + i + '" rows="' + (p.m > 2 ? 5 : 3) + '" placeholder="' + T(U.yourAns) + '">' + esc((a.txt || {})[i] || "") + "</textarea>") +
        (open ? '<div class="model"><span class="rl">' + T(U.showModel) + "</span>" + paras(p.ans) + (p.code ? codeBlock(p.code) : "") + (p.pts ? '<p class="hint">' + T(U.markPoints) + ":</p>" + points(p.pts) : "") +
          (mode === "teacher" ? "" : '<div class="row selfm"><span>' + T(U.selfMark) + ":</span>" + Array.from({length: p.m + 1}, function (x, v) { return '<button class="chip' + ((a.self || {})[i] === v ? " on" : "") + '" data-act="cqSelf" data-i="' + i + '" data-v="' + v + '">' + num(v) + "</button>"; }).join("") + "</div>") + "</div>"
          : '<button class="btn ghost small" data-act="cqOpen" data-i="' + i + '">' + T(U.showModel) + "</button>") + "</div>";
    }).join("");
    return html + teacherReveal(k, s) + tnote(s);
  };

  V.end = function (s, k) {
    var c = chOf(k), st = chStats(k), cc = ctxOf(k), cn = numOf(k), cls = clsOf(cc), list = livePlan(cc);
    var nx = list.filter(function (x) { return x.n > cn && x.live; })[0];
    DONE[k] = {at: Date.now(), mcq: st.mcqOk, code: st.codeOk}; save();
    var work = [];
    if (st.mcqN) work.push("<div><span>" + T(U.mcqH) + "</span><b>" + num(st.mcqOk) + " / " + num(st.mcqN) + "</b></div>");
    if (st.codeN) work.push("<div><span>" + T(U.codeDone) + "</span><b>" + num(st.codeOk) + " / " + num(st.codeN) + "</b></div>");
    if (st.cqMax) work.push("<div><span>" + T(U.cqSelf) + "</span><b>" + num(st.cq) + " / " + num(st.cqMax) + "</b></div>");
    party = true;
    return '<div class="trophy">' + ART.tuni("happy", "big") + '<div class="cup">' + I("trophy") + "</div></div><h2>" + T(U.chDone) + '</h2><p class="cap">' + T(cls.t) + " · " + T(U.chapter) + " " + num(cn) + ": " + T(c.title) + "</p>" +
      '<p class="starline">' + ART.star() + esc(fill(U.starsGot, {n: num(stars(k))})) + "</p>" +
      (work.length ? '<div class="stats">' + work.join("") + "</div>" : "") +
      '<div class="learn"><h3>' + T(U.keyPoints) + "</h3>" + points(c.summary) + "</div>" +
      '<div class="row">' + (nx ? '<button class="btn" data-go="#/ch/' + nx.k + '/0">' + T(U.nextCh) + ": " + T(nx.t) + "</button>" : "") +
      '<button class="btn ghost" data-go="#/ws/' + k + '">' + T(U.worksheet) + '</button><button class="btn ghost" data-go="#/c/' + cc + '">' + T(U.allCh) + "</button></div>";
  };

  /* ---------- teacher lesson plan (shown as step 0 in teacher mode) ---------- */
  function planV(c) {
    var t = c.teacher || {};
    return '<p class="tag">' + T(U.planH) + "</p><h2>" + T(c.title) + '</h2><p class="cap">' + T(U.planP) + "</p>" +
      '<div class="row"><button class="btn sun" data-go="#/t/' + route.k + '">' + I("teacher") + T(U.desk.fullPlan) + "</button></div>" +
      '<div class="learn"><h3>' + T(U.objectives) + "</h3>" + points(c.outcomes) + "</div>" +
      (t.flow ? '<div class="card"><h3>' + T(U.flow) + '</h3><ol class="flow">' + t.flow.map(function (f) { return "<li><b>" + num(f.m) + " " + T(U.min) + "</b> · " + R(f.t) + "</li>"; }).join("") + "</ol></div>" : "") +
      (t.discuss ? '<div class="card"><h3>' + T(U.discuss) + "</h3>" + points(t.discuss, true) + "</div>" : "") +
      (t.homework ? '<div class="card"><h3>' + T(U.homework) + "</h3>" + paras(t.homework) + "</div>" : "");
  }

  /* ---------- home and class pages ---------- */
  function liveKeys() { return Object.keys(D.chapters).sort(); }
  function homeV() {
    var h = C.home;
    // the chapter touched most recently and not finished yet
    var last = liveKeys().filter(function (k) { return ANS[k] && ANS[k]._t && !DONE[k]; }).sort(function (a, b) { return ANS[b]._t - ANS[a]._t; })[0];
    var hero = '<section class="hero"><div class="hero-in"><div class="hero-txt">' +
      '<p class="hello">' + ART.tuni("hi", "mini") + "<span>" + T(h.hello) + "</span></p>" +
      "<h1>" + T(U.site) + '</h1><p class="lead">' + T(h.lead) + "</p>" +
      '<div class="cta"><button class="btn big" data-act="toClasses">' + T(h.go) + I("next") + "</button>" +
      (mode === "teacher" ? "" : '<button class="btn ghost big" data-act="teachOn">' + I("teacher") + T(h.teach) + "</button>") + "</div>" +
      '<ul class="perks">' + h.perks.map(function (x) { return "<li>" + I(x.i) + T(x.t) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="hero-art">' + ART.hero(lang) + "</div></div></section>";
    var cont = "";
    if (last) {
      var lc = chOf(last), p = progress(last), lcc = ctxOf(last);
      cont = '<button class="cont k' + colOf(lcc) + '" data-go="#/ch/' + last + "/" + (ANS[last]._i || 0) + '">' + ART.tuni("wave", "mini") +
        '<span class="ct"><small>' + T(h.contH) + " · " + T(clsOf(lcc).t) + "</small><b>" + T(lc.title) + '</b><span class="meter"><i style="width:' + p + '%"></i></span><small>' + esc(fill(U.pct, {p: num(p)})) + " · " + ART.star() + num(stars(last)) + "</small></span>" + I("play", "go") + "</button>";
    }
    var TR = C.tracks || [], tr = TR.filter(function (x) { return x.id === track; })[0], mine = C.classes.filter(function (c) { return trOf(c) === track; });
    var seg = TR.length > 1 ? '<div class="trackseg" role="group" aria-label="' + T(h.trackL) + '">' + TR.map(function (x) {
      return '<button class="trk' + (x.id === track ? " on" : "") + '" data-act="track" data-t="' + x.id + '" aria-pressed="' + (x.id === track) + '">' + I(x.ic) + "<span><b>" + T(x.t) + "</b><small>" + T(x.d) + "</small></span></button>"; }).join("") + "</div>" : "";
    var tiles = mine.map(function (c) {
      var n = livePlan(c.id).filter(function (x) { return x.live; }).length;
      return '<button class="tile k' + colOf(c.id) + '" data-go="#/c/' + c.id + '"><span class="tnum">' + T(c.short) + '</span><span class="tbody"><b>' + T(c.t) + "</b><small>" + T(c.d) + '</small></span><span class="tstate">' + esc(fill(U.nCh, {n: num(n)})) + I("next") + '</span><span class="tic" aria-hidden="true">' + I(c.ic) + "</span></button>";
    }).join("");
    var how = h.how.map(function (x, i) { return '<li><span class="hn">' + num(i + 1) + "</span><div><b>" + T(x.t) + "</b><p>" + T(x.d) + "</p></div></li>"; }).join("");
    return hero +
      '<section class="band pick" id="classes"><div class="wrap">' + cont + "<h2>" + T(h.pickH) + "</h2>" + seg + '<div class="tiles n' + mine.length + '">' + tiles + "</div>" + (tr && tr.note ? '<p class="trnote">' + I("book") + "<span>" + R(tr.note) + "</span></p>" : "") + "</div></section>" +
      '<section class="band howband"><div class="wrap"><h2>' + T(h.howH) + '</h2><ol class="how">' + how + "</ol></div></section>" +
      '<section class="band teachband"><div class="wrap teach-in"><div><h2>' + T(h.teachH) + "</h2><p>" + T(h.teachP) + '</p><ul class="ticks">' + h.teachPts.map(function (x) { return "<li>" + I("check") + T(x) + "</li>"; }).join("") + "</ul>" +
      (mode === "teacher" ? "" : '<button class="btn" data-act="teachOn">' + I("teacher") + T(h.teachGo) + "</button>") + '</div><div class="room-art">' + ART.classroom(lang) + "</div></div></section>" +
      authorV(h);
  }
  function extLink(html, links, nt) {
    return html.replace(/\{(\w+)\}/g, function (m, k) {
      var l = links[k]; if (!l) return m;
      return '<a href="' + esc(l[0]) + '" target="_blank" rel="noopener noreferrer">' + esc(l[1]) + (nt ? '<span class="vh"> ' + T(nt) + "</span>" : "") + "</a>";
    });
  }
  function authorV(h) {
    var ab = h.about; if (!ab) return "";
    return '<section class="band authband"><div class="wrap"><div class="author"><div class="author-head"><img class="avatar" src="' + esc(ab.photo) + '" alt="' + T(ab.alt) + '" width="112" height="112" loading="lazy" decoding="async">' +
      '<div><p class="tag">' + T(ab.tag) + "</p><h2>" + T(ab.name) + '</h2><p class="role">' + T(ab.role) + "</p></div></div>" +
      '<div class="author-body"><p>' + T(ab.p) + "</p><p>" + extLink(T(ab.contact), {link: [ab.url, ab.linkText]}, ab.newtab) + "</p></div></div></div></section>";
  }
  var GH_ICON = '<svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  function footerV(home) {
    var h = C.home, f = h.footer; if (!f) return "";
    var nt = h.about && h.about.newtab;
    function a(href, txt) { return '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + txt + (nt ? '<span class="vh"> ' + T(nt) + "</span>" : "") + "</a>"; }
    var lic = extLink(T(f.license), {mit: [f.repo + "/blob/main/LICENSE", "MIT"], cc: [f.repo + "/blob/main/LICENSE-CONTENT.md", "CC BY-SA 4.0"]}, nt);
    return '<footer class="site-foot noprint"><div class="wrap sf-grid">' +
      '<div class="sf-about"><button class="sf-brand" data-go="#/">' + ART.tuni("hi", "logo") + "<span>" + T(U.site) + "</span></button><p>" + T(f.tagline) + "</p>" +
      '<p class="sf-pt">' + I("lock") + "<span>" + T(U.privacy) + '</span></p><p class="sf-pt">' + I("wifi") + "<span>" + T(U.offlineOk) + "</span></p>" + (home ? '<p class="sf-pt">' + I("book") + "<span>" + T(h.tracks) + "</span></p>" : "") + "</div>" +
      '<div class="sf-os"><h2>' + T(f.osH) + "</h2><p>" + T(f.osP) + '</p><a class="gh-card" href="' + esc(f.repo) + '" target="_blank" rel="noopener noreferrer">' + GH_ICON + "<span><b>" + T(f.gh) + "</b><small>" + esc(f.repoName) + "</small></span>" + (nt ? '<span class="vh"> ' + T(nt) + "</span>" : "") + "</a></div>" +
      '<div class="sf-links"><h2>' + T(f.linksH) + "</h2><ul><li>" + a(f.repo + "/issues", T(f.issue)) + "</li><li>" + a(f.booksUrl, T(f.books)) + "</li><li>" + a(h.about.url, "LinkedIn") + "</li></ul></div>" +
      '</div><div class="wrap sf-bottom"><span>' + lic + "</span><span>" + T(f.madeBy) + "</span></div>" +
      '<div class="wrap sf-note"><p>' + T(U.notOfficial) + "</p></div></footer>";
  }
  function classV(id) {
    var c = clsOf(id), pl = livePlan(id), live = pl.filter(function (x) { return x.live; }).length, col = colOf(id);
    if (ctx !== id) { ctx = id; save(); }
    var nowK = (pl.filter(function (x) { return x.live && ANS[x.k] && !DONE[x.k]; })[0] || pl.filter(function (x) { return x.live && !DONE[x.k]; })[0] || {}).k;
    var rows = pl.map(function (x, idx) {
      var k = x.k, ch = chOf(k), dn = DONE[k], started = ANS[k], p = x.live ? progress(k) : 0, side = idx % 2 ? " lr" : " ll";
      if (!x.live) return '<li class="chap lv soon' + side + '"><span class="lvnode"><span class="cn">' + num(x.n) + '</span></span><div class="lvcard"><div class="cb"><p class="lvl">' + T(U.chapter) + " " + num(x.n) + "</p><h3>" + T(x.t) + '</h3><p class="soonl">' + I("clock") + T(U.soon) + "</p></div></div></li>";
      var n = counts(ch), st = dn ? " done" : (k === nowK ? " now" : (started ? " going" : " new"));
      return '<li class="chap live lv' + st + side + '"><span class="lvnode">' + (k === nowK ? ART.tuni("hi", "lvtuni") : "") + '<span class="cn">' + (dn ? I("check") : num(x.n)) + "</span>" + (started ? '<span class="lvstar">' + ART.star() + num(stars(k)) + "</span>" : "") + '</span><div class="lvcard"><div class="cb"><p class="lvl">' + T(U.chapter) + " " + num(x.n) + "</p><h3>" + T(x.t) + "</h3>" + (ch.blurb ? "<p>" + T(ch.blurb) + "</p>" : "") +
        '<p class="chips">' + ["games", "labs", "code"].filter(function (z) { return n[z]; }).map(function (z) { return "<span>" + esc(fill(U.cnt[z], {n: num(n[z])})) + "</span>"; }).join("") + "<span>" + I("clock") + num(ch.mins) + " " + T(U.min) + "</span>" + (dn ? '<span class="ok">' + I("check") + T(U.done) + "</span>" : "") + "</p>" +
        (p ? '<span class="meter"><i style="width:' + p + '%"></i></span>' : "") + "</div>" +
        '<div class="foot"><button class="btn" data-go="#/ch/' + k + "/" + (started && !dn ? (started._i || 0) : 0) + '">' + T(dn ? U.again : (started ? U.resume : U.start)) + I("next") + "</button>" +
        (mode === "teacher" ? '<button class="btn sun" data-act="present" data-k="' + k + '">' + I("full") + T(U.present) + '</button><button class="btn ghost small" data-go="#/ws/' + k + '">' + I("print") + T(U.worksheet) + "</button>" : "") + "</div></div></li>";
    }).join("");
    return '<section class="chead k' + col + '"><div class="wrap chead-in"><div><button class="crumbb" data-go="#/">' + I("back") + T(U.allCls) + '</button><h1><span class="tnum">' + T(c.short) + "</span>" + T(c.t) + "</h1><p>" + T(c.d) + "</p>" + (c.book ? '<p class="cbook">' + I("book") + T(c.book) + "</p>" : "") + '<p class="tstate">' + esc(fill(U.nCh, {n: num(live)})) + "</p></div>" +
      '<span class="chead-ic">' + I(c.ic) + "</span></div></section>" +
      '<main class="band"><div class="wrap">' + (c.note ? '<p class="trnote">' + I("book") + "<span>" + R(c.note) + "</span></p>" : "") + '<ol class="chapters lvmap k' + col + '">' + rows + '</ol><div class="lvgoal k' + col + '" aria-hidden="true">' + I("trophy") + "</div></div></main>";
  }

  /* ---------- worksheet (print) ---------- */
  function wsV(k) {
    var c = chOf(k), cc = ctxOf(k), cls = clsOf(cc), mc = [], cqs = [];
    c.screens.forEach(function (s) { if (s.type === "mcq") mc = mc.concat(s.qs); if (s.type === "cq") cqs.push(s); });
    var qn = 0;
    var mcq = mc.map(function (q) {
      qn++;
      return '<div class="wq"><p><b>' + num(qn) + ".</b> " + R(q.q) + "</p>" + (q.code ? codeBlock(q.code) : "") + (q.st ? '<ol class="romans">' + q.st.map(function (x) { return "<li>" + R(x) + "</li>"; }).join("") + "</ol>" : "") +
        '<p class="wopts">' + q.o.map(function (o, oi) { return "<span>(" + esc(L(U.optL)[oi]) + ") " + R(o) + "</span>"; }).join("") + "</p></div>";
    }).join("");
    var cq = cqs.map(function (s, si) {
      return '<div class="wq"><p><b>' + T(U.cqH) + " " + num(si + 1) + "</b></p>" + paras(s.stem) + (s.code ? codeBlock(s.code) : "") + mock(s.mock) + "<ol class=\"wcq\">" + s.parts.map(function (p, i) { return "<li><b>" + esc(L(U.parts)[i]) + ".</b> " + R(p.q) + " <i>(" + num(p.m) + ")</i></li>"; }).join("") + "</ol></div>";
    }).join("");
    var key = mc.map(function (q, i) { return "<span>" + num(i + 1) + ". " + esc(L(U.optL)[q.a]) + "</span>"; }).join("");
    var cqKey = cqs.map(function (s, si) {
      return '<div class="wq"><p><b>' + T(U.cqH) + " " + num(si + 1) + "</b></p>" + s.parts.map(function (p, i) { return "<p><b>" + esc(L(U.parts)[i]) + ".</b> " + (Array.isArray(p.ans) ? p.ans.map(R).join(" ") : R(p.ans)) + "</p>" + (p.code ? codeBlock(p.code) : ""); }).join("") + "</div>";
    }).join("");
    return '<main class="band ws"><div class="wrap"><div class="row noprint"><button class="btn" data-act="print">' + T(U.print) + '</button><button class="btn ghost" data-go="#/c/' + cc + '">' + T(U.allCh) + "</button></div>" +
      '<div class="sheet"><p class="tag">' + T(U.site) + " · " + T(cls.t) + "</p><h2>" + T(U.chapter) + " " + num(numOf(k)) + ": " + T(c.title) + '</h2><p class="wline">' + T(U.name) + ": ____________________ &nbsp; " + T(U.roll) + ": ______ &nbsp; " + T(U.date) + ": __________</p>" +
      "<h3>" + T(U.mcqH) + "</h3>" + mcq + "<h3>" + T(U.cqH) + "</h3>" + cq + "</div>" +
      '<div class="sheet pb"><h3>' + T(U.answerKey) + '</h3><p class="wkey">' + key + "</p>" + cqKey + "</div></div></main>";
  }

  /* ---------- teacher desk: a standard lesson plan, and projector slides ---------- */
  var PERIOD = 40;
  function periods(m) { return Math.max(1, Math.ceil((m || 0) / PERIOD)); }
  function chFull(k) { return T(clsOf(ctxOf(k)).t) + " · " + T(U.chapter) + " " + num(numOf(k)); }
  // One slide list per chapter: title, goals, the lesson screens, a slide per MCQ, then summary, discussion and homework.
  function slidesOf(k) {
    var c = chOf(k), t = c.teacher || {}, out = [{t: "title"}];
    if (c.outcomes) out.push({t: "goals"});
    c.screens.forEach(function (s, si) {
      var st = si + 1;
      if (s.type === "lesson") out.push({t: "lesson", s: s, st: st});
      else if (s.type === "choice") out.push({t: "ask", s: s, st: st});
      else if (s.type === "mcq") s.qs.forEach(function (q, qi) { out.push({t: "mcq", s: s, q: q, qi: qi, qn: s.qs.length, st: st}); });
      else if (s.type === "cq") out.push({t: "cq", s: s, st: st});
      else if (s.type !== "end") out.push({t: "act", s: s, st: st});
    });
    if (c.summary) out.push({t: "sum"});
    if (t.discuss) out.push({t: "disc"});
    if (t.homework) out.push({t: "hw"});
    return out;
  }
  function slideOfStep(k, st) { var a = slidesOf(k); for (var i = 0; i < a.length; i++) if (a[i].st === st) return i; return 0; }
  function actText(s) { return s.how || s.task || s.p || s.after; }
  function kit(c) {
    var n = counts(c), code = c.screens.some(function (s) { return s.type === "code"; }), m = U.kit;
    return [m.screen, m.board].concat(n.games + n.labs ? [m.devices] : []).concat(code ? [m.lab] : []).concat([m.sheet]);
  }
  function deskV(k) {
    var c = chOf(k), t = c.teacher || {}, cc = ctxOf(k), cls = clsOf(cc), sl = slidesOf(k), D = U.desk;
    var info = [[D.subject, L(D.ict)], [D.cls, L(cls.t)], [D.ch, num(numOf(k)) + ". " + L(c.title)], [D.time, fill(D.timeV, {m: num(c.mins), p: num(periods(c.mins))})], [D.teacher, "________________"], [D.date, "____________"]];
    var at = 0, lastP = 0;
    var flow = (t.flow || []).map(function (f) {
      var from = at; at += f.m; var p = Math.floor(from / PERIOD) + 1, row = "";
      if (periods(c.mins) > 1 && p !== lastP) { row = '<tr class="per"><td colspan="3">' + esc(fill(D.period, {n: num(p)})) + "</td></tr>"; lastP = p; }
      return row + '<tr><td class="tm">' + num(from) + "–" + num(at) + " " + T(U.min) + "</td><td>" + R(f.t) + "</td><td class=\"tm\">" + num(f.m) + " " + T(U.min) + "</td></tr>";
    }).join("");
    var terms = [];
    c.screens.forEach(function (s) { if (s.type === "lesson" && s.terms) terms = terms.concat(s.terms); });
    var acts = c.screens.map(function (s, si) {
      if (["choice", "sort", "order", "game", "lab", "trace", "code"].indexOf(s.type) < 0) return "";
      return '<li><span class="dot">' + I(TYPEIC[s.type] || "game") + '</span><div><b>' + T(s.h || U.types[s.type]) + '</b> <small>' + T(U.types[s.type]) + "</small>" + (actText(s) ? '<p>' + R(actText(s)) + "</p>" : "") + '</div><button class="btn ghost small noprint" data-go="#/sl/' + k + "/" + slideOfStep(k, si + 1) + '">' + I("full") + T(D.onSlide) + "</button></li>";
    }).join("");
    var mc = []; c.screens.forEach(function (s) { if (s.type === "mcq") mc = mc.concat(s.qs); });
    var quick = mc.slice(0, 3).map(function (q) { return "<li>" + R(q.q) + ' <span class="ans">' + T(U.answer) + ": " + R(q.o[q.a]) + "</span></li>"; }).join("");
    var tips = c.screens.filter(function (s) { return s.tnote; }).map(function (s) { return "<li><b>" + T(s.h || U.types[s.type]) + ":</b>" + paras(s.tnote) + "</li>"; }).join("");
    function sec(h, body, cls) { return body ? '<section class="dsec' + (cls ? " " + cls : "") + '"><h2>' + T(h) + "</h2>" + body + "</section>" : ""; }
    return '<main class="band desk k' + colOf(cc) + '"><div class="wrap">' +
      '<div class="dtools noprint"><button class="crumbb" data-go="#/c/' + cc + '">' + I("back") + T(cls.t) + '</button><span class="sp"></span>' +
      '<button class="btn sun" data-go="#/sl/' + k + '/0">' + I("full") + T(D.slides) + " (" + num(sl.length) + ')</button><button class="btn ghost" data-go="#/ws/' + k + '">' + I("print") + T(U.worksheet) + '</button><button class="btn ghost" data-act="print">' + I("print") + T(D.printPlan) + "</button></div>" +
      '<article class="paper"><header class="phead"><p class="tag">' + T(U.planH) + "</p><h1>" + T(c.title) + "</h1>" + (c.blurb ? '<p class="cap">' + T(c.blurb) + "</p>" : "") + "</header>" +
      '<table class="dinfo">' + info.map(function (r) { return "<tr><th>" + T(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</table>" +
      sec(U.objectives, points(c.outcomes, true)) +
      sec(D.kitH, points(kit(c))) +
      sec(D.flowH, flow ? '<table class="dflow"><tr><th>' + T(D.when) + "</th><th>" + T(D.what) + "</th><th>" + T(D.long) + "</th></tr>" + flow + "</table>" : "") +
      sec(D.boardH, terms.length ? '<p class="cap">' + T(D.boardP) + '</p><dl class="dterms">' + terms.map(function (x) { return "<dt>" + T(x[0]) + "</dt><dd>" + R(x[1]) + "</dd>"; }).join("") + "</dl>" : "") +
      sec(D.actsH, acts ? '<p class="cap">' + T(D.actsP) + '</p><ol class="dacts">' + acts + "</ol>" : "") +
      sec(U.discuss, points(t.discuss, true)) +
      sec(D.checkH, quick ? '<ol class="pts">' + quick + '</ol><p class="cap">' + T(D.checkP) + "</p>" : "") +
      sec(D.tipsH, tips ? '<ul class="pts">' + tips + "</ul>" : "", "tips") +
      sec(D.sumH, points(c.summary)) +
      sec(U.homework, paras(t.homework)) +
      "</article></div></main>";
  }
  function slideV(k, i) {
    var c = chOf(k), t = c.teacher || {}, sl = slidesOf(k), x = sl[i], s = x.s, D = U.desk, rk = "sl" + k + "/" + i, open = !!reveal[rk], h = "", note = "", can = false;
    function opts(list, right, why) {
      return '<ol class="sopts">' + list.map(function (o, oi) { var cl = open ? (oi === right ? " right" : " dim") : ""; return '<li class="' + cl + '"><span class="ol">' + esc(L(U.optL)[oi] || String(oi + 1)) + "</span><span>" + R(o) + "</span></li>"; }).join("") + "</ol>" + (open && why ? '<p class="swhy">' + R(why) + "</p>" : "");
    }
    switch (x.t) {
      case "title":
        h = '<p class="tag">' + chFull(k) + "</p><h1>" + T(c.title) + "</h1>" + (c.blurb ? '<p class="lead">' + T(c.blurb) + "</p>" : "") + '<p class="schips"><span>' + I("clock") + num(c.mins) + " " + T(U.min) + "</span><span>" + esc(fill(D.nPer, {n: num(periods(c.mins))})) + "</span></p>" + '<div class="sart">' + ART.tuni("hi") + "</div>"; break;
      case "goals": h = '<p class="tag">' + T(D.todayTag) + "</p><h2>" + T(D.todayH) + "</h2>" + points(c.outcomes, true); break;
      case "lesson":
        h = head(s) + mock(s.mock) + fig(s.fig) + paras(s.p2, "cap") + points(s.pts, s.ordered) + (s.terms ? '<dl class="terms">' + s.terms.map(function (y) { return "<dt>" + T(y[0]) + "</dt><dd>" + R(y[1]) + "</dd>"; }).join("") + "</dl>" : "") + box(s.box); break;
      case "ask":
        can = true; var best = 0; s.opts.forEach(function (o, oi) { if (o.s > s.opts[best].s) best = oi; });
        h = '<p class="tag">' + T(D.askTag) + "</p>" + (s.h ? "<h2>" + T(s.h) + "</h2>" : "") + paras(s.p, "cap") + (s.mock ? '<div class="duo"><div class="duo-a">' + mock(s.mock) + '</div><div class="duo-b">' : "") + (s.q ? '<h3 class="q">' + T(s.q) + "</h3>" : "") + opts(s.opts.map(function (o) { return o.t; }), best, s.opts[best].res) + (s.mock ? "</div></div>" : "");
        note = T(D.askNote); break;
      case "mcq":
        can = true; var q = x.q;
        h = '<p class="tag">' + T(U.mcqH) + " · " + num(x.qi + 1) + " / " + num(x.qn) + '</p><h2 class="q">' + R(q.q) + "</h2>" + (q.code ? codeBlock(q.code) : "") + (q.st ? '<ol class="romans">' + q.st.map(function (y) { return "<li>" + R(y) + "</li>"; }).join("") + "</ol>" : "") + opts(q.o, q.a, q.why);
        note = T(U.answer) + ": " + esc(L(U.optL)[q.a]) + ". " + R(q.o[q.a]); break;
      case "cq":
        can = true;
        h = '<p class="tag">' + T(U.cqH) + "</p>" + (s.h ? "<h2>" + T(s.h) + "</h2>" : "") + paras(s.stem) + (s.code ? codeBlock(s.code) : "") + mock(s.mock) + '<ol class="scq">' + s.parts.map(function (p, pi) { return "<li><b>" + esc(L(U.parts)[pi]) + ".</b> " + R(p.q) + " <i>(" + num(p.m) + ")</i>" + (open ? '<div class="model">' + (Array.isArray(p.ans) ? p.ans.map(R).join(" ") : R(p.ans)) + "</div>" : "") + "</li>"; }).join("") + "</ol>";
        note = T(D.cqNote); break;
      case "act":
        h = '<p class="tag">' + T(D.actTag) + " · " + T(U.types[s.type]) + '</p><div class="sact"><span class="sic">' + I(TYPEIC[s.type] || "game") + "</span><div><h2>" + T(s.h || U.types[s.type]) + "</h2>" + (actText(s) ? '<p class="lead">' + R(actText(s)) + "</p>" : "") + "</div></div>" +
          '<div class="row"><button class="btn big sun" data-act="slOpen" data-st="' + x.st + '">' + I("play") + T(D.openAct) + '</button></div><p class="cap">' + T(D.actP) + "</p>"; break;
      case "sum": h = '<p class="tag">' + T(D.endTag) + "</p><h2>" + T(D.sumH) + "</h2>" + points(c.summary); break;
      case "disc": h = '<p class="tag">' + T(D.endTag) + "</p><h2>" + T(U.discuss) + "</h2>" + points(t.discuss, true); break;
      case "hw": h = '<p class="tag">' + T(D.endTag) + "</p><h2>" + T(U.homework) + "</h2>" + paras(t.homework, "lead") + '<div class="sart">' + ART.tuni("happy") + "</div>"; break;
    }
    if (s && s.tnote) note = (note ? note + "<br>" : "") + paras(s.tnote).replace(/<\/?p>/g, " ");
    var pct = Math.round(100 * (i + 1) / sl.length), last = i === sl.length - 1;
    return '<main class="slides k' + colOf(ctxOf(k)) + '"><div class="sl-top"><span>' + chFull(k) + " · " + T(c.title) + '</span><span class="sn">' + num(i + 1) + " / " + num(sl.length) + "</span></div>" +
      '<div class="sl-body" data-step="' + k + "/" + i + '"><div class="slide st-' + x.t + '">' + h + "</div></div>" +
      '<div class="sl-notes"><b>' + T(U.presNoteH) + "</b> " + (note || T(D.noNote)) + "</div>" +
      '<div class="sl-prog"><i style="width:' + pct + '%"></i></div>' +
      '<div class="presbar"><button class="btn ghost" data-nav="back"' + (i ? ' data-go="#/sl/' + k + "/" + (i - 1) + '"' : " disabled") + ">" + I("back") + '<span class="tl">' + T(U.back) + "</span></button>" +
      '<span class="pres-tools">' + (can ? '<button class="hbtn' + (open ? " on" : "") + '" data-act="slReveal" aria-pressed="' + open + '">' + I("eye") + "<span>" + T(open ? D.hideAns : D.showAns) + " <kbd>A</kbd></span></button>" : "") +
      '<button class="hbtn" data-act="presNotes">' + I("teacher") + "<span>" + T(U.presNotes) + ' <kbd>N</kbd></span></button><button class="hbtn" data-act="slFull">' + I("full") + "<span>" + T(D.full) + ' <kbd>F</kbd></span></button><button class="hbtn" data-act="slExit">' + I("x") + "<span>" + T(U.presExit) + " <kbd>Esc</kbd></span></button></span>" +
      (last ? '<button class="btn" data-go="#/t/' + k + '">' + I("check") + '<span class="tl">' + T(D.done) + "</span></button>" : '<button class="btn" data-nav="next" data-go="#/sl/' + k + "/" + (i + 1) + '"><span class="tl">' + T(U.next) + "</span>" + I("next") + "</button>") + "</div>" +
      '<div class="blankscr" data-act="presUnblank"><p>' + T(U.blankMsg) + "</p></div></main>";
  }
  // Teacher mode class page: a plain list of ready lessons, not the student level map.
  function deskListV(id) {
    var c = clsOf(id), pl = livePlan(id), col = colOf(id), D = U.desk;
    var rows = pl.map(function (x) {
      if (!x.live) return '<li class="drow soon"><span class="dn">' + num(x.n) + '</span><div><h3>' + T(x.t) + '</h3><p class="soonl">' + I("clock") + T(U.soon) + "</p></div></li>";
      var ch = chOf(x.k), n = counts(ch), sl = slidesOf(x.k).length;
      return '<li class="drow"><span class="dn">' + num(x.n) + "</span><div class=\"db\"><h3>" + T(x.t) + "</h3>" + (ch.blurb ? "<p>" + T(ch.blurb) + "</p>" : "") +
        '<p class="chips"><span>' + I("clock") + num(ch.mins) + " " + T(U.min) + "</span><span>" + esc(fill(D.nPer, {n: num(periods(ch.mins))})) + "</span><span>" + esc(fill(D.nSl, {n: num(sl)})) + "</span>" + (n.games + n.labs ? "<span>" + esc(fill(D.nAct, {n: num(n.games + n.labs + n.code)})) + "</span>" : "") + "</p></div>" +
        '<div class="dbtn"><button class="btn" data-go="#/t/' + x.k + '">' + I("teacher") + T(U.planH) + '</button><button class="btn sun" data-go="#/sl/' + x.k + '/0">' + I("full") + T(D.slides) + '</button><button class="btn ghost small" data-act="present" data-k="' + x.k + '">' + I("game") + T(D.steps) + '</button><button class="btn ghost small" data-go="#/ws/' + x.k + '">' + I("print") + T(U.worksheet) + "</button></div></li>";
    }).join("");
    return '<section class="chead k' + col + '"><div class="wrap chead-in"><div><button class="crumbb" data-go="#/">' + I("back") + T(U.allCls) + '</button><p class="tag">' + T(D.deskTag) + '</p><h1><span class="tnum">' + T(c.short) + "</span>" + T(c.t) + "</h1><p>" + T(D.deskP) + "</p>" + (c.book ? '<p class="cbook">' + I("book") + T(c.book) + "</p>" : "") + '</div><span class="chead-ic">' + I("teacher") + "</span></div></section>" +
      '<main class="band"><div class="wrap">' + (c.note ? '<p class="trnote">' + I("book") + "<span>" + R(c.note) + "</span></p>" : "") + '<ol class="chapters dlist">' + rows + "</ol></div></main>";
  }

  /* ---------- chapter screen ---------- */
  function steps(k) {
    var c = chOf(k), a = c.screens.slice();
    if (mode === "teacher") a.unshift({type: "_plan", id: "_plan"});
    return a;
  }
  function canNext(k, s) {
    if (mode === "teacher") return true;
    var a = ans(k, s.id);
    if (s.type === "choice") return a != null;
    if (s.type === "sort") return !!(a && a.done);
    if (s.type === "order") return !!(a && a.seq && a.seq.length === s.steps.length);
    if (s.type === "lab") return !s.gate || !!(a && a.done);
    if (s.type === "game") return s.gate === false || !!(a && a.done);
    return true;
  }

  /* ---------- render ---------- */
  var app = document.getElementById("app"), route = R0;
  function render() {
    cleanups.forEach(function (f) { try { f(); } catch (e) {} }); cleanups = [];
    route = parse();
    if (present && (route.v !== "ch" || mode !== "teacher")) stopPresent(true);
    if (present && route.v === "ch") { var st0 = steps(route.k); if (st0[Math.min(route.i, st0.length - 1)].type === "_plan") { nav("#/ch/" + route.k + "/1"); return; } }
    var root = document.documentElement;
    root.lang = lang;
    root.classList.toggle("big", !!big);
    root.classList.toggle("teach", mode === "teacher");
    root.classList.toggle("present", present);
    root.classList.remove("slmode");
    if (!present) root.classList.remove("notes", "blank");
    document.title = L(U.site);
    var top = '<header class="top noprint"><button class="brand" data-go="#/">' + ART.tuni("hi", "logo") + "<span>" + T(U.site) + '</span></button><div class="tools">' +
      '<div class="seg" role="group" aria-label="' + T(U.modeLabel) + '"><button class="hbtn' + (mode === "student" ? " on" : "") + '" data-act="mode" data-m="student" aria-pressed="' + (mode === "student") + '">' + I("student") + '<span class="tl">' + T(U.modeStudent) + '</span></button><button class="hbtn' + (mode === "teacher" ? " on" : "") + '" data-act="mode" data-m="teacher" aria-pressed="' + (mode === "teacher") + '">' + I("teacher") + '<span class="tl">' + T(U.modeTeacher) + "</span></button></div>" +
      (mode === "teacher" ? (route.v === "ch" ? '<button class="hbtn pres-go" data-act="present">' + I("full") + '<span class="tl">' + T(U.present) + "</span></button>" : "") : '<button class="hbtn" data-act="big" aria-pressed="' + big + '" title="' + T(U.bigText) + '">' + I("text") + '<span class="tl">' + T(U.bigText) + "</span></button>") +
      '<button class="hbtn reset" data-act="clear" title="' + T(U.clearData) + '" aria-label="' + T(U.clearData) + '">' + I("redo") + '<span class="tl">' + T(U.resetTop) + "</span></button>" +
      '<button class="hbtn" data-act="lang" lang="' + (lang === "bn" ? "en" : "bn") + '">' + I("globe") + "<span>" + T(U.lang) + "</span></button></div></header>";
    var body;
    if (route.v === "class") body = mode === "teacher" ? deskListV(route.c) : classV(route.c);
    else if (route.v === "ws") body = wsV(route.k);
    else if (route.v === "t") body = deskV(route.k);
    else if (route.v === "sl") {
      root.classList.add("present", "slmode");
      var sb0 = document.querySelector(".sl-body"), keep0 = sb0 && sb0.getAttribute("data-step") === route.k + "/" + route.i ? sb0.scrollTop : 0;
      app.innerHTML = slideV(route.k, route.i);
      var sb1 = document.querySelector(".sl-body"); if (sb1 && keep0) sb1.scrollTop = keep0;
      return;
    }
    else if (route.v === "ch") {
      var k = route.k, c = chOf(k), all = steps(k), cc = ctxOf(k), cn = numOf(k), col = colOf(cc);
      var i = Math.min(route.i, all.length - 1), s = all[i], off = mode === "teacher" ? 1 : 0;
      var A = (ANS[k] = ANS[k] || {});
      A._i = i; A._t = Date.now(); A._max = Math.max(A._max || 0, i - off); save();
      var pct = Math.round(100 * (i + 1) / all.length);
      var inner = s.type === "_plan" ? planV(c) + '<div class="row"><button class="btn" data-go="#/ch/' + k + '/1">' + T(U.startLesson) + I("next") + "</button></div>" : V[s.type](s, k);
      var navr = '<div class="navrow noprint">' + (i > 0 ? '<button class="btn ghost" data-go="#/ch/' + k + "/" + (i - 1) + '" data-nav="back">' + I("back") + T(U.back) + "</button>" : '<button class="btn ghost" data-go="#/c/' + cc + '" data-nav="back">' + I("back") + T(U.allCh) + "</button>") +
        (s.type === "end" || s.type === "_plan" ? "" : '<button class="btn" data-go="#/ch/' + k + "/" + (i + 1) + '" data-nav="next"' + (canNext(k, s) ? "" : " disabled") + ">" + T(U.next) + I("next") + "</button>") + "</div>";
      var map = all.map(function (x, j) {
        var t = x.type === "_plan" ? U.planH : (x.type === "mcq" ? U.mcqH : (x.type === "cq" ? (x.h || U.cqH) : (x.type === "end" ? U.chDone : x.h)));
        var open = mode === "teacher" || j - off <= (A._max || 0);
        return '<li class="' + (j === i ? "now " : "") + "t-" + x.type + '"><button' + (open ? ' data-go="#/ch/' + k + "/" + j + '"' : " disabled") + (j === i ? ' aria-current="step"' : "") + '><span class="dot">' + I(TYPEIC[x.type] || "book") + "</span><span>" + T(t || U.types[x.type]) + "</span></button></li>";
      }).join("");
      if (present) {
        var first = i <= off;
        body = '<main class="pres k' + col + '"><div class="pres-top"><span>' + T(clsOf(cc).t) + " · " + T(U.chapter) + " " + num(cn) + " · " + T(c.title) + '</span><span class="sn">' + num(i) + " / " + num(all.length - 1) + "</span></div>" +
          '<div class="pres-body" data-step="' + k + "/" + i + '"><div class="screen s-' + s.type + '">' + inner + "</div></div>" +
          '<div class="presbar"><button class="btn ghost" data-nav="back"' + (first ? " disabled" : ' data-go="#/ch/' + k + "/" + (i - 1) + '"') + ">" + I("back") + '<span class="tl">' + T(U.back) + "</span></button>" +
          '<span class="pres-tools"><button class="hbtn" data-act="presNotes">' + I("eye") + "<span>" + T(U.presNotes) + ' <kbd>N</kbd></span></button><button class="hbtn" data-act="presBlank">' + I("x") + "<span>" + T(U.presBlank) + ' <kbd>B</kbd></span></button><button class="hbtn" data-act="presExit">' + T(U.presExit) + " <kbd>Esc</kbd></button></span>" +
          (s.type === "end" ? "<span></span>" : '<button class="btn" data-nav="next" data-go="#/ch/' + k + "/" + (i + 1) + '">' + '<span class="tl">' + T(U.next) + "</span>" + I("next") + "</button>") + "</div>" +
          '<div class="blankscr" data-act="presUnblank"><p>' + T(U.blankMsg) + "</p></div></main>";
        var pb0 = document.querySelector(".pres-body"), keep = pb0 && pb0.getAttribute("data-step") === k + "/" + i ? pb0.scrollTop : 0;
        app.innerHTML = body;
        var pb1 = document.querySelector(".pres-body"); if (pb1 && keep) pb1.scrollTop = keep;
        afterRender();
        if (party) { party = false; ART.confetti(); }
        return;
      }
      body = '<main class="band chband k' + col + '"><div class="stage">' +
        '<aside class="side noprint"><p class="side-h">' + T(U.stepsH) + '</p><ol class="map">' + map + "</ol>" + (mode === "teacher" ? '<p class="hint">' + T(U.keysHint) + "</p>" : "") + "</aside>" +
        '<div class="main"><div class="crumb"><button class="crumbb" data-go="#/c/' + cc + '">' + I("back") + T(clsOf(cc).t) + " · " + T(U.chapter) + " " + num(cn) + '</button><span class="pill">' + ART.star() + num(stars(k)) + '</span></div>' +
        '<h1 class="chtitle">' + T(c.title) + "</h1>" +
        '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i><span class="walker" style="left:' + pct + '%">' + ART.tuni(pct === 100 ? "happy" : "hi") + "</span></div>" +
        '<div class="screen s-' + s.type + '"><p class="stype">' + I(TYPEIC[s.type] || "book") + T(U.types[s.type]) + '<span class="sn">' + num(i + 1) + " / " + num(all.length) + "</span></p>" + inner + "</div>" + navr + "</div></div></main>";
    } else body = homeV();
    app.innerHTML = top + body + footerV(route.v === "home");
    afterRender();
    if (party) { party = false; ART.confetti(); }
  }
  var TYPEIC = {lesson: "book", choice: "chat", sort: "sort", order: "steps", lab: "flask", game: "game", trace: "eye", code: "code", mcq: "quiz", cq: "pen", end: "trophy", _plan: "teacher"};

  function afterRender() {
    if (route.v !== "ch") return;
    var k = route.k, all = steps(k), s = all[Math.min(route.i, all.length - 1)];
    var lk = s.type === "lab" ? s.lab : s.type === "game" ? s.game : null;
    if (lk && LABS[lk] && LABS[lk].init) {
      var el = document.getElementById("lab");
      var c1 = LABS[lk].init(el, s, H, ans(k, s.id) || {}, function (v) { var was = (ans(k, s.id) || {}).done; setAns(k, s.id, v); if (v && v.done && !was) ART.confetti(); var b = document.querySelector('.navrow [data-go$="/' + (route.i + 1) + '"]'); if (b && canNext(k, s)) b.disabled = false; });
      if (c1) cleanups.push(c1);
    }
    if (s.type === "code") initCode(k, s);
  }

  /* ---------- code lab ---------- */
  function norm(x) { return String(x).replace(/\s+/g, " ").trim().toLowerCase(); }
  function errText(r) {
    if (r.timeout) return L(U.err.TIMEOUT);
    var e = r.err || "", name = (e.match(/^(\w+Error)/) || [])[1];
    if (/NO_INPUT_LEFT/.test(e)) return L(U.err.NO_INPUT_LEFT);
    if (e === "PY_UNAVAILABLE") return L(U.err.PY_UNAVAILABLE);
    var friendly = name && U.err[name] ? L(U.err[name]) : "";
    return (r.line ? L(U.errLine) + " " + num(r.line) + ": " : "") + e + (friendly ? "\n→ " + friendly : "");
  }
  function initCode(k, s) {
    var stat = document.getElementById("pystat"), ta = document.getElementById("code"), inp = document.getElementById("inputs");
    if (!PY) return;
    function show(st) {
      if (!stat) return;
      stat.className = "pystat " + st;
      stat.innerHTML = st === "loading" ? '<span class="spin" aria-hidden="true"></span> ' + T(U.pyLoading)
        : (st === "fail" ? T(U.pyFail) + ' <button class="btn ghost small" data-act="pyRetry">' + T(U.pyRetry) + "</button>" : (st === "ready" ? "✓ " + T(U.pyReady) : ""));
    }
    show(PY.state());
    cleanups.push(PY.on(show));
    PY.warm();
    function keep() { var a = ans(k, s.id) || {}; a.code = ta.value; if (inp) a.inputs = inp.value; setAns(k, s.id, a); }
    ta.addEventListener("input", keep);
    if (inp) inp.addEventListener("input", keep);
    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); var p = ta.selectionStart; ta.value = ta.value.slice(0, p) + "    " + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = p + 4; keep(); }
    });
  }
  function codeNow(k, s) {
    var ta = document.getElementById("code"), inp = document.getElementById("inputs");
    return {code: ta ? ta.value : "", inputs: inp ? inp.value.split("\n").filter(function (x, i, arr) { return x.length || i < arr.length - 1; }) : []};
  }
  function runCode(k, s) {
    var cur = codeNow(k, s), outp = document.querySelector("#outp pre");
    outp.textContent = L(U.pyRunning);
    PY.run(cur.code, cur.inputs).then(function (r) {
      var text = (r.out || "") + (r.ok ? "" : (r.out ? "\n" : "") + errText(r));
      var a = ans(k, s.id) || {}; a.code = cur.code; a.inputs = cur.inputs.join("\n"); a.out = text || L(U.noOutput); setAns(k, s.id, a);
      outp.textContent = a.out;
      outp.parentNode.classList.toggle("bad", !r.ok);
    });
  }
  function checkCode(k, s) {
    var cur = codeNow(k, s), res = document.getElementById("pyres");
    res.innerHTML = '<p class="hint">' + T(U.pyRunning) + "</p>";
    var missing = (s.must || []).filter(function (w) { return cur.code.indexOf(w) < 0; });
    var jobs = s.tests.map(function (t) { return function () { return PY.run(cur.code, t.in || []).then(function (r) { return {t: t, r: r}; }); }; });
    var out = [];
    jobs.reduce(function (p, f) { return p.then(function () { return f().then(function (x) { out.push(x); }); }); }, Promise.resolve()).then(function () {
      var allOk = !missing.length;
      var rows = out.map(function (x) {
        var got = norm(x.r.out), pos = 0, ok = x.r.ok;
        if (ok) x.t.want.forEach(function (w) { var j = got.indexOf(norm(w), pos); if (j < 0) ok = false; else pos = j + norm(w).length; });
        if (ok && x.t.not) x.t.not.forEach(function (w) { if (got.indexOf(norm(w)) >= 0) ok = false; });
        if (!ok) allOk = false;
        return '<li class="' + (ok ? "good" : "bad") + '"><b>' + (ok ? "✓" : "✕") + " " + T(U.testIn) + ":</b> " + (x.t.in && x.t.in.length ? x.t.in.map(function (v) { return "<code>" + esc(v) + "</code>"; }).join(", ") : "–") +
          '<span class="why">' + T(U.testWant) + ": " + x.t.want.map(function (w) { return "<code>" + esc(w) + "</code>"; }).join(" … ") + "</span>" +
          (ok ? "" : '<pre class="got">' + esc(T(U.testGot)) + ":\n" + esc((x.r.out || "") + (x.r.ok ? "" : "\n" + errText(x.r))) + "</pre>") + "</li>";
      }).join("");
      var html = cheer(allOk ? "good" : "bad", k + s.id + out.length + cur.code.length) + '<p class="' + (allOk ? "win" : "warn") + '">' + T(allOk ? U.testsPassed : U.testsFailed) + "</p>" +
        (missing.length ? '<p class="warn">' + T(U.needWord) + " " + missing.map(function (w) { return "<code>" + esc(w) + "</code>"; }).join(", ") + "</p>" : "") + '<ul class="review">' + rows + "</ul>";
      var a = ans(k, s.id) || {}; a.code = cur.code; a.res = html; if (allOk) { a.pass = true; party = true; } setAns(k, s.id, a);
      render();
    });
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var g = e.target.closest("[data-go]");
    if (g && !g.disabled) { e.preventDefault(); nav(g.getAttribute("data-go")); window.scrollTo(0, 0); return; }
    var b = e.target.closest("[data-act]");
    if (!b || b.disabled) return;
    var act = b.getAttribute("data-act"), i = +b.getAttribute("data-i");
    var k = route.k, all = route.v === "ch" ? steps(k) : null, s = all ? all[Math.min(route.i, all.length - 1)] : null;
    var a;
    switch (act) {
      case "lang": lang = lang === "bn" ? "en" : "bn"; save(); render(); return;
      case "big": big = !big; save(); render(); return;
      case "mode": mode = b.getAttribute("data-m") === "teacher" ? "teacher" : "student"; reveal = {}; save();
        if (route.v === "ch") { var shift = mode === "teacher" ? 1 : -1; nav("#/ch/" + k + "/" + Math.max(0, route.i + shift)); } else render(); return;
      case "print": window.print(); return;
      case "teachOn": mode = "teacher"; reveal = {}; save(); render(); toClasses(); return;
      case "toClasses": toClasses(); return;
      case "track": track = b.getAttribute("data-t"); save(); render(); toClasses(); return;
      case "present": startPresent(b.getAttribute("data-k")); return;
      case "presExit": leavePresent(); return;
      case "slReveal": reveal["sl" + route.k + "/" + route.i] = !reveal["sl" + route.k + "/" + route.i]; render(); return;
      case "slFull": slFull(); return;
      case "slExit": slExit(); return;
      case "slOpen": presBack = "#/sl/" + route.k + "/" + route.i; present = true; reveal = {}; nav("#/ch/" + route.k + "/" + b.getAttribute("data-st")); window.scrollTo(0, 0); return;
      case "presNotes": document.documentElement.classList.toggle("notes"); return;
      case "presBlank": document.documentElement.classList.add("blank"); return;
      case "presUnblank": document.documentElement.classList.remove("blank"); return;
      case "clear": if (b.getAttribute("data-sure")) { ANS = {}; DONE = {}; save(); render(); } else { b.setAttribute("data-sure", "1"); b.innerHTML = I("redo") + "<span>" + T(U.resetSure) + "</span>"; b.setAttribute("aria-label", L(U.clearSure)); b.title = L(U.clearSure); b.classList.add("danger");
        setTimeout(function () { if (b.isConnected && b.getAttribute("data-sure")) { b.removeAttribute("data-sure"); b.innerHTML = I("redo") + '<span class="tl">' + T(U.resetTop) + "</span>"; b.setAttribute("aria-label", L(U.clearData)); b.title = L(U.clearData); b.classList.remove("danger"); } }, 5000); } return;
      case "reveal": reveal[k + s.id] = !reveal[k + s.id]; render(); return;
      case "opt": setAns(k, s.id, i); if (s.opts[i].s >= 2) party = true; render(); return;
      case "optReset": delete ANS[k][s.id]; save(); render(); return;
      case "sortPick": a = ans(k, s.id) || {pick: {}, done: false}; a.pick[i] = +b.getAttribute("data-b"); setAns(k, s.id, a); render(); return;
      case "sortDone": a = ans(k, s.id); a.done = true; setAns(k, s.id, a); if (s.items.every(function (it, j) { return a.pick[j] === it.b; })) party = true; render(); return;
      case "sortReset": setAns(k, s.id, {pick: {}, done: false}); render(); return;
      case "ordPick":
        a = ans(k, s.id) || {seq: [], miss: 0};
        if (i === a.seq.length) { a.seq.push(i); setAns(k, s.id, a); if (a.seq.length === s.steps.length) party = true; render(); }
        else { a.miss++; setAns(k, s.id, a); var er = document.getElementById("orderr"); if (er) { er.hidden = false; b.classList.add("shake"); setTimeout(function () { b.classList.remove("shake"); }, 400); } }
        return;
      case "ordReset": setAns(k, s.id, {seq: [], miss: 0}); render(); return;
      case "trNext": case "trPrev": a = ans(k, s.id) || {i: 0}; a.i = Math.max(0, Math.min(s.steps.length - 1, a.i + (act === "trNext" ? 1 : -1))); setAns(k, s.id, a); render(); return;
      case "mcq": a = ans(k, s.id) || {}; a[+b.getAttribute("data-q")] = +b.getAttribute("data-o"); setAns(k, s.id, a); if (s.qs[+b.getAttribute("data-q")].a === +b.getAttribute("data-o")) party = true;
        var y = window.scrollY; render(); window.scrollTo(0, y); return;
      case "mcqReset": setAns(k, s.id, {}); render(); return;
      case "cqOpen": a = ans(k, s.id) || {txt: {}, open: {}, self: {}}; a.open[i] = true; setAns(k, s.id, a); render(); return;
      case "cqSelf": a = ans(k, s.id) || {txt: {}, open: {}, self: {}}; a.self = a.self || {}; a.self[i] = +b.getAttribute("data-v"); setAns(k, s.id, a); render(); return;
      case "pyRun": runCode(k, s); return;
      case "pyCheck": checkCode(k, s); return;
      case "pyHint": a = ans(k, s.id) || {}; a.hint = true; setAns(k, s.id, a); render(); return;
      case "pySol": a = ans(k, s.id) || {}; a.sol = true; setAns(k, s.id, a); render(); return;
      case "pyReset": a = ans(k, s.id) || {}; a.code = s.starter || ""; a.inputs = (s.inputs || []).join("\n"); a.out = ""; a.res = ""; setAns(k, s.id, a); render(); return;
      case "pyRetry": if (PY) PY.retry(); return;
    }
  });
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (t.classList && t.classList.contains("cqa")) {
      var k = route.k, s = steps(k)[route.i];
      var a = ans(k, s.id) || {txt: {}, open: {}, self: {}}; a.txt = a.txt || {}; a.txt[t.getAttribute("data-i")] = t.value; setAns(k, s.id, a);
    }
  });
  window.addEventListener("hashchange", function () { render(); });
  function toClasses() { var el = document.getElementById("classes"); if (el && el.scrollIntoView) el.scrollIntoView({behavior: "smooth", block: "start"}); }
  /* focus mode: one step fills the screen, for a projector */
  function startPresent(k) {
    present = true; reveal = {};
    var root = document.documentElement;
    root.classList.remove("notes", "blank");
    if (root.requestFullscreen && !document.fullscreenElement) root.requestFullscreen().then(function () { presFs = true; }).catch(function () {});
    if (k) nav("#/ch/" + k + "/1"); else render();
    window.scrollTo(0, 0);
  }
  function leavePresent() {
    var back = presBack; presBack = "";
    if (back) { present = false; document.documentElement.classList.remove("notes", "blank"); nav(back); } else { stopPresent(); render(); }
  }
  function slFull() {
    var root = document.documentElement;
    if (document.fullscreenElement) { if (document.exitFullscreen) document.exitFullscreen().catch(function () {}); }
    else if (root.requestFullscreen) root.requestFullscreen().catch(function () {});
  }
  function slExit() {
    var k = route.k; presBack = "";
    document.documentElement.classList.remove("present", "slmode", "notes", "blank");
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
    nav("#/t/" + k);
  }
  function stopPresent(quiet) {
    present = false; presFs = false;
    document.documentElement.classList.remove("present", "notes", "blank");
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
  }
  document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement && present && presFs) { stopPresent(); render(); } });
  document.addEventListener("keydown", function (e) {
    if (route.v === "sl" && !e.altKey && !e.ctrlKey && !e.metaKey) { slKey(e); return; }
    if (route.v !== "ch" || e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target, tag = (t && t.tagName) || "";
    if (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT" || (t && t.isContentEditable)) return;
    var root = document.documentElement;
    if (present) {
      if (root.classList.contains("blank")) { e.preventDefault(); root.classList.remove("blank"); return; }
      var key = e.key.toLowerCase();
      if (key === "escape") { e.preventDefault(); leavePresent(); return; }
      if (key === "n") { e.preventDefault(); root.classList.toggle("notes"); return; }
      if (key === "b" || key === ".") { e.preventDefault(); root.classList.add("blank"); return; }
      if (key === "a") { var rv = document.querySelector('[data-act="reveal"]'); if (rv) { e.preventDefault(); rv.click(); } return; }
    }
    var dir = (e.key === "ArrowRight" || e.key === "PageDown" || (present && e.key === " " && tag !== "BUTTON")) ? "next" : ((e.key === "ArrowLeft" || e.key === "PageUp") ? "back" : "");
    if (!dir) return;
    var b = document.querySelector('[data-nav="' + dir + '"]');
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  });

  function slKey(e) {
    var t = e.target, tag = (t && t.tagName) || "", root = document.documentElement, key = e.key.toLowerCase();
    if (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT") return;
    if (root.classList.contains("blank")) { e.preventDefault(); root.classList.remove("blank"); return; }
    if (key === "escape") { e.preventDefault(); slExit(); return; }
    if (key === "n") { e.preventDefault(); root.classList.toggle("notes"); return; }
    if (key === "b" || key === ".") { e.preventDefault(); root.classList.add("blank"); return; }
    if (key === "f") { e.preventDefault(); slFull(); return; }
    if (key === "a") { var rv = document.querySelector('[data-act="slReveal"]'); if (rv) { e.preventDefault(); rv.click(); } return; }
    var dir = (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && tag !== "BUTTON")) ? "next" : ((e.key === "ArrowLeft" || e.key === "PageUp") ? "back" : "");
    var b = dir && document.querySelector('[data-nav="' + dir + '"]');
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  }

  /* ---------- offline ---------- */
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }

  window.ICT_APP = {render: render, steps: steps, stats: chStats};
  render();
})();
