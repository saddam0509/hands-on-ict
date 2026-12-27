/* Game screens. Each game plugs into the same slot as a lab: html(screen, H, saved) and init(el, screen, H, saved, save) -> cleanup.
   A game calls save({..., done: true}) once it is won, which unlocks Next and earns a star.
   robot: block-coding puzzles on a grid.  match: flip-and-match pairs.  race: quick true/false with hearts.  catch: tap the falling items that fit. */
(function () {
  "use strict";
  function b(bn, en) { return {bn: bn, en: en}; }
  var LABS = window.ICT_LABS = window.ICT_LABS || {};

  var W = {
    level: b("লেভেল", "Level"), of: b("এর", "of"),
    run: b("চালাও", "Run"), undo: b("একটা মোছো", "Undo"), clear: b("সব মোছো", "Clear"),
    fwd: b("এগোও", "Forward"), left: b("বাঁয়ে ঘোরো", "Turn left"), right: b("ডানে ঘোরো", "Turn right"),
    loop: b("বার করো", "times"), loopStart: b("লুপ শুরু", "Start loop"), loopEnd: b("লুপ শেষ", "End loop"),
    prog: b("তোমার প্রোগ্রাম", "Your program"), empty: b("নিচের ব্লকে চাপ দিয়ে প্রোগ্রাম বানাও", "Tap the blocks below to build a program"),
    blocks: b("ব্লক", "blocks"), maxed: b("আর ব্লক নেওয়া যাবে না। লুপ দিয়ে ছোট করা যায় কি?", "No more blocks allowed. Can a loop make it shorter?"),
    bump: b("ধাক্কা! সামনে বাধা বা দেয়াল। প্রোগ্রামটা একটু বদলে আবার চালাও।", "Bump! Something is in the way. Change the program and run it again."),
    short: b("রোবট থেমে গেল, কিন্তু পতাকায় পৌঁছায়নি। আরও ব্লক লাগবে।", "The robot stopped before the flag. It needs more blocks."),
    badLoop: b("প্রতিটা \"লুপ শুরু\"-র পরে একটা \"লুপ শেষ\" লাগবে।", "Every \"Start loop\" needs an \"End loop\" after it."),
    lvWin: b("দারুণ! রোবট পৌঁছে গেছে।", "Brilliant! The robot made it."),
    next: b("পরের লেভেল", "Next level"), again: b("আবার খেলো", "Play again"),
    allWin: b("সবগুলো লেভেল শেষ! তুমি এখন খুদে প্রোগ্রামার।", "Every level done! You're a young programmer now."),
    tapLoop: b("লুপ ব্লকে চাপ দিলে কতবার ঘুরবে তা বদলায়।", "Tap a loop block to change how many times it repeats."),
    moves: b("চাল", "moves"), pairsDone: b("সব জোড়া মিলেছে!", "All pairs matched!"),
    yes: b("ঠিক", "True"), no: b("ভুল", "False"), timeUp: b("সময় শেষ!", "Time's up!"),
    right: b("ঠিক ধরেছ!", "Correct!"), wrong: b("উঁহু!", "Not quite!"), nextQ: b("পরেরটা", "Next"),
    score: b("পয়েন্ট", "points"), lost: b("সব হার্ট শেষ। আরেকবার চেষ্টা করো, এবার আরও ভালো হবে!", "Out of hearts. Try again, it'll go better this time!"),
    raceWin: b("রেস শেষ!", "Race finished!"), sec: b("সেকেন্ড", "sec"),
    start: b("শুরু করো", "Start"), catchGoal: b("শুধু এগুলো ধরো:", "Catch only:"), caught: b("ধরেছ", "caught"),
    catchWin: b("দারুণ ধরেছ! যেগুলো ঠিক ছিল:", "Great catching! The right ones were:"),
    oops: b("ওটা এই দলের না!", "That one doesn't belong!")
  };
  function T(H, x) { return H.T(x); }
  // Same order on every redraw: a small seeded shuffle.
  function shuffle(a, seed) {
    var r = a.slice(), h = 0, s = String(seed);
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    for (var j = r.length - 1; j > 0; j--) { h = (h * 1103515245 + 12345) >>> 0; var k = h % (j + 1), t = r[j]; r[j] = r[k]; r[k] = t; }
    return r;
  }
  function hearts(n, max) { var o = ""; for (var i = 0; i < max; i++) o += '<span class="hrt' + (i < n ? "" : " gone") + '">' + (i < n ? "❤️" : "🤍") + "</span>"; return '<span class="hearts" aria-label="' + n + '">' + o + "</span>"; }

  /* ================= Robot: block coding on a grid ================= */
  var DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]], ARROW = ["⬆", "➡", "⬇", "⬅"];
  function parseMap(lv) {
    var m = {w: lv.map[0].length, h: lv.map.length, rock: {}, x: 0, y: 0, gx: 0, gy: 0, d: lv.dir || 1};
    lv.map.forEach(function (row, y) { row.split("").forEach(function (c, x) {
      if (c === "#") m.rock[x + "," + y] = 1;
      if (c === "S") { m.x = x; m.y = y; }
      if (c === "G") { m.gx = x; m.gy = y; }
    }); });
    return m;
  }
  function expand(prog) {
    var out = [], stack = [[]];
    for (var i = 0; i < prog.length; i++) {
      var t = prog[i];
      if (t.k === "L") stack.push([]);
      else if (t.k === "E") {
        if (stack.length < 2) return null;
        var body = stack.pop(), loopTok = null;
        // find the loop's count: walk back to the matching start
        var depth = 0;
        for (var j = i - 1; j >= 0; j--) { if (prog[j].k === "E") depth++; else if (prog[j].k === "L") { if (depth === 0) { loopTok = prog[j]; break; } depth--; } }
        for (var r = 0; r < loopTok.n; r++) stack[stack.length - 1].push.apply(stack[stack.length - 1], body);
      } else stack[stack.length - 1].push(t.k);
    }
    return stack.length === 1 ? stack[0] : null;
  }
  function used(prog) { return prog.filter(function (t) { return t.k !== "E"; }).length; }
  function robotView(H, s, st) {
    var lv = s.levels[st.lv], m = parseMap(lv), pos = st.pos || {x: m.x, y: m.y, d: m.d};
    var cells = "";
    for (var y = 0; y < m.h; y++) for (var x = 0; x < m.w; x++) {
      var here = pos.x === x && pos.y === y, isG = m.gx === x && m.gy === y, rock = m.rock[x + "," + y];
      cells += '<div class="rc' + (rock ? " rock" : "") + (isG ? " goal" : "") + (here ? " bot" + (st.bump ? " bump" : "") : "") + '">' +
        (rock ? "<span>" + (s.rock || "🌳") + "</span>" : "") + (isG && !here ? "<span>" + (s.goal || "🏁") + "</span>" : "") +
        (here ? '<span class="rb">🤖<i class="rd">' + ARROW[pos.d] + "</i></span>" : "") + "</div>";
    }
    var n = used(st.prog), full = lv.max && n >= lv.max, busy = st.busy;
    var tok = function (t, i) {
      if (t.k === "L") return '<button class="blk bl-loop" data-g="cyc" data-i="' + i + '"' + (busy ? " disabled" : "") + ">🔁 " + H.num(t.n) + " " + T(H, W.loop) + "</button>";
      if (t.k === "E") return '<span class="blk bl-end">⤴ ' + T(H, W.loopEnd) + "</span>";
      return '<span class="blk bl-' + t.k + '">' + ({f: "⬆ " + T(H, W.fwd), l: "↺ " + T(H, W.left), r: "↻ " + T(H, W.right)})[t.k] + "</span>";
    };
    var last = st.lv >= s.levels.length - 1;
    return (s.how ? '<p class="ghow">' + T(H, s.how) + "</p>" : "") +
      '<div class="gbar"><span class="gpill">' + T(H, W.level) + " " + H.num(st.lv + 1) + " / " + H.num(s.levels.length) + "</span>" +
      (lv.max ? '<span class="gpill soft">' + H.num(n) + " / " + H.num(lv.max) + " " + T(H, W.blocks) + "</span>" : "") + "</div>" +
      (lv.hint ? '<p class="ghint">💡 ' + T(H, lv.hint) + "</p>" : "") +
      '<div class="rgrid" style="--w:' + m.w + '">' + cells + "</div>" +
      '<div class="rprog" aria-label="' + T(H, W.prog) + '"><span class="rl">' + T(H, W.prog) + "</span>" + (st.prog.length ? st.prog.map(tok).join("") : '<span class="gsoft">' + T(H, W.empty) + "</span>") + "</div>" +
      (st.won ? "" : '<div class="rpal">' +
        '<button class="blk bl-f" data-g="add" data-k="f"' + (full || busy ? " disabled" : "") + ">⬆ " + T(H, W.fwd) + "</button>" +
        '<button class="blk bl-l" data-g="add" data-k="l"' + (full || busy ? " disabled" : "") + ">↺ " + T(H, W.left) + "</button>" +
        '<button class="blk bl-r" data-g="add" data-k="r"' + (full || busy ? " disabled" : "") + ">↻ " + T(H, W.right) + "</button>" +
        (lv.loop ? '<button class="blk bl-loop" data-g="add" data-k="L"' + (full || busy ? " disabled" : "") + ">🔁 " + T(H, W.loopStart) + '</button><button class="blk bl-end" data-g="add" data-k="E"' + (busy ? " disabled" : "") + ">⤴ " + T(H, W.loopEnd) + "</button>" : "") +
        "</div>" +
        '<div class="row"><button class="btn gbig" data-g="run"' + (busy || !st.prog.length ? " disabled" : "") + ">▶ " + T(H, W.run) + '</button><button class="btn ghost small" data-g="undo"' + (busy || !st.prog.length ? " disabled" : "") + ">" + T(H, W.undo) + '</button><button class="btn ghost small" data-g="clr"' + (busy || !st.prog.length ? " disabled" : "") + ">" + T(H, W.clear) + "</button></div>") +
      (lv.loop && !st.won ? '<p class="gsoft">' + T(H, W.tapLoop) + "</p>" : "") +
      (full && !st.won ? '<p class="gmsg mid">' + T(H, W.maxed) + "</p>" : "") +
      (st.msg ? '<p class="gmsg ' + (st.won ? "good" : "bad") + '">' + T(H, st.msg) + "</p>" : "") +
      (st.won ? '<div class="row">' + (last ? '<p class="gwin">🏆 ' + T(H, W.allWin) + "</p>" : '<button class="btn gbig" data-g="next">' + T(H, W.next) + " ▶</button>") + (last ? '<button class="btn ghost small" data-g="restart">' + T(H, W.again) + "</button>" : "") + "</div>" : "");
  }
  function robotState(s, saved) { var lv = saved && saved.lv != null ? Math.min(saved.lv, s.levels.length - 1) : 0; var all = saved && saved.done && lv >= s.levels.length - 1; return {lv: lv, prog: [], won: !!all, msg: all ? W.allWin : null}; }
  LABS.robot = {
    html: function (s, H, saved) { return '<div class="gbox robot">' + robotView(H, s, robotState(s, saved)) + "</div>"; },
    init: function (el, s, H, saved, save) {
      var st = robotState(s, saved), timer = null, box = el.querySelector(".gbox");
      function draw() { box.innerHTML = robotView(H, s, st); }
      function run() {
        var moves = expand(st.prog);
        if (!moves) { st.msg = W.badLoop; draw(); return; }
        var lv = s.levels[st.lv], m = parseMap(lv), p = {x: m.x, y: m.y, d: m.d}, i = 0;
        st.busy = true; st.msg = null; st.bump = false; st.pos = {x: p.x, y: p.y, d: p.d}; draw();
        (function step() {
          if (i >= moves.length) { st.busy = false; st.msg = W.short; draw(); return; }
          var mv = moves[i++];
          if (mv === "l") p.d = (p.d + 3) % 4;
          else if (mv === "r") p.d = (p.d + 1) % 4;
          else {
            var nx = p.x + DIRS[p.d][0], ny = p.y + DIRS[p.d][1];
            if (nx < 0 || ny < 0 || nx >= m.w || ny >= m.h || m.rock[nx + "," + ny]) { st.busy = false; st.bump = true; st.msg = W.bump; st.pos = {x: p.x, y: p.y, d: p.d}; draw(); return; }
            p.x = nx; p.y = ny;
          }
          st.pos = {x: p.x, y: p.y, d: p.d};
          if (p.x === m.gx && p.y === m.gy) {
            st.busy = false; st.won = true; var last = st.lv >= s.levels.length - 1;
            st.msg = last ? null : W.lvWin; draw();
            save({lv: last ? st.lv : st.lv + 1, done: last});
            return;
          }
          draw(); timer = setTimeout(step, window.ICT_FAST ? 0 : 360);
        })();
      }
      function click(e) {
        var t = e.target.closest("[data-g]"); if (!t || t.disabled) return;
        var g = t.getAttribute("data-g"), lv = s.levels[st.lv];
        if (st.busy) return;
        if (g === "add") { var k = t.getAttribute("data-k"); if (k !== "E" && lv.max && used(st.prog) >= lv.max) return; st.prog.push(k === "L" ? {k: "L", n: 2} : {k: k}); st.msg = null; st.pos = null; st.bump = false; }
        if (g === "cyc") { var tk = st.prog[+t.getAttribute("data-i")]; tk.n = tk.n >= 9 ? 2 : tk.n + 1; }
        if (g === "undo") { st.prog.pop(); st.msg = null; st.pos = null; st.bump = false; }
        if (g === "clr") { st.prog = []; st.msg = null; st.pos = null; st.bump = false; }
        if (g === "run") { run(); return; }
        if (g === "next") { st = {lv: st.lv + 1, prog: [], won: false, msg: null}; }
        if (g === "restart") { st = {lv: 0, prog: [], won: false, msg: null}; }
        draw();
      }
      el.addEventListener("click", click);
      draw();
      return function () { clearTimeout(timer); el.removeEventListener("click", click); };
    }
  };

  /* ================= Match: flip cards to find the pairs ================= */
  function matchCards(s) { var c = []; s.pairs.forEach(function (p, i) { c.push({p: i, t: p[0], a: 1}); c.push({p: i, t: p[1], a: 0}); }); return shuffle(c, s.id + "m"); }
  function matchView(H, s, st) {
    var cards = matchCards(s), all = st.got.length === s.pairs.length;
    return (s.how ? '<p class="ghow">' + T(H, s.how) + "</p>" : "") +
      '<div class="gbar"><span class="gpill">' + H.num(st.got.length) + " / " + H.num(s.pairs.length) + '</span><span class="gpill soft">' + H.num(st.moves) + " " + T(H, W.moves) + "</span></div>" +
      '<div class="mgrid">' + cards.map(function (c, i) {
        var open = st.open.indexOf(i) >= 0, got = st.got.indexOf(c.p) >= 0;
        return '<button class="mcard' + (open || got ? " up" : "") + (got ? " got" : "") + (c.a ? " ka" : " kb") + '" data-g="flip" data-i="' + i + '" data-p="' + c.p + '"' + (got ? " disabled" : "") + ' aria-label="' + (open || got ? H.esc(T(H, c.t)) : "?") + '">' +
          '<span class="mback">?</span><span class="mface">' + T(H, c.t) + "</span></button>";
      }).join("") + "</div>" +
      (all ? '<p class="gwin">🎉 ' + T(H, W.pairsDone) + " " + H.num(st.moves) + " " + T(H, W.moves) + '</p><div class="row"><button class="btn ghost small" data-g="again">' + T(H, W.again) + "</button></div>" : "");
  }
  LABS.match = {
    html: function (s, H, saved) { var done = saved && saved.done; return '<div class="gbox match">' + matchView(H, s, {open: [], got: done ? s.pairs.map(function (p, i) { return i; }) : [], moves: done ? saved.moves || 0 : 0}) + "</div>"; },
    init: function (el, s, H, saved, save) {
      var done = saved && saved.done, cards = matchCards(s), timer = null, box = el.querySelector(".gbox");
      var st = {open: [], got: done ? s.pairs.map(function (p, i) { return i; }) : [], moves: done ? saved.moves || 0 : 0};
      function draw() { box.innerHTML = matchView(H, s, st); }
      function click(e) {
        var t = e.target.closest("[data-g]"); if (!t || t.disabled) return;
        if (t.getAttribute("data-g") === "again") { st = {open: [], got: [], moves: 0}; draw(); return; }
        var i = +t.getAttribute("data-i");
        if (st.open.length >= 2 || st.open.indexOf(i) >= 0) return;
        st.open.push(i); draw();
        if (st.open.length === 2) {
          st.moves++;
          var a = cards[st.open[0]], c = cards[st.open[1]];
          if (a.p === c.p) { st.got.push(a.p); st.open = []; draw(); if (st.got.length === s.pairs.length) save({done: true, moves: st.moves}); }
          else timer = setTimeout(function () { st.open = []; draw(); }, 950);
        }
      }
      el.addEventListener("click", click);
      return function () { clearTimeout(timer); el.removeEventListener("click", click); };
    }
  };

  /* ================= Race: quick true or false, three hearts ================= */
  var MAXH = 3;
  function raceView(H, s, st) {
    var q = s.qs[st.i], timed = st.secs > 0;
    if (st.over) {
      var won = st.h > 0;
      return '<div class="gbar"><span class="gpill">' + H.num(st.pts) + " " + T(H, W.score) + "</span>" + hearts(st.h, MAXH) + "</div>" +
        (won ? '<p class="gwin">🏁 ' + T(H, W.raceWin) + " " + H.num(st.pts) + " / " + H.num(s.qs.length) + "</p>" : '<p class="gmsg bad">' + T(H, W.lost) + "</p>") +
        '<div class="row"><button class="btn ' + (won ? "ghost small" : "gbig") + '" data-g="again">' + T(H, W.again) + "</button></div>";
    }
    if (!st.go) return (s.how ? '<p class="ghow">' + T(H, s.how) + "</p>" : "") + '<div class="gbar">' + hearts(st.h, MAXH) + '<span class="gpill soft">' + H.num(s.qs.length) + "</span></div>" + '<div class="row"><button class="btn gbig" data-g="go">▶ ' + T(H, W.start) + "</button></div>";
    return '<div class="gbar"><span class="gpill">' + H.num(st.i + 1) + " / " + H.num(s.qs.length) + "</span>" + hearts(st.h, MAXH) + '<span class="gpill soft">' + H.num(st.pts) + " " + T(H, W.score) + "</span></div>" +
      (timed ? '<div class="rtime"><i style="width:' + Math.max(0, 100 * st.left / st.secs) + '%"></i></div>' : "") +
      '<div class="rq">' + T(H, q.t) + "</div>" +
      (st.fb == null ? '<div class="rbtns"><button class="btn rt" data-g="ans" data-v="1">✔ ' + T(H, W.yes) + '</button><button class="btn rf" data-g="ans" data-v="0">✘ ' + T(H, W.no) + "</button></div>" :
        '<p class="gmsg ' + (st.fb ? "good" : "bad") + '"><b>' + T(H, st.fb ? W.right : (st.late ? W.timeUp : W.wrong)) + "</b> " + (q.why ? T(H, q.why) : "") + '</p><div class="row"><button class="btn gbig" data-g="nx">' + T(H, W.nextQ) + " ▶</button></div>");
  }
  LABS.race = {
    html: function (s, H, saved) { return '<div class="gbox race">' + raceView(H, s, {i: 0, h: MAXH, pts: 0, secs: 0, go: false}) + "</div>"; },
    init: function (el, s, H, saved, save) {
      var box = el.querySelector(".gbox"), tick = null;
      var secs = H.mode && H.mode() === "teacher" ? 0 : (s.secs || 12);
      var st = {i: 0, h: MAXH, pts: 0, secs: secs, left: secs, go: false};
      function draw() { box.innerHTML = raceView(H, s, st); }
      function stop() { clearInterval(tick); tick = null; }
      function startQ() {
        st.fb = null; st.late = false; st.left = secs; draw(); stop();
        if (secs) tick = setInterval(function () { st.left -= 0.25; if (st.left <= 0) { stop(); answer(null); } else { var bar = box.querySelector(".rtime i"); if (bar) bar.style.width = (100 * st.left / secs) + "%"; } }, 250);
      }
      function answer(v) {
        stop(); var q = s.qs[st.i], ok = v != null && (v === 1) === !!q.a;
        st.fb = ok; st.late = v == null; if (ok) st.pts++; else st.h--;
        draw();
      }
      function click(e) {
        var t = e.target.closest("[data-g]"); if (!t || t.disabled) return;
        var g = t.getAttribute("data-g");
        if (g === "go") { st.go = true; startQ(); }
        if (g === "ans" && st.fb == null) answer(+t.getAttribute("data-v"));
        if (g === "nx") {
          if (st.h <= 0 || st.i >= s.qs.length - 1) { st.over = true; draw(); if (st.h > 0) save({done: true, pts: st.pts}); return; }
          st.i++; startQ();
        }
        if (g === "again") { st = {i: 0, h: MAXH, pts: 0, secs: secs, left: secs, go: true}; startQ(); }
      }
      el.addEventListener("click", click);
      return function () { stop(); el.removeEventListener("click", click); };
    }
  };

  /* ================= Catch: tap the falling items that belong ================= */
  function catchHead(H, s, st) {
    return '<div class="gbar"><span class="gpill">' + H.num(st.n) + " / " + H.num(s.need || 6) + " " + T(H, W.caught) + "</span>" + hearts(st.h, MAXH) + "</div>" +
      '<p class="ctarget">' + T(H, W.catchGoal) + " <b>" + T(H, s.target) + "</b></p>";
  }
  function catchEnd(H, s, st) {
    if (st.n >= (s.need || 6)) return '<p class="gwin">🎉 ' + T(H, W.catchWin) + "</p>" + '<p class="cgood">' + s.items.filter(function (x) { return x.ok; }).map(function (x) { return "<span>" + T(H, x.t) + "</span>"; }).join("") + "</p>" + '<div class="row"><button class="btn ghost small" data-g="go">' + T(H, W.again) + "</button></div>";
    return '<p class="gmsg bad">' + T(H, W.lost) + '</p><div class="row"><button class="btn gbig" data-g="go">' + T(H, W.again) + "</button></div>";
  }
  LABS.catch = {
    html: function (s, H, saved) {
      return '<div class="gbox catch">' + (s.how ? '<p class="ghow">' + T(H, s.how) + "</p>" : "") + '<div class="chead">' + catchHead(H, s, {n: 0, h: MAXH}) + '</div><div class="cfield"><div class="cstart"><button class="btn gbig" data-g="go">▶ ' + T(H, W.start) + '</button></div></div><div class="cend"></div></div>';
    },
    init: function (el, s, H, saved, save) {
      var head = el.querySelector(".chead"), field = el.querySelector(".cfield"), end = el.querySelector(".cend");
      var slow = H.mode && H.mode() === "teacher", spawnT = null, st = null, seq = [], si = 0, uid = 0;
      function drawHead() { head.innerHTML = catchHead(H, s, st || {n: 0, h: MAXH}); }
      function finish() { clearInterval(spawnT); spawnT = null; field.querySelectorAll(".fall").forEach(function (x) { x.remove(); }); st.over = true; end.innerHTML = catchEnd(H, s, st); if (st.n >= (s.need || 6)) save({done: true}); }
      function spawn() {
        if (si >= seq.length) { seq = shuffle(s.items, s.id + (uid++)); si = 0; }
        var it = seq[si++], bt = document.createElement("button");
        bt.className = "fall"; bt.type = "button"; bt.setAttribute("data-g", "hit"); bt.setAttribute("data-ok", it.ok ? "1" : "0");
        bt.style.left = (6 + Math.floor(Math.random() * 64)) + "%";
        bt.style.animationDuration = (slow ? 7 : 4.6) + "s";
        bt.innerHTML = T(H, it.t);
        bt.addEventListener("animationend", function () { bt.remove(); });
        field.appendChild(bt);
      }
      function go() {
        st = {n: 0, h: MAXH}; end.innerHTML = ""; drawHead(); seq = shuffle(s.items, s.id); si = 0;
        field.innerHTML = ""; spawn(); clearInterval(spawnT); spawnT = setInterval(spawn, window.ICT_FAST ? 5 : (slow ? 1700 : 1150));
      }
      function click(e) {
        var t = e.target.closest("[data-g]"); if (!t) return;
        var g = t.getAttribute("data-g");
        if (g === "go") { go(); return; }
        if (g === "hit" && st && !st.over && !t.classList.contains("hitd")) {
          t.classList.add("hitd");
          if (t.getAttribute("data-ok") === "1") { st.n++; t.classList.add("yes"); }
          else { st.h--; t.classList.add("no"); t.insertAdjacentHTML("beforeend", "<small>" + T(H, W.oops) + "</small>"); }
          setTimeout(function () { t.remove(); }, 450);
          drawHead();
          if (st.n >= (s.need || 6) || st.h <= 0) finish();
        }
      }
      el.addEventListener("click", click);
      return function () { clearInterval(spawnT); el.removeEventListener("click", click); };
    }
  };
  /* ================= Figure: a Scratch-style script ================= */
  LABS.figs = LABS.figs || {};
  LABS.figs.scratch = function (H) {
    function blk(c, t, ind) { return '<div class="sb sb-' + c + '"' + (ind ? ' style="margin-left:' + ind + 'em"' : "") + ">" + H.T(t) + "</div>"; }
    return '<div class="sfig"><div class="sstage"><span class="scat">🐱</span><span class="ssay">' + H.T(b("হ্যালো!", "Hello!")) + "</span></div>" +
      '<div class="sscript">' +
      blk("ev", b("🏁 সবুজ পতাকায় ক্লিক করলে", "🏁 when green flag clicked")) +
      blk("ct", b("৪ বার পুনরাবৃত্তি করো", "repeat 4")) +
      blk("mo", b("১০০ ধাপ এগোও", "move 100 steps"), 1.4) +
      blk("mo", b("৯০ ডিগ্রি ঘোরো ↻", "turn ↻ 90 degrees"), 1.4) +
      blk("ct", b("⤴", "⤴")) +
      blk("lo", b("\"হ্যালো!\" বলো ২ সেকেন্ড", "say \"Hello!\" for 2 seconds")) +
      "</div></div>" +
      '<figcaption>' + H.T(b("বাঁয়ে স্টেজ আর স্প্রাইট (বিড়ালটা), ডানে স্ক্রিপ্ট। বিড়ালটা চারবার এগিয়ে আর ঘুরে একটা বর্গ আঁকবে, তারপর হ্যালো বলবে।", "The stage and the sprite (the cat) on the left, the script on the right. The cat moves and turns four times to trace a square, then says hello.")) + "</figcaption>";
  };
})();
