/* Hands-on labs and figures. Each lab: html(screen, H, saved) and init(el, screen, H, saved, save) -> cleanup.
   save(obj) keeps progress on this device; a lab sets done:true when the student has done enough to move on. */
(function () {
  "use strict";
  function b(bn, en) { return {bn: bn, en: en}; }

  /* ================= Uninstall vs delete ================= */
  var UN = {
    intro: b("তোমার ছোট ভাই একটা গেম নামিয়েছিল, \"স্পিডরেসার\"। এখন আর খেলে না, ডিস্কেও জায়গা নেই। দুটো উপায়ই চেষ্টা করে দেখো, তারপর তুলনা করো।",
      "Your little brother installed a game called \"SpeedRacer\". He doesn't play it any more and the disk is nearly full. Try both ways below, then compare."),
    before: b("এখন কম্পিউটারে যা আছে", "What the computer has now"),
    del: b("ফোল্ডারটা ডিলিট করো", "Delete the folder"),
    un: b("সেটিংস থেকে আনইনস্টল করো", "Uninstall from Settings"),
    reset: b("আবার শুরু", "Start over"),
    after: b("ফলাফল", "Result"),
    delNote: b("প্রোগ্রামের ফোল্ডার মুছে গেছে, কিন্তু অনেক কিছু রয়ে গেছে। লাল লেখাগুলো এখনো জায়গা নিচ্ছে বা কাজ করছে। স্টার্ট মেনুর শর্টকাটে চাপলে এখন এরর আসবে।",
      "The program folder is gone, but a lot is left behind. The red items still take space or keep running. The Start menu shortcut now shows an error."),
    unNote: b("আনইনস্টলার নিজেই প্রোগ্রাম, শর্টকাট, ব্যাকগ্রাউন্ড সার্ভিস আর সেটিংসের এন্ট্রি সরিয়ে দিয়েছে। শুধু সেভ ফাইল রাখবে কি না জিজ্ঞেস করেছিল, তুমি না বলেছ। জায়গা পুরোটা ফিরে এসেছে।",
      "The uninstaller removed the program, shortcut, background service and settings entries itself. It only asked whether to keep the save files, and you said no. All the space came back."),
    both: b("দুটোই দেখা হলো। মূল কথা: ডিলিট শুধু ফাইল মোছে, আনইনস্টল পুরো প্রোগ্রামটা ঠিকভাবে সরায়।", "You've seen both. The key point: delete only removes files, uninstall removes the whole program properly."),
    freed: b("খালি হলো", "Space freed"),
    items: [
      {k: "prog", t: b("C:\\Program Files\\SpeedRacer\\  (প্রোগ্রাম ফাইল)", "C:\\Program Files\\SpeedRacer\\  (program files)"), gb: 3.1},
      {k: "data", t: b("C:\\Users\\Rafi\\AppData\\SpeedRacer\\  (সেভ আর ক্যাশ)", "C:\\Users\\Rafi\\AppData\\SpeedRacer\\  (saves and cache)"), gb: 1.2},
      {k: "svc", t: b("SpeedRacer Updater  (ব্যাকগ্রাউন্ডে চলা সার্ভিস)", "SpeedRacer Updater  (background service)"), gb: 0},
      {k: "reg", t: b("রেজিস্ট্রি/সেটিংসে ৪০টি এন্ট্রি", "40 registry/settings entries"), gb: 0},
      {k: "lnk", t: b("স্টার্ট মেনু আর ডেস্কটপের শর্টকাট", "Start menu and desktop shortcuts"), gb: 0}
    ]
  };
  function unList(H, gone, leftover) {
    return '<div class="fs">' + UN.items.map(function (it) {
      var g = gone.indexOf(it.k) >= 0, lf = leftover.indexOf(it.k) >= 0;
      return '<div class="' + (lf ? "leftover" : "") + '">' + (g ? "<s>" : "") + (lf ? "⚠ " : (g ? "✓ " : "• ")) + H.T(it.t) + (it.gb ? "  [" + H.num(it.gb) + " GB]" : "") + (g ? "</s>" : "") + "</div>";
    }).join("") + "</div>";
  }
  var uninstall = {
    html: function (s, H) {
      return "<p>" + H.T(UN.intro) + '</p><div class="panel"><span class="rl">' + H.T(UN.before) + "</span>" + unList(H, [], []) + "</div>" +
        '<div class="row"><button class="btn" data-lab="del">' + H.T(UN.del) + '</button><button class="btn" data-lab="un">' + H.T(UN.un) + "</button></div>" +
        '<div class="grid2"><div id="unDel"></div><div id="unUn"></div></div><p id="unBoth" class="win" hidden></p>';
    },
    init: function (el, s, H, saved, save) {
      var st = {del: !!saved.del, un: !!saved.un, done: !!saved.done};
      function draw() {
        var d = el.querySelector("#unDel"), u = el.querySelector("#unUn"), bo = el.querySelector("#unBoth");
        d.innerHTML = st.del ? '<div class="panel"><span class="rl">' + H.T(UN.del) + " → " + H.T(UN.after) + "</span>" + unList(H, ["prog"], ["data", "svc", "reg", "lnk"]) + "<p>" + H.T(UN.delNote) + "</p><p><b>" + H.T(UN.freed) + ": " + H.num(3.1) + " GB</b></p></div>" : "";
        u.innerHTML = st.un ? '<div class="panel"><span class="rl">' + H.T(UN.un) + " → " + H.T(UN.after) + "</span>" + unList(H, ["prog", "data", "svc", "reg", "lnk"], []) + "<p>" + H.T(UN.unNote) + "</p><p><b>" + H.T(UN.freed) + ": " + H.num(4.3) + " GB</b></p></div>" : "";
        bo.hidden = !(st.del && st.un); bo.textContent = H.L(UN.both);
      }
      function on(e) {
        var t = e.target.closest("[data-lab]"); if (!t) return;
        st[t.getAttribute("data-lab")] = true; st.done = st.del && st.un; save(st); draw();
      }
      el.addEventListener("click", on); draw();
      return function () { el.removeEventListener("click", on); };
    }
  };

  /* ================= Troubleshooting game ================= */
  var TS = {
    pick: b("পরের ধাপে কী করবে?", "What do you check next?"),
    solved: b("ঠিক হয়ে গেছে!", "Fixed!"),
    next: b("পরের সমস্যা", "Next problem"),
    all: b("তিনটি সমস্যাই সমাধান করেছ। খেয়াল করো: প্রতিবার আগে সহজ আর সস্তা জিনিসটা দেখেছ, তারপর বড় কিছু।", "You solved all three. Notice the pattern: each time you checked the simple, cheap thing first, and only then the bigger one."),
    tries: b("ভুল চেষ্টা", "Wrong tries"),
    cases: [
      {t: b("কম্পিউটার চালু হয়, ফ্যান ঘোরে, কিন্তু মনিটরে কিছুই আসে না।", "The computer turns on and the fan spins, but the monitor shows nothing."),
        steps: [
          {o: [b("মনিটরের পাওয়ার বাতি জ্বলছে কি না আর তার ঠিকমতো লাগানো কি না দেখি", "Check the monitor's power light and that its cables are plugged in"), b("উইন্ডোজ নতুন করে ইনস্টল করি", "Reinstall Windows"), b("নতুন গ্রাফিক্স কার্ড কিনে আনি", "Buy a new graphics card")], a: 0,
            no: [null, b("স্ক্রিনে কিছুই না এলে উইন্ডোজ ইনস্টলই করা যাবে না। আর সমস্যা সফটওয়্যারের কি না, এখনো জানোই না।", "You can't even reinstall with a blank screen, and you don't yet know it's a software problem."), b("টাকা খরচের আগে বিনা খরচের পরীক্ষাগুলো করে নাও।", "Do the free checks before spending money.")],
            ok: b("মনিটরের বাতি জ্বলছে, কিন্তু ডিসপ্লে কেবলটা একটু ঢিলা ছিল। চেপে লাগালে, তবু কালো।", "The monitor light is on. The display cable was a bit loose. Pushed in, still black.")},
          {o: [b("মনিটরের ইনপুট বাটনে চেপে সঠিক ইনপুট (HDMI/VGA) বেছে নিই", "Press the monitor's input button and pick the right input (HDMI/VGA)"), b("সিপিইউ খুলে র‍্যাম বদলাই", "Open the case and swap the RAM"), b("দোকানে নিয়ে যাই", "Take it to a shop")], a: 0,
            no: [null, b("কেস খোলা ঝুঁকির কাজ। বাইরের সহজ জিনিসটা আগে দেখো।", "Opening the case is risky. Check the simple outside thing first."), b("দোকানে নেওয়ার আগে আরেকটা সহজ পরীক্ষা বাকি আছে।", "There's one more easy check before a shop visit.")],
            ok: b("মনিটর ভুল ইনপুটে ছিল। HDMI বেছে নিতেই উইন্ডোজের স্ক্রিন চলে এল।", "The monitor was on the wrong input. Choosing HDMI brought up the Windows screen.")}
        ]},
      {t: b("ল্যাপটপ ওয়াই-ফাইতে যুক্ত দেখাচ্ছে, কিন্তু কোনো ওয়েবসাইট খুলছে না।", "The laptop shows it's connected to Wi‑Fi, but no website opens."),
        steps: [
          {o: [b("একই ওয়াই-ফাইতে ফোনে ইন্টারনেট চলে কি না দেখি", "See if a phone on the same Wi‑Fi has internet"), b("নতুন ব্রাউজার ইনস্টল করি", "Install a new browser"), b("ল্যাপটপের ওয়াই-ফাই কার্ড বদলাই", "Replace the laptop's Wi‑Fi card")], a: 0,
            no: [null, b("সমস্যা ব্রাউজারের না রাউটারের, সেটাই এখনো জানো না।", "You don't yet know if it's the browser or the router."), b("দামি পরিবর্তনের আগে বুঝে নাও সমস্যা কোথায়।", "Find out where the problem is before a costly change.")],
            ok: b("ফোনেও চলছে না। তার মানে সমস্যা ল্যাপটপে নয়, রাউটার বা লাইনে।", "The phone has no internet either, so the problem is the router or the line, not the laptop.")},
          {o: [b("রাউটার বন্ধ করে ৩০ সেকেন্ড পর আবার চালু করি", "Turn the router off, wait 30 seconds, turn it on"), b("ল্যাপটপ রিসেট করি", "Factory-reset the laptop"), b("নতুন রাউটার কিনি", "Buy a new router")], a: 0,
            no: [null, b("ল্যাপটপ তো ঠিকই আছে, ফোনেও একই সমস্যা।", "The laptop is fine; the phone has the same problem."), b("আগে রিস্টার্ট করে দেখো, অনেক সময় এতেই ঠিক হয়।", "Try a restart first; it often fixes it.")],
            ok: b("রিস্টার্টের পরেও নেই। রাউটারের ইন্টারনেট বাতি লাল।", "Still nothing after the restart. The router's internet light is red.")},
          {o: [b("ইন্টারনেট সংযোগদাতাকে (ISP) ফোন করি বা বিল বকেয়া আছে কি না দেখি", "Call the internet provider (ISP) or check whether the bill is unpaid"), b("রাউটারের সব সেটিংস মুছে দিই", "Wipe all the router's settings")], a: 0,
            no: [null, b("লাল বাতি মানে বাইরে থেকে সংযোগ আসছে না। সেটিংস মুছলে নতুন ঝামেলা হবে।", "A red light means no signal from outside. Wiping settings adds a new problem.")],
            ok: b("মাসের বিল বাকি ছিল। বিল দেওয়ার পর সংযোগ ফিরে এল।", "The monthly bill was unpaid. Once paid, the connection came back.")}
        ]},
      {t: b("ভিডিও চলছে, কিন্তু কোনো শব্দ নেই।", "A video plays, but there's no sound."),
        steps: [
          {o: [b("ভলিউম আর মিউট বাটন দেখি", "Check the volume and the mute button"), b("সাউন্ড ড্রাইভার আপডেট করি", "Update the sound driver"), b("নতুন স্পিকার কিনি", "Buy new speakers")], a: 0,
            no: [null, b("ড্রাইভার পরে। আগে সবচেয়ে সহজ জিনিস।", "Drivers come later. The simplest thing first."), b("কেনার আগে বিনা খরচের পরীক্ষা।", "Free checks before buying.")],
            ok: b("ভলিউম পুরো আছে, মিউটও না।", "Volume is up and nothing is muted.")},
          {o: [b("সাউন্ড সেটিংসে কোন আউটপুট ডিভাইস বাছা আছে দেখি", "Check which output device is selected in sound settings"), b("উইন্ডোজ নতুন করে ইনস্টল করি", "Reinstall Windows")], a: 0,
            no: [null, b("এটা অনেক বড় পদক্ষেপ। ছোট সেটিংটা আগে দেখো।", "That's a huge step. Check the small setting first.")],
            ok: b("আউটপুট ছিল একটা পুরনো ব্লুটুথ হেডফোন। স্পিকার বাছতেই শব্দ ফিরল।", "The output was set to old Bluetooth headphones. Choosing the speakers brought the sound back.")}
        ]}
    ]
  };
  var trouble = {
    html: function () { return '<div id="ts"></div>'; },
    init: function (el, s, H, saved, save) {
      var st = {c: saved.c || 0, s: saved.s || 0, miss: saved.miss || 0, done: !!saved.done, msg: null};
      var box = el.querySelector("#ts");
      function draw() {
        if (st.c >= TS.cases.length) { box.innerHTML = '<p class="win">' + H.T(TS.all) + "</p><p>" + H.T(TS.tries) + ": " + H.num(st.miss) + "</p>"; return; }
        var cs = TS.cases[st.c], html = '<div class="panel"><span class="rl">' + H.num(st.c + 1) + " / " + H.num(TS.cases.length) + "</span><p><b>" + H.T(cs.t) + '</b></p><ol class="log">';
        for (var i = 0; i < st.s; i++) html += "<li>" + H.T(cs.steps[i].o[cs.steps[i].a]) + " → " + H.T(cs.steps[i].ok) + "</li>";
        html += "</ol>";
        if (st.s < cs.steps.length) {
          var sp = cs.steps[st.s];
          html += "<p>" + H.T(TS.pick) + '</p><div class="opts">' + sp.o.map(function (o, i) { return '<button class="opt" data-ts="' + i + '">' + H.T(o) + "</button>"; }).join("") + "</div>";
          if (st.msg) html += '<p class="err">✕ ' + H.T(st.msg) + "</p>";
        } else {
          html += '<p class="win">✓ ' + H.T(TS.solved) + '</p><button class="btn" data-ts="next">' + H.T(TS.next) + "</button>";
        }
        box.innerHTML = html + "</div>";
      }
      function on(e) {
        var t = e.target.closest("[data-ts]"); if (!t) return;
        var v = t.getAttribute("data-ts");
        if (v === "next") { st.c++; st.s = 0; st.msg = null; if (st.c >= TS.cases.length) st.done = true; }
        else {
          var sp = TS.cases[st.c].steps[st.s], i = +v;
          if (i === sp.a) { st.s++; st.msg = null; } else { st.miss++; st.msg = sp.no[i]; }
        }
        save({c: st.c, s: st.s, miss: st.miss, done: st.done}); draw();
      }
      el.addEventListener("click", on); draw();
      return function () { el.removeEventListener("click", on); };
    }
  };

  /* ================= Password strength ================= */
  var COMMON = ["123456", "12345678", "password", "qwerty", "bangladesh", "iloveyou", "abc123", "111111", "admin", "dhaka", "football", "cricket", "welcome", "monkey", "letmein", "sakib", "messi", "amar", "tumi", "valobasi", "bhalobashi", "000000", "pass"];
  var WORDS = ["nouka", "megh", "kathal", "rickshaw", "ilish", "boithok", "shapla", "pahar", "jonaki", "brishti", "kolom", "akash", "dheu", "golpo", "tara", "nodi", "phuchka", "baul", "dhol", "chador", "jamrul", "pakhi", "shorshe", "bijli"];
  var PW = {
    warn: b("আসল পাসওয়ার্ড এখানে লিখবে না। বানানো উদাহরণ দিয়ে চেষ্টা করো। এই পাতা কিছুই কোথাও পাঠায় না, তবু অভ্যাসটা ভালো।", "Never type a real password here. Try made-up examples. This page sends nothing anywhere, but it's a good habit."),
    ph: b("একটা বানানো পাসওয়ার্ড লেখো", "Type a made-up password"),
    len: b("দৈর্ঘ্য", "Length"), kinds: b("অক্ষরের ধরন", "Kinds of characters"), time: b("একটা শক্তিশালী কম্পিউটারের অনুমান করে ভাঙতে লাগবে", "A powerful computer guessing it would need about"),
    lvl: [b("খুব দুর্বল", "Very weak"), b("দুর্বল", "Weak"), b("চলনসই", "Okay"), b("শক্তিশালী", "Strong"), b("খুব শক্তিশালী", "Very strong")],
    common: b("এটা খুব পরিচিত পাসওয়ার্ড বা শব্দ। হ্যাকাররা এগুলো আগে চেষ্টা করে।", "This is a very common password or word. Attackers try these first."),
    seq: b("পরপর সংখ্যা/অক্ষর বা একই অক্ষর বারবার আছে।", "It has a run like 123 or abc, or the same character repeated."),
    year: b("সাল বা জন্মতারিখের মতো সংখ্যা আছে, অনুমান করা সহজ।", "It has a year or birth date, which is easy to guess."),
    gen: b("একটা পাসফ্রেজ বানাও", "Make a passphrase"),
    genNote: b("চারটা এলোমেলো শব্দ জোড়া দিলে মনে রাখা সহজ, ভাঙা কঠিন। এই শব্দগুলো শুধু উদাহরণ, নিজের পাসফ্রেজ নিজে বানিয়ো।", "Four random words joined together are easy to remember and hard to crack. These are only examples; make your own."),
    goal: b("লক্ষ্য: \"শক্তিশালী\" বা তার বেশি একটা উদাহরণ তৈরি করো।", "Goal: make one example that rates \"Strong\" or better."),
    hit: b("দারুণ! এবার মনে রাখো: প্রতিটি অ্যাকাউন্টে আলাদা পাসওয়ার্ড, আর সম্ভব হলে দুই ধাপের যাচাই (2FA) চালু রাখো।", "Nice! Now remember: a different password for every account, and turn on two-step verification (2FA) where you can."),
    units: {s: b("সেকেন্ড", "seconds"), m: b("মিনিট", "minutes"), h: b("ঘণ্টা", "hours"), d: b("দিন", "days"), y: b("বছর", "years")},
    instant: b("এক সেকেন্ডেরও কম", "less than a second"),
    forever: b("কোটি কোটি বছর", "billions of years")
  };
  function rate(pw) {
    var pool = 0, kinds = 0, flags = [];
    if (/[a-z]/.test(pw)) { pool += 26; kinds++; }
    if (/[A-Z]/.test(pw)) { pool += 26; kinds++; }
    if (/[0-9]/.test(pw)) { pool += 10; kinds++; }
    if (/[^A-Za-z0-9]/.test(pw)) { pool += 33; kinds++; }
    var bits = pw.length * Math.log2(Math.max(pool, 1));
    var low = pw.toLowerCase();
    if (COMMON.some(function (w) { return low.indexOf(w) >= 0; })) { bits = Math.min(bits, 10 + Math.max(0, pw.length - 8) * 2); flags.push("common"); }
    if (/(.)\1\1/.test(pw) || /(012|123|234|345|456|567|678|789|abc|bcd|cde|qwe|asd)/i.test(pw)) { bits -= 12; flags.push("seq"); }
    if (/(19|20)\d\d/.test(pw)) { bits -= 8; flags.push("year"); }
    bits = Math.max(0, bits);
    var lvl = bits < 28 ? 0 : bits < 40 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4;
    var secs = Math.pow(2, bits) / 2 / 1e10;   // average guesses at 10 billion per second
    return {bits: bits, lvl: lvl, secs: secs, kinds: kinds, flags: flags};
  }
  function human(secs, H) {
    var U = PW.units;
    if (secs < 1) return H.L(PW.instant);
    var t = [[31557600, "y"], [86400, "d"], [3600, "h"], [60, "m"], [1, "s"]];
    for (var i = 0; i < t.length; i++) if (secs >= t[i][0]) {
      var v = secs / t[i][0];
      if (t[i][1] === "y" && v > 1e9) return H.L(PW.forever);
      return H.num(v >= 100 ? Math.round(v).toLocaleString("en-US") : v.toFixed(1)) + " " + H.L(U[t[i][1]]);
    }
  }
  var password = {
    html: function (s, H) {
      return '<p class="warn">⚠ ' + H.T(PW.warn) + "</p><p>" + H.T(PW.goal) + '</p><input type="text" id="pwi" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + H.T(PW.ph) + '" aria-describedby="pwo"><div id="pwo" aria-live="polite"></div>' +
        '<div class="row"><button class="btn ghost small" data-pw="gen">' + H.T(PW.gen) + '</button></div><p class="hint">' + H.T(PW.genNote) + "</p>";
    },
    init: function (el, s, H, saved, save) {
      var inp = el.querySelector("#pwi"), out = el.querySelector("#pwo"), done = !!saved.done;
      var colors = ["var(--bad)", "var(--bad)", "var(--mid)", "var(--good)", "var(--good)"];
      function draw() {
        var pw = inp.value;
        if (!pw) { out.innerHTML = done ? '<p class="win">' + H.T(PW.hit) + "</p>" : ""; return; }
        var r = rate(pw);
        if (r.lvl >= 3 && !done) { done = true; save({done: true}); }
        var w = Math.min(100, Math.round(r.bits / 100 * 100));
        out.innerHTML = '<div class="meter"><i style="width:' + w + "%;background:" + colors[r.lvl] + '"></i></div><p><b>' + H.T(PW.lvl[r.lvl]) + "</b> · " + H.T(PW.len) + ": " + H.num(pw.length) + " · " + H.T(PW.kinds) + ": " + H.num(r.kinds) + "/" + H.num(4) + "</p>" +
          "<p>" + H.T(PW.time) + ": <b>" + H.esc(human(r.secs, H)) + "</b></p>" + r.flags.map(function (f) { return '<p class="err">✕ ' + H.T(PW[f]) + "</p>"; }).join("") + (done ? '<p class="win">' + H.T(PW.hit) + "</p>" : "");
      }
      function gen() {
        var a = new Uint32Array(4); (window.crypto || {getRandomValues: function (x) { for (var i = 0; i < x.length; i++) x[i] = Math.floor(Math.random() * 1e9); return x; }}).getRandomValues(a);
        inp.value = Array.prototype.map.call(a, function (n) { return WORDS[n % WORDS.length]; }).join("-") + "-" + (a[0] % 90 + 10); draw();
      }
      function onClick(e) { if (e.target.closest("[data-pw='gen']")) gen(); }
      inp.addEventListener("input", draw); el.addEventListener("click", onClick); draw();
      return function () { inp.removeEventListener("input", draw); el.removeEventListener("click", onClick); };
    },
    rate: rate
  };

  /* ================= Spreadsheet lab ================= */
  var SH = {
    intro: b("এটা চার বন্ধুর পরীক্ষার নম্বর। ক্যালকুলেটর ছাড়াই সূত্র লিখে হিসাব বের করো। কোনো ঘরে চাপ দাও, তারপর ওপরের বারে লিখে **এন্টার** চাপো।",
      "These are the exam marks of four friends. Work everything out with formulas, no calculator. Tap a cell, type in the bar above and press **Enter**."),
    hdr: [b("নাম", "Name"), b("বাংলা", "Bangla"), b("ইংরেজি", "English"), b("গণিত", "Maths"), b("মোট", "Total"), b("গড়", "Average"), b("ফল", "Result")],
    names: [b("রিমা", "Rima"), b("তানভীর", "Tanvir"), b("সুমি", "Sumi"), b("জয়", "Joy")],
    top: b("সর্বোচ্চ", "Highest"),
    set: b("বসাও", "Enter"),
    fill: b("সারি ২-এর সূত্র নিচে কপি করো", "Copy row 2's formulas down"),
    reset: b("আবার শুরু", "Start over"),
    ph: b("যেমন =B2+C2", "e.g. =B2+C2"),
    tasks: b("কাজের তালিকা", "Your tasks"),
    t: [
      b("**E2** ঘরে রিমার মোট নম্বর বের করো (সূত্র দিয়ে, নিজে যোগ করে নয়)।", "In **E2**, work out Rima's total (with a formula, not by adding it yourself)."),
      b("**F2** ঘরে রিমার গড় বের করো। `AVERAGE` ফাংশন কাজে লাগবে।", "In **F2**, work out Rima's average. The `AVERAGE` function helps."),
      b("**G2** ঘরে `IF` দিয়ে লেখো: গড় ৩৩ বা তার বেশি হলে \"পাস\", না হলে \"ফেল\"।", "In **G2**, use `IF`: show \"Pass\" if the average is 33 or more, otherwise \"Fail\"."),
      b("বোতাম চেপে সারি ২-এর সূত্রগুলো বাকি তিনজনের সারিতে কপি করো।", "Press the button to copy row 2's formulas to the other three rows."),
      b("**B6** ঘরে বাংলায় সবচেয়ে বেশি নম্বর বের করো (`MAX`)।", "In **B6**, find the highest Bangla mark (`MAX`).")
    ],
    typed: b("এটা তো হাতে লেখা সংখ্যা। ঘরের শুরুতে = দিয়ে সূত্র লেখো, তাহলে নম্বর বদলালে হিসাবও বদলাবে।", "That's a number typed by hand. Start the cell with = and write a formula, so the answer updates when marks change."),
    filled: b("কপি হয়ে গেছে। দেখো, E3-এ সূত্রটা নিজে থেকেই B3:D3 হয়ে গেছে। একে বলে **আপেক্ষিক রেফারেন্স**।", "Copied. Look: in E3 the formula changed to B3:D3 by itself. This is called a **relative reference**."),
    win: b("দারুণ! পুরো ফলাফলের খাতা এখন সূত্রে চলছে। জয়ের গণিতের নম্বর বদলে দেখো, মোট, গড় আর ফল সব নিজে থেকে বদলে যায়।", "Well done! The whole result sheet now runs on formulas. Change Joy's maths mark and watch the total, average and result update by themselves."),
    err: {
      "#NAME?": b("ফাংশনের নাম চেনা যাচ্ছে না। বানান দেখো, যেমন SUM, AVERAGE, IF।", "The function name isn't recognised. Check the spelling: SUM, AVERAGE, IF."),
      "#DIV/0!": b("শূন্য দিয়ে ভাগ করা যায় না।", "You can't divide by zero."),
      "#REF!": b("এমন কোনো ঘর এই শিটে নেই। A থেকে G আর ১ থেকে ৬ পর্যন্ত ঘরই আছে।", "That cell isn't on this sheet. Only columns A to G and rows 1 to 6 exist."),
      "#VALUE!": b("সংখ্যার জায়গায় লেখা পড়েছে, বা সূত্রটা অসম্পূর্ণ।", "There's text where a number should be, or the formula is incomplete."),
      "#CYCLE!": b("ঘরটা নিজের দিকেই ঘুরে ফিরে আসছে। নিজের ঘরকে সূত্রে রেখো না।", "The cell ends up pointing at itself. Don't use a cell inside its own formula.")
    },
    pass: b("পাস", "Pass"), failw: b("ফেল", "Fail")
  };
  var COLS = "ABCDEFG", NR = 6, MARKS = [[78, 85, 92], [64, 58, 71], [88, 90, 67], [28, 35, 31]];
  function shErr(code) { var e = new Error(code); e.code = code; return e; }
  function tokenize(src) {
    var t = [], i = 0, m;
    while (i < src.length) {
      var c = src[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === '"' || c === "“" || c === "”") { var j = i + 1; while (j < src.length && !/["“”]/.test(src[j])) j++; if (j >= src.length) throw shErr("#VALUE!"); t.push({k: "s", v: src.slice(i + 1, j)}); i = j + 1; continue; }
      if ((m = /^\d+(\.\d+)?|^\.\d+/.exec(src.slice(i)))) { t.push({k: "n", v: parseFloat(m[0])}); i += m[0].length; continue; }
      if ((m = /^\$?([A-Za-z]+)\$?(\d+)/.exec(src.slice(i))) && !/^[A-Za-z]+\s*\(/.test(src.slice(i))) { t.push({k: "r", c: m[1].toUpperCase(), r: +m[2]}); i += m[0].length; continue; }
      if ((m = /^[A-Za-z]+/.exec(src.slice(i)))) { t.push({k: "f", v: m[0].toUpperCase()}); i += m[0].length; continue; }
      if ((m = /^(<=|>=|<>|[-+*\/(),:<>=&])/.exec(src.slice(i)))) { t.push({k: "o", v: m[0]}); i += m[0].length; continue; }
      throw shErr("#VALUE!");
    }
    return t;
  }
  function evalFormula(src, get) {
    var t = tokenize(src), p = 0;
    function peek(v) { return t[p] && t[p].k === "o" && t[p].v === v; }
    function eat(v) { if (!peek(v)) throw shErr("#VALUE!"); p++; }
    function numv(x) { if (typeof x === "number") return x; if (x === "" || x == null) return 0; if (typeof x === "boolean") return x ? 1 : 0; var n = Number(x); if (isNaN(n)) throw shErr("#VALUE!"); return n; }
    function cell(c, r) { if (COLS.indexOf(c) < 0 || c.length !== 1 || r < 1 || r > NR) throw shErr("#REF!"); return get(c + r); }
    function range(a, z) {
      var c1 = COLS.indexOf(a.c), c2 = COLS.indexOf(z.c), out = [];
      if (c1 < 0 || c2 < 0 || a.r < 1 || z.r > NR || a.r > NR || z.r < 1) throw shErr("#REF!");
      for (var r = Math.min(a.r, z.r); r <= Math.max(a.r, z.r); r++) for (var c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) out.push(get(COLS[c] + r));
      return out;
    }
    function nums(args) { var a = []; args.forEach(function (x) { (Array.isArray(x) ? x : [x]).forEach(function (y) { if (typeof y === "number") a.push(y); else if (!Array.isArray(x) && y !== "") a.push(numv(y)); }); }); return a; }
    var FN = {
      SUM: function (a) { return nums(a).reduce(function (s, x) { return s + x; }, 0); },
      AVERAGE: function (a) { var n = nums(a); if (!n.length) throw shErr("#DIV/0!"); return n.reduce(function (s, x) { return s + x; }, 0) / n.length; },
      MAX: function (a) { var n = nums(a); return n.length ? Math.max.apply(null, n) : 0; },
      MIN: function (a) { var n = nums(a); return n.length ? Math.min.apply(null, n) : 0; },
      COUNT: function (a) { return nums(a).length; },
      ROUND: function (a) { var d = a.length > 1 ? numv(a[1]) : 0, f = Math.pow(10, d); return Math.round(numv(a[0]) * f) / f; },
      IF: function (a) { if (a.length < 2) throw shErr("#VALUE!"); var c = a[0]; return (typeof c === "boolean" ? c : numv(c) !== 0) ? a[1] : (a.length > 2 ? a[2] : false); }
    };
    function primary() {
      var x = t[p];
      if (!x) throw shErr("#VALUE!");
      if (x.k === "n" || x.k === "s") { p++; return x.v; }
      if (x.k === "r") { p++; if (peek(":")) { p++; var z = t[p]; if (!z || z.k !== "r") throw shErr("#VALUE!"); p++; return range(x, z); } return cell(x.c, x.r); }
      if (x.k === "f") {
        p++; if (!FN[x.v]) throw shErr("#NAME?"); eat("(");
        var args = []; if (!peek(")")) { args.push(cmp()); while (peek(",")) { p++; args.push(cmp()); } }
        eat(")"); return FN[x.v](args);
      }
      if (peek("(")) { p++; var v = cmp(); eat(")"); return v; }
      if (peek("-")) { p++; return -numv(primary()); }
      if (peek("+")) { p++; return numv(primary()); }
      throw shErr("#VALUE!");
    }
    function mul() { var v = primary(); while (peek("*") || peek("/")) { var o = t[p++].v, w = numv(primary()); if (o === "*") v = numv(v) * w; else { if (w === 0) throw shErr("#DIV/0!"); v = numv(v) / w; } } return v; }
    function add() { var v = mul(); while (peek("+") || peek("-") || peek("&")) { var o = t[p++].v, w = mul(); v = o === "&" ? String(v) + String(w) : (o === "+" ? numv(v) + numv(w) : numv(v) - numv(w)); } return v; }
    function cmp() {
      var v = add();
      if (t[p] && t[p].k === "o" && /^(<=|>=|<>|<|>|=)$/.test(t[p].v)) {
        var o = t[p++].v, w = add(), a = v, z = w;
        if (typeof a !== "string" || typeof z !== "string") { a = numv(a); z = numv(z); }
        return o === "<" ? a < z : o === ">" ? a > z : o === "<=" ? a <= z : o === ">=" ? a >= z : o === "=" ? a === z : a !== z;
      }
      return v;
    }
    var out = cmp();
    if (p !== t.length) throw shErr("#VALUE!");
    if (Array.isArray(out)) throw shErr("#VALUE!");
    return out;
  }
  function toAscii(s) { return String(s).replace(/[০-৯]/g, function (d) { return "০১২৩৪৫৬৭৮৯".indexOf(d); }); }
  function shiftRows(f, dr) {
    return f.split(/("[^"]*")/).map(function (part) {
      if (part[0] === '"') return part;
      return part.replace(/(\$?)([A-Za-z])(\$?)(\d+)(?![A-Za-z(])/g, function (all, d1, c, d2, r, off, str) {
        if (/[A-Za-z]/.test(str[off - 1] || "")) return all;
        return d1 + c + d2 + (d2 ? r : String(+r + dr));
      });
    }).join("");
  }
  function sheetBase(H) {
    var c = {};
    SH.hdr.forEach(function (h, i) { c[COLS[i] + 1] = H.L(h); });
    SH.names.forEach(function (n, i) { c["A" + (i + 2)] = H.L(n); MARKS[i].forEach(function (m, j) { c[COLS[j + 1] + (i + 2)] = String(m); }); });
    c.A6 = H.L(SH.top);
    return c;
  }
  var sheet = {
    html: function (s, H) {
      var head = "<tr><th></th>" + COLS.split("").map(function (c) { return '<th scope="col">' + c + "</th>"; }).join("") + "</tr>", rows = "";
      for (var r = 1; r <= NR; r++) { rows += '<tr><th scope="row">' + H.num(r) + "</th>"; for (var i = 0; i < COLS.length; i++) rows += '<td><button type="button" class="shc" data-cell="' + COLS[i] + r + '"></button></td>'; rows += "</tr>"; }
      return "<p>" + H.R(SH.intro) + '</p><div class="shbar"><b id="shaddr">E2</b><span class="fx">fx</span><input id="shin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + H.esc(H.L(SH.ph)) + '"><button class="btn small" data-sh="set">' + H.T(SH.set) + "</button></div>" +
        '<div class="shwrap"><table class="sheet">' + head + rows + '</table></div><div id="shmsg" aria-live="polite"></div>' +
        '<div class="row"><button class="btn ghost small" data-sh="fill">⬇ ' + H.T(SH.fill) + '</button><button class="btn ghost small" data-sh="reset">' + H.T(SH.reset) + "</button></div>" +
        '<div class="panel"><span class="rl">' + H.T(SH.tasks) + '</span><ol class="shtasks">' + SH.t.map(function (x, i) { return '<li data-t="' + i + '">' + H.R(x) + "</li>"; }).join("") + "</ol></div>";
    },
    init: function (el, s, H, saved, save) {
      var base = sheetBase(H), cells = {}, sel = "E2", done = !!saved.done, filled = !!saved.filled, msg = "";
      Object.keys(base).forEach(function (k) { cells[k] = base[k]; });
      if (saved.cells) Object.keys(saved.cells).forEach(function (k) { if (!/1$/.test(k) || k === "A1") cells[k] = saved.cells[k]; });
      var inp = el.querySelector("#shin"), addr = el.querySelector("#shaddr"), out = el.querySelector("#shmsg");
      function value(k, stack, over) {
        if (over && k in over) return over[k];
        var raw = cells[k]; if (raw == null || raw === "") return "";
        raw = String(raw);
        if (raw[0] !== "=") { var n = Number(toAscii(raw)); return raw.trim() !== "" && !isNaN(n) ? n : raw; }
        if (stack.indexOf(k) >= 0) throw shErr("#CYCLE!");
        return evalFormula(toAscii(raw.slice(1)), function (x) { return value(x, stack.concat(k), over); });
      }
      function safe(k, over) { try { return {v: value(k, [], over)}; } catch (e) { return {e: e.code || "#VALUE!"}; } }
      function show(v) {
        if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
        if (typeof v === "number") return H.num(String(Math.round(v * 100) / 100));
        return H.esc(v);
      }
      function isF(k) { return /^=/.test(String(cells[k] || "")); }
      function near(a, b2) { return typeof a === "number" && Math.abs(a - b2) < 0.01; }
      function rowTotal(r) { return ["B", "C", "D"].reduce(function (s2, c) { var x = safe(c + r).v; return s2 + (typeof x === "number" ? x : 0); }, 0); }
      function okRow(r) {
        var tot = rowTotal(r), e = safe("E" + r).v, f = safe("F" + r).v, g = safe("G" + r);
        var t1 = isF("E" + r) && near(e, tot), t2 = isF("F" + r) && (typeof f === "number" && Math.abs(f - tot / 3) < 0.5);
        var t3 = false;
        if (isF("G" + r) && /IF\s*\(/i.test(cells["G" + r]) && typeof g.v === "string" && g.v.trim()) {
          var o = {}; o["F" + r] = 80; var hi = safe("G" + r, o).v; o["F" + r] = 20; var lo = safe("G" + r, o).v; o["F" + r] = 33; var eq = safe("G" + r, o).v;
          var avg = typeof f === "number" ? f : tot / 3;
          t3 = typeof hi === "string" && typeof lo === "string" && hi !== lo && eq === hi && g.v === (avg >= 33 ? hi : lo);
        }
        return [t1, t2, t3];
      }
      function check() {
        var r2 = okRow(2), all = [3, 4, 5].every(function (r) { var o = okRow(r); return o[0] && o[1] && o[2]; });
        var mx = Math.max.apply(null, [2, 3, 4, 5].map(function (r) { var x = safe("B" + r).v; return typeof x === "number" ? x : -Infinity; }));
        var b6 = isF("B6") && /MAX\s*\(/i.test(cells.B6 || "") && near(safe("B6").v, mx);
        return [r2[0], r2[1], r2[2], filled && all, b6];
      }
      function persist() {
        var diff = {}; Object.keys(cells).forEach(function (k) { if (cells[k] !== base[k]) diff[k] = cells[k]; });
        save({cells: diff, filled: filled, done: done});
      }
      function draw() {
        el.querySelectorAll(".shc").forEach(function (bt) {
          var k = bt.getAttribute("data-cell"), r = +k.slice(1), res = safe(k);
          bt.className = "shc" + (k === sel ? " sel" : "") + (r === 1 ? " hd" : "") + (k[0] === "A" ? " nm" : "") + (isF(k) ? " fx" : "") + (res.e ? " bad" : "");
          bt.innerHTML = res.e ? res.e : show(res.v);
          bt.setAttribute("aria-label", k + ": " + (res.e || String(res.v)));
        });
        addr.textContent = sel;
        var ok = check();
        el.querySelectorAll(".shtasks li").forEach(function (li, i) { li.classList.toggle("ok", ok[i]); });
        if (ok.every(Boolean) && !done) { done = true; persist(); }
        var res = safe(sel), extra = "";
        if (res.e && SH.err[res.e]) extra = '<p class="err">' + H.esc(res.e) + " · " + H.T(SH.err[res.e]) + "</p>";
        out.innerHTML = extra + (msg ? "<p>" + msg + "</p>" : "") + (done ? '<p class="win">' + H.R(SH.win) + "</p>" : "");
      }
      function pick(k) { sel = k; inp.value = cells[k] == null ? "" : String(cells[k]); msg = ""; draw(); }
      function commit() {
        var v = inp.value.trim(), r = +sel.slice(1);
        if (r === 1) return;
        cells[sel] = v;
        msg = "";
        if (v && v[0] !== "=" && /^[E-G][2-5]$|^B6$/.test(sel) && !isNaN(Number(toAscii(v)))) msg = H.R(SH.typed);
        persist(); draw();
        var nr = r < NR ? sel[0] + (r + 1) : sel; if (!msg && nr !== sel) pick(nr);
      }
      function fillDown() {
        ["E", "F", "G"].forEach(function (c) { if (isF(c + 2)) for (var r = 3; r <= 5; r++) cells[c + r] = shiftRows(cells[c + 2], r - 2); });
        filled = ["E", "F", "G"].some(function (c) { return isF(c + 2); });
        msg = filled ? H.R(SH.filled) : ""; persist(); draw();
      }
      function onClick(e) {
        var c = e.target.closest(".shc"); if (c) { pick(c.getAttribute("data-cell")); inp.focus(); return; }
        var a = e.target.closest("[data-sh]"); if (!a) return;
        var w = a.getAttribute("data-sh");
        if (w === "set") commit();
        if (w === "fill") fillDown();
        if (w === "reset") { cells = {}; Object.keys(base).forEach(function (k) { cells[k] = base[k]; }); filled = false; done = false; msg = ""; persist(); pick("E2"); }
      }
      function onKey(e) { if (e.key === "Enter") { e.preventDefault(); commit(); } }
      el.addEventListener("click", onClick); inp.addEventListener("keydown", onKey);
      pick(sel);
      return function () { el.removeEventListener("click", onClick); inp.removeEventListener("keydown", onKey); };
    },
    evalFormula: evalFormula, shiftRows: shiftRows
  };

  /* ================= Pixel and resolution lab ================= */
  var PX = {
    intro: b("নিচের ছবিটা আমাদের জাতীয় পতাকা। কম্পিউটারে ছবি আসলে ছোট ছোট রঙিন বর্গের (পিক্সেল) জাল। রেজোলিউশন বদলে দেখো কী হয়।", "This is our national flag. On a computer, a picture is really a grid of tiny coloured squares called pixels. Change the resolution and see what happens."),
    res: b("রেজোলিউশন", "Resolution"),
    count: b("মোট পিক্সেল", "Total pixels"),
    size: b("সংকোচন ছাড়া ফাইলের আকার (প্রতি পিক্সেলে ৩ বাইট)", "File size without compression (3 bytes per pixel)"),
    zoomH: b("এবার জুম করো: রাস্টার বনাম ভেক্টর", "Now zoom: raster vs vector"),
    zoom: b("জুম", "Zoom"),
    raster: b("রাস্টার (৩২×৩২ পিক্সেল)", "Raster (32×32 pixels)"),
    vector: b("ভেক্টর (গাণিতিক বর্ণনা)", "Vector (described by maths)"),
    tryMore: b("আরও কয়েকটা রেজোলিউশন বেছে দেখো, আর জুম অন্তত ৪ গুণ করো।", "Try a few more resolutions, and zoom to at least 4 times."),
    win: b("দেখলে তো: পিক্সেল যত বেশি, ছবি তত মসৃণ, কিন্তু ফাইলও তত ভারী। আর রাস্টার জুম করলে খোপ খোপ হয়ে যায়, ভেক্টর থাকে ঝকঝকে।", "You've seen it: more pixels make a smoother picture but a heavier file. Zoomed in, raster turns blocky while vector stays sharp.")
  };
  var PXW = [10, 20, 50, 100, 300];
  function flagAt(x, y) { var dx = x - 0.45, dy = (y - 0.5) * 0.6; return dx * dx + dy * dy <= 0.04 ? [244, 42, 65] : [0, 106, 78]; }
  function kb(bytes, H) { return bytes < 1024 ? H.num(bytes) + " B" : (bytes < 1048576 ? H.num((bytes / 1024).toFixed(1)) + " KB" : H.num((bytes / 1048576).toFixed(2)) + " MB"); }
  var pixel = {
    html: function (s, H) {
      return "<p>" + H.R(PX.intro) + '</p><div class="row" role="group" aria-label="' + H.esc(H.L(PX.res)) + '">' + PXW.map(function (w) { return '<button class="chip" data-px="' + w + '">' + H.num(w) + "×" + H.num(Math.round(w * 0.6)) + "</button>"; }).join("") + "</div>" +
        '<div class="pxbox"><canvas id="pxc" width="300" height="180" aria-hidden="true"></canvas></div><div id="pxinfo" aria-live="polite"></div>' +
        '<h3 class="labh">' + H.T(PX.zoomH) + '</h3><label class="rl" for="pxz">' + H.T(PX.zoom) + ' <b id="pxzv">১×</b></label><input type="range" id="pxz" min="1" max="8" step="1" value="1">' +
        '<div class="grid2"><div class="panel"><span class="rl">' + H.T(PX.raster) + '</span><div class="zwin"><canvas id="pxr" width="32" height="32" aria-hidden="true"></canvas></div></div>' +
        '<div class="panel"><span class="rl">' + H.T(PX.vector) + '</span><div class="zwin"><svg id="pxv" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="#f42a41"/></svg></div></div></div><div id="pxwin" aria-live="polite"></div>';
    },
    init: function (el, s, H, saved, save) {
      var tried = (saved.tried || []).slice(), maxZ = saved.maxZ || 1, done = !!saved.done, cur = 20;
      var cv = el.querySelector("#pxc"), info = el.querySelector("#pxinfo"), z = el.querySelector("#pxz"), zv = el.querySelector("#pxzv"), rc = el.querySelector("#pxr"), sv = el.querySelector("#pxv"), win = el.querySelector("#pxwin");
      function ctx(c) { try { return c.getContext && c.getContext("2d"); } catch (e) { return null; } }
      function drawFlag(w) {
        var h = Math.round(w * 0.6), c = ctx(cv);
        if (c) {
          var off = document.createElement("canvas"); off.width = w; off.height = h; var o = ctx(off);
          if (o) {
            var img = o.createImageData(w, h);
            for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var col = flagAt((x + 0.5) / w, (y + 0.5) / h), i = (y * w + x) * 4; img.data[i] = col[0]; img.data[i + 1] = col[1]; img.data[i + 2] = col[2]; img.data[i + 3] = 255; }
            o.putImageData(img, 0, 0); c.imageSmoothingEnabled = false; c.clearRect(0, 0, 300, 180); c.drawImage(off, 0, 0, 300, 180);
          }
        }
        info.innerHTML = "<p><b>" + H.T(PX.res) + ":</b> " + H.num(w) + " × " + H.num(h) + " · <b>" + H.T(PX.count) + ":</b> " + H.num(w * h) + "</p><p><b>" + H.T(PX.size) + ":</b> " + kb(w * h * 3, H) + "</p>";
        el.querySelectorAll("[data-px]").forEach(function (bt) { bt.classList.toggle("on", +bt.getAttribute("data-px") === w); bt.setAttribute("aria-pressed", +bt.getAttribute("data-px") === w ? "true" : "false"); });
      }
      function drawZoom() {
        var k = +z.value; zv.textContent = H.num(k) + "×";
        var c = ctx(rc);
        if (c) {
          var img = c.createImageData(32, 32);
          for (var y = 0; y < 32; y++) for (var x = 0; x < 32; x++) { var dx = x + 0.5 - 16, dy = y + 0.5 - 16, inC = dx * dx + dy * dy <= 144, i = (y * 32 + x) * 4; img.data[i] = inC ? 244 : 255; img.data[i + 1] = inC ? 42 : 255; img.data[i + 2] = inC ? 65 : 255; img.data[i + 3] = inC ? 255 : 0; }
          c.putImageData(img, 0, 0);
        }
        var n = 160 * k, sz = n + "px", left = "calc(50% - " + Math.round(n * 28 / 32) + "px)", top = "calc(50% - " + Math.round(n / 2) + "px)";
        [rc, sv].forEach(function (e2) { e2.style.width = e2.style.height = sz; e2.style.left = left; e2.style.top = top; });
      }
      function state() {
        if (!done && tried.length >= 3 && maxZ >= 4) { done = true; }
        save({tried: tried, maxZ: maxZ, done: done});
        win.innerHTML = done ? '<p class="win">' + H.T(PX.win) + "</p>" : '<p class="hint">' + H.T(PX.tryMore) + "</p>";
      }
      function onClick(e) { var bt = e.target.closest("[data-px]"); if (!bt) return; cur = +bt.getAttribute("data-px"); if (tried.indexOf(cur) < 0) tried.push(cur); drawFlag(cur); state(); }
      function onZoom() { maxZ = Math.max(maxZ, +z.value); drawZoom(); state(); }
      el.addEventListener("click", onClick); z.addEventListener("input", onZoom);
      drawFlag(cur); drawZoom(); win.innerHTML = done ? '<p class="win">' + H.T(PX.win) + "</p>" : '<p class="hint">' + H.T(PX.tryMore) + "</p>";
      return function () { el.removeEventListener("click", onClick); z.removeEventListener("input", onZoom); };
    }
  };

  /* ================= Paint lab: draw the flag with paint tools ================= */
  var PNT = {
    intro: b("এটা একটা ছোট পেইন্ট প্রোগ্রাম। প্রতিটা ঘর একটা পিক্সেল। টুল আর রং বেছে ঘরে চাপ দাও বা আঙুল টেনে আঁকো। কাজ: আমাদের জাতীয় পতাকা আঁকা।", "This is a small paint program. Each square is a pixel. Pick a tool and a colour, then tap squares or drag to draw. Your job: draw our national flag."),
    tools: b("টুল", "Tools"), colours: b("রং", "Colours"),
    pen: b("✏️ পেনসিল", "✏️ Pencil"), fill: b("🪣 রং ঢালা", "🪣 Fill"), eraser: b("🧽 রবার", "🧽 Eraser"),
    ghost: b("আবছা ছবি দেখাও", "Show a faint guide"), clear: b("সব মুছে ফেলো", "Clear all"), undo: b("↶ আনডু", "↶ Undo"),
    tip: b("কৌশল: আগে রং ঢালা টুলে সবুজ নিয়ে একবার চাপ দাও, পুরো পটভূমি একসাথে সবুজ হবে। তারপর পেনসিলে লাল দিয়ে বৃত্ত আঁকো। বৃত্তটা মাঝখানের একটু বাঁয়ে।", "Tip: take green with the Fill tool and tap once to colour the whole background. Then draw the circle in red with the Pencil. The circle sits a little left of centre."),
    match: b("মিলেছে", "Match"),
    win: b("দারুণ, পতাকা তৈরি! তুমি পেইন্টের আসল কৌশলগুলো ব্যবহার করলে: রং ঢালা দিয়ে বড় জায়গা এক চাপে, পেনসিল দিয়ে খুঁটিনাটি, ভুল হলে রবার বা আনডু।", "Great, the flag is done! You used the real tricks of a paint program: Fill for big areas in one tap, Pencil for details, and Eraser or Undo for mistakes.")
  };
  var PNTW = 20, PNTH = 12, PNTCOL = ["#006a4e", "#f42a41", "#ffffff", "#ffd23f", "#2f6fdf", "#222222", "#ff8a3d", "#8b5a2b"];
  var PNTNAME = [b("সবুজ", "Green"), b("লাল", "Red"), b("সাদা", "White"), b("হলুদ", "Yellow"), b("নীল", "Blue"), b("কালো", "Black"), b("কমলা", "Orange"), b("বাদামি", "Brown")];
  function ptTarget() { var t = []; for (var y = 0; y < PNTH; y++) for (var x = 0; x < PNTW; x++) t.push(flagAt((x + 0.5) / PNTW, (y + 0.5) / PNTH)[0] === 244 ? 1 : 0); return t; }
  var paint = {
    html: function (s, H) {
      var cells = ""; for (var i = 0; i < PNTW * PNTH; i++) cells += '<button type="button" class="pc" data-c="' + i + '" aria-label="' + H.num(i % PNTW + 1) + ", " + H.num(Math.floor(i / PNTW) + 1) + '"></button>';
      return "<p>" + H.R(PNT.intro) + '</p><div class="row" role="group" aria-label="' + H.esc(H.L(PNT.tools)) + '">' +
        ["pen", "fill", "eraser"].map(function (t) { return '<button type="button" class="chip" data-pt="' + t + '" aria-pressed="false">' + H.T(PNT[t]) + "</button>"; }).join("") +
        '<button type="button" class="chip" data-pt="undo">' + H.T(PNT.undo) + "</button></div>" +
        '<div class="row pal" role="group" aria-label="' + H.esc(H.L(PNT.colours)) + '">' + PNTCOL.map(function (c, i) { return '<button type="button" class="sw" data-pcol="' + i + '" style="background:' + c + '" aria-label="' + H.esc(H.L(PNTNAME[i])) + '" aria-pressed="false"></button>'; }).join("") + "</div>" +
        '<div class="pgrid" id="pgrid" style="grid-template-columns:repeat(' + PNTW + ',1fr)">' + cells + "</div>" +
        '<div class="row"><button type="button" class="btn ghost small" data-pt="ghost" aria-pressed="false">' + H.T(PNT.ghost) + '</button><button type="button" class="btn ghost small" data-pt="clear">' + H.T(PNT.clear) + "</button></div>" +
        '<p class="hint">' + H.T(PNT.tip) + '</p><div id="ptwin" aria-live="polite"></div>';
    },
    init: function (el, s, H, saved, save) {
      var T = ptTarget(), g = (saved.g && saved.g.length === PNTW * PNTH) ? saved.g.slice() : [], done = !!saved.done, tool = "fill", col = 0, ghost = false, down = false, hist = [];
      for (var i = g.length; i < PNTW * PNTH; i++) g.push(-1);
      var grid = el.querySelector("#pgrid"), win = el.querySelector("#ptwin"), cells = el.querySelectorAll(".pc");
      function score() { var ok = 0; for (var i = 0; i < g.length; i++) if ((T[i] ? 1 : 0) === g[i]) ok++; return Math.round(ok * 100 / g.length); }
      function draw() {
        cells.forEach(function (c, i) { c.style.background = g[i] < 0 ? "" : PNTCOL[g[i]]; c.classList.toggle("gh", ghost && !!T[i]); });
        el.querySelectorAll("[data-pt]").forEach(function (bt) { var t = bt.getAttribute("data-pt"); if (t === "pen" || t === "fill" || t === "eraser") { bt.classList.toggle("on", t === tool); bt.setAttribute("aria-pressed", t === tool ? "true" : "false"); } if (t === "ghost") bt.setAttribute("aria-pressed", ghost ? "true" : "false"); });
        el.querySelectorAll("[data-pcol]").forEach(function (bt) { var on = +bt.getAttribute("data-pcol") === col; bt.classList.toggle("on", on); bt.setAttribute("aria-pressed", on ? "true" : "false"); });
        var sc = score();
        if (!done && sc >= 92) { done = true; }
        win.innerHTML = done ? '<p class="win">' + H.T(PNT.win) + "</p>" : '<p class="hint"><b>' + H.T(PNT.match) + ":</b> " + H.num(sc) + "%</p>";
      }
      function keep() { save({g: g, done: done}); }
      function fillAt(i) {
        var from = g[i], to = col; if (from === to) return;
        var st = [i], seen = {};
        while (st.length) { var j = st.pop(); if (seen[j] || g[j] !== from) continue; seen[j] = 1; g[j] = to; var x = j % PNTW, y = Math.floor(j / PNTW);
          if (x > 0) st.push(j - 1); if (x < PNTW - 1) st.push(j + 1); if (y > 0) st.push(j - PNTW); if (y < PNTH - 1) st.push(j + PNTW); }
      }
      function act(i, first) {
        if (first) { hist.push(g.slice()); if (hist.length > 30) hist.shift(); }
        if (tool === "fill") { if (first) fillAt(i); }
        else g[i] = tool === "eraser" ? -1 : col;
        draw(); keep();
      }
      function cellOf(e) { var t = e.target && e.target.closest ? e.target.closest(".pc") : null; return t ? +t.getAttribute("data-c") : -1; }
      function onDown(e) { var i = cellOf(e); if (i < 0) return; down = true; act(i, true); if (e.preventDefault && e.pointerType === "touch") e.preventDefault(); }
      function onMove(e) {
        if (!down || tool === "fill") return;
        var t = document.elementFromPoint ? document.elementFromPoint(e.clientX, e.clientY) : null; var c = t && t.closest ? t.closest(".pc") : null;
        if (c && grid.contains(c)) act(+c.getAttribute("data-c"), false);
      }
      function onUp() { down = false; }
      function onClick(e) {
        var bt = e.target.closest("[data-pt]");
        if (bt) { var t = bt.getAttribute("data-pt");
          if (t === "undo") { if (hist.length) g = hist.pop(); }
          else if (t === "ghost") ghost = !ghost;
          else if (t === "clear") { hist.push(g.slice()); for (var i = 0; i < g.length; i++) g[i] = -1; }
          else tool = t;
          draw(); keep(); return; }
        var cb = e.target.closest("[data-pcol]"); if (cb) { col = +cb.getAttribute("data-pcol"); if (tool === "eraser") tool = "pen"; draw(); return; }
        if (e.detail === 0) { var k = cellOf(e); if (k >= 0) act(k, true); }
      }
      var hasPtr = typeof window.PointerEvent === "function";
      if (hasPtr) { grid.addEventListener("pointerdown", onDown); window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp); }
      else grid.addEventListener("mousedown", onDown);
      if (!hasPtr) window.addEventListener("mouseup", onUp);
      el.addEventListener("click", onClick);
      draw();
      return function () { el.removeEventListener("click", onClick); grid.removeEventListener("pointerdown", onDown); grid.removeEventListener("mousedown", onDown); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); window.removeEventListener("mouseup", onUp); };
    }
  };

  /* ================= Binary switches lab ================= */
  var BS = {
    intro: b("প্রতিটি সুইচ একটা বিট। চালু (১) করলে ওপরে লেখা স্থানীয় মান যোগ হয়। সুইচ টিপে লক্ষ্যের সংখ্যাটা বানাও।", "Each switch is one bit. Turning it on (1) adds the place value shown above it. Flip switches to make the target number."),
    target: b("লক্ষ্য", "Target"), now: b("এখন", "Now"),
    dec: b("দশমিক", "Decimal"), bin: b("বাইনারি", "Binary"), oct: b("অক্টাল (৩ বিট করে ভাগ)", "Octal (groups of 3 bits)"), hex: b("হেক্সাডেসিমেল (৪ বিট করে ভাগ)", "Hexadecimal (groups of 4 bits)"),
    hit: b("মিলেছে! পরের সংখ্যা।", "Got it! Next number."),
    clear: b("সব বন্ধ", "All off"),
    win: b("তিনটাই মিলেছে। খেয়াল করো: বাইনারিকে ডান দিক থেকে ৩টি করে ভাগ করলে অক্টাল, ৪টি করে ভাগ করলে হেক্সাডেসিমেল পাওয়া যায়।", "All three done. Notice: split the binary into groups of 3 from the right for octal, and groups of 4 for hexadecimal.")
  };
  var BS_T = [45, 200, 7];
  function grp(bits, n) { var s = bits; while (s.length % n) s = "0" + s; var out = []; for (var i = 0; i < s.length; i += n) out.push(s.slice(i, i + n)); return out; }
  var binary = {
    html: function (s, H) {
      var sw = ""; for (var i = 7; i >= 0; i--) sw += '<button type="button" class="bsw" data-bit="' + i + '" aria-pressed="false"><small>' + H.num(Math.pow(2, i)) + "</small><b>0</b></button>";
      return "<p>" + H.R(BS.intro) + '</p><p class="bstar" id="bst" aria-live="polite"></p><div class="bsrow">' + sw + '</div><div class="row"><button class="btn ghost small" data-bs="clear">' + H.T(BS.clear) + '</button></div><div class="panel" id="bsout"></div><div id="bswin" aria-live="polite"></div>';
    },
    init: function (el, s, H, saved, save) {
      var step = saved.step || 0, done = !!saved.done, val = 0, msg = "";
      var st = el.querySelector("#bst"), out = el.querySelector("#bsout"), win = el.querySelector("#bswin");
      function draw() {
        el.querySelectorAll(".bsw").forEach(function (bt) { var on = (val >> +bt.getAttribute("data-bit")) & 1; bt.classList.toggle("on", !!on); bt.setAttribute("aria-pressed", on ? "true" : "false"); bt.querySelector("b").textContent = on ? "1" : "0"; });
        var bits = val.toString(2), b8 = ("00000000" + bits).slice(-8);
        st.innerHTML = done ? "" : "<b>" + H.T(BS.target) + ":</b> " + H.num(BS_T[step]) + " &nbsp;·&nbsp; <b>" + H.T(BS.now) + ":</b> " + H.num(val);
        out.innerHTML = "<p><b>" + H.T(BS.dec) + ":</b> " + H.num(val) + "</p><p><b>" + H.T(BS.bin) + ":</b> <code>" + b8 + "</code></p>" +
          "<p><b>" + H.T(BS.oct) + ":</b> <code>" + grp(bits, 3).join(" ") + "</code> → <code>" + val.toString(8) + "</code></p>" +
          "<p><b>" + H.T(BS.hex) + ":</b> <code>" + grp(bits, 4).join(" ") + "</code> → <code>" + val.toString(16).toUpperCase() + "</code></p>";
        win.innerHTML = done ? '<p class="win">' + H.T(BS.win) + "</p>" : (msg ? '<p class="win">' + msg + "</p>" : "");
      }
      function onClick(e) {
        var bt = e.target.closest(".bsw");
        if (bt) { val ^= 1 << +bt.getAttribute("data-bit"); msg = ""; if (!done && val === BS_T[step]) { step++; msg = H.T(BS.hit); if (step >= BS_T.length) { done = true; step = BS_T.length - 1; } save({step: step, done: done}); } draw(); return; }
        if (e.target.closest('[data-bs="clear"]')) { val = 0; msg = ""; draw(); }
      }
      el.addEventListener("click", onClick); draw();
      return function () { el.removeEventListener("click", onClick); };
    }
  };

  /* ================= Logic gates lab ================= */
  var GT = {
    intro: b("একটা গেট বাছো, তারপর ইনপুট A আর B টিপে বদলাও। যতগুলো সারি দেখবে, সত্যক সারণিতে সেগুলো ভরে যাবে।", "Pick a gate, then tap inputs A and B to change them. Every row you try fills in the truth table."),
    out: b("আউটপুট", "Output"), table: b("সত্যক সারণি", "Truth table"),
    explored: b("পুরো সারণি দেখা হয়েছে এমন গেট", "Gates with a complete table"),
    haH: b("চ্যালেঞ্জ: হাফ অ্যাডার", "Challenge: half adder"),
    haP: b("দুটি বিট A আর B যোগ করলে দুটি ফল আসে: যোগফল (S) আর হাতে থাকা (C)। কোন গেট কোনটা দেবে, বেছে দেখো।", "Adding two bits A and B gives two results: the sum (S) and the carry (C). Choose which gate gives each."),
    sum: b("যোগফল S", "Sum S"), carry: b("হাতে থাকা C", "Carry C"), check: b("যাচাই করো", "Check"),
    haOk: b("ঠিক! S = A ⊕ B (XOR) আর C = A · B (AND)। এই দুই গেটই হাফ অ্যাডার।", "Correct! S = A ⊕ B (XOR) and C = A · B (AND). Together they make a half adder."),
    haBad: b("এখনো মেলেনি। ১ + ১ = ১০ (বাইনারি), মানে S = ০ আর C = ১। কোন গেট শুধু তখনই ১ দেয়?", "Not yet. 1 + 1 = 10 in binary, so S = 0 and C = 1. Which gate gives 1 only then?"),
    need: b("আরও গেটের পুরো সারণি দেখো (অন্তত ৩টি) আর হাফ অ্যাডার মেলাও।", "Complete the table for more gates (at least 3) and solve the half adder."),
    win: b("চমৎকার! NAND আর NOR-কে **সর্বজনীন গেট** বলে, কারণ শুধু এদের দিয়েই বাকি সব গেট বানানো যায়।", "Excellent! NAND and NOR are called **universal gates**, because every other gate can be built from them alone.")
  };
  var GATES = {
    AND: {f: function (a, c) { return a & c; }, e: "Y = A · B"}, OR: {f: function (a, c) { return a | c; }, e: "Y = A + B"},
    NOT: {f: function (a) { return a ? 0 : 1; }, e: "Y = A'", one: true}, NAND: {f: function (a, c) { return (a & c) ? 0 : 1; }, e: "Y = (A · B)'"},
    NOR: {f: function (a, c) { return (a | c) ? 0 : 1; }, e: "Y = (A + B)'"}, XOR: {f: function (a, c) { return a ^ c; }, e: "Y = A ⊕ B"},
    XNOR: {f: function (a, c) { return (a ^ c) ? 0 : 1; }, e: "Y = (A ⊕ B)'"}
  };
  var GN = Object.keys(GATES);
  var gates = {
    html: function (s, H) {
      var opt = function (id) { return '<select id="' + id + '">' + ['<option value="">—</option>'].concat(GN.filter(function (g) { return !GATES[g].one; }).map(function (g) { return '<option value="' + g + '">' + g + "</option>"; })).join("") + "</select>"; };
      return "<p>" + H.R(GT.intro) + '</p><div class="row" role="group">' + GN.map(function (g) { return '<button class="chip" data-g="' + g + '">' + g + "</button>"; }).join("") + "</div>" +
        '<div class="gbox"><div class="gins"><button type="button" class="gin" data-in="a">A = <b>0</b></button><button type="button" class="gin" data-in="b">B = <b>0</b></button></div><div class="gname" id="gname"></div><div class="glamp" id="glamp" aria-live="polite"></div></div>' +
        '<div class="grid2"><div class="panel"><span class="rl">' + H.T(GT.table) + '</span><div id="gtt"></div></div><div class="panel"><span class="rl">' + H.T(GT.haH) + "</span><p>" + H.T(GT.haP) + '</p><div class="row"><label>' + H.T(GT.sum) + " " + opt("hsS") + "</label><label>" + H.T(GT.carry) + " " + opt("hsC") + '</label></div><div class="row"><button class="btn small" data-ha="1">' + H.T(GT.check) + '</button></div><div id="gha" aria-live="polite"></div></div></div><div id="gwin" aria-live="polite"></div>';
    },
    init: function (el, s, H, saved, save) {
      var seen = saved.seen || {}, ha = !!saved.ha, done = !!saved.done, g = "AND", a = 0, c = 0;
      function rows(name) { return GATES[name].one ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]]; }
      function full(name) { var sn = seen[name] || []; return rows(name).every(function (r) { return sn.indexOf(r.join("")) >= 0; }); }
      function nFull() { return GN.filter(full).length; }
      function persist() { if (!done && ha && nFull() >= 3) done = true; save({seen: seen, ha: ha, done: done}); }
      function draw() {
        var G = GATES[g], y = G.f(a, c), key = G.one ? String(a) : "" + a + c;
        seen[g] = seen[g] || []; if (seen[g].indexOf(key) < 0) { seen[g].push(key); persist(); }
        el.querySelectorAll("[data-g]").forEach(function (bt) { bt.classList.toggle("on", bt.getAttribute("data-g") === g); bt.classList.toggle("full", full(bt.getAttribute("data-g"))); });
        var ib = el.querySelector('[data-in="b"]'); ib.hidden = !!G.one;
        el.querySelector('[data-in="a"] b').textContent = a; ib.querySelector("b").textContent = c;
        el.querySelector('[data-in="a"]').classList.toggle("on", !!a); ib.classList.toggle("on", !!c);
        el.querySelector("#gname").innerHTML = "<b>" + g + "</b><br><code>" + H.esc(G.e) + "</code>";
        var lamp = el.querySelector("#glamp"); lamp.className = "glamp" + (y ? " on" : ""); lamp.innerHTML = H.T(GT.out) + ": <b>" + y + "</b>";
        var sn = seen[g];
        el.querySelector("#gtt").innerHTML = '<table class="tbl tt"><tr><th>A</th>' + (G.one ? "" : "<th>B</th>") + "<th>Y</th></tr>" + rows(g).map(function (r) { var k = r.join(""), vis = sn.indexOf(k) >= 0, cur = k === key; return "<tr" + (cur ? ' class="now"' : "") + "><td>" + r.join("</td><td>") + "</td><td>" + (vis ? G.f(r[0], r[1]) : "?") + "</td></tr>"; }).join("") + "</table>" +
          '<p class="hint">' + H.T(GT.explored) + ": " + H.num(nFull()) + " / " + H.num(GN.length) + "</p>";
        el.querySelector("#gwin").innerHTML = done ? '<p class="win">' + H.R(GT.win) + "</p>" : '<p class="hint">' + H.T(GT.need) + "</p>";
      }
      function checkHA() {
        var sG = el.querySelector("#hsS").value, cG = el.querySelector("#hsC").value, ok = sG === "XOR" && cG === "AND";
        if (ok) { ha = true; persist(); }
        el.querySelector("#gha").innerHTML = ok ? '<p class="win">' + H.T(GT.haOk) + "</p>" : '<p class="err">' + H.T(GT.haBad) + "</p>";
        draw();
      }
      function onClick(e) {
        var t = e.target.closest("[data-g]"); if (t) { g = t.getAttribute("data-g"); if (GATES[g].one) c = 0; draw(); return; }
        var i = e.target.closest("[data-in]"); if (i) { if (i.getAttribute("data-in") === "a") a ^= 1; else c ^= 1; draw(); return; }
        if (e.target.closest("[data-ha]")) checkHA();
      }
      el.addEventListener("click", onClick);
      if (ha) { el.querySelector("#hsS").value = "XOR"; el.querySelector("#hsC").value = "AND"; el.querySelector("#gha").innerHTML = '<p class="win">' + H.T(GT.haOk) + "</p>"; }
      draw();
      return function () { el.removeEventListener("click", onClick); };
    }
  };

  /* ================= Live HTML editor lab ================= */
  var HT = {
    intro: b("বাঁয়ে HTML লেখো, ডানে সঙ্গে সঙ্গে ওয়েবপেজটা দেখো। তোমার কলেজের বিজ্ঞান ক্লাবের একটা ছোট পাতা বানাও।", "Write HTML on the left and see the web page on the right straight away. Build a small page for your college science club."),
    code: b("তোমার কোড", "Your code"), view: b("ব্রাউজারে যেমন দেখাবে", "How a browser shows it"),
    reset: b("শুরুর কোডে ফেরো", "Back to the starting code"),
    tasks: b("কাজের তালিকা", "Your tasks"),
    t: [
      b("`<h1>` দিয়ে ক্লাবের নাম শিরোনাম হিসেবে দাও", "Give the club's name as a heading with `<h1>`"),
      b("`<p>` দিয়ে ক্লাব নিয়ে একটা অনুচ্ছেদ লেখো", "Write a paragraph about the club with `<p>`"),
      b("`<ul>` আর `<li>` দিয়ে অন্তত তিনটি কার্যক্রমের তালিকা", "List at least three activities with `<ul>` and `<li>`"),
      b("`<a href=\"…\">` দিয়ে একটা লিংক", "Add a link with `<a href=\"…\">`"),
      b("`<table>` দিয়ে অন্তত দুই সারির একটা সারণি (`<tr>`, `<td>`)", "A table with at least two rows using `<table>`, `<tr>` and `<td>`")
    ],
    start: "<!DOCTYPE html>\n<html>\n<head>\n  <title>Science Club</title>\n</head>\n<body>\n\n  <!-- write here -->\n\n</body>\n</html>",
    win: b("দারুণ! তুমি হাতে লিখে একটা আস্ত ওয়েবপেজ বানালে। এটাকে .html নামে সেভ করলে যেকোনো ব্রাউজারে খোলা যাবে।", "Great! You built a whole web page by hand. Save it with a .html name and any browser can open it."),
    note: b("নিরাপত্তার জন্য এখানে স্ক্রিপ্ট চলে না।", "Scripts don't run here, for safety.")
  };
  function htChecks(src) {
    var d; try { d = new DOMParser().parseFromString(src, "text/html"); } catch (e) { return [false, false, false, false, false]; }
    function txt(sel) { var e = d.querySelector(sel); return !!(e && e.textContent.trim()); }
    var ul = d.querySelector("ul"), tb = d.querySelector("table");
    return [txt("h1"), txt("p"), !!(ul && ul.querySelectorAll("li").length >= 3), !!d.querySelector("a[href]"), !!(tb && tb.querySelectorAll("tr").length >= 2 && tb.querySelector("td"))];
  }
  var htmlLab = {
    html: function (s, H) {
      return "<p>" + H.R(HT.intro) + '</p><div class="htwrap"><div><label class="rl" for="hted">' + H.T(HT.code) + '</label><textarea id="hted" class="hted" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></div>' +
        '<div><span class="rl">' + H.T(HT.view) + '</span><iframe id="htview" class="htview" sandbox="" title="' + H.esc(H.L(HT.view)) + '"></iframe><p class="hint">' + H.T(HT.note) + "</p></div></div>" +
        '<div class="row"><button class="btn ghost small" data-ht="reset">' + H.T(HT.reset) + "</button></div>" +
        '<div class="panel"><span class="rl">' + H.T(HT.tasks) + '</span><ol class="shtasks">' + HT.t.map(function (x, i) { return '<li data-t="' + i + '">' + H.R(x) + "</li>"; }).join("") + '</ol></div><div id="htwin" aria-live="polite"></div>';
    },
    init: function (el, s, H, saved, save) {
      var ed = el.querySelector("#hted"), fr = el.querySelector("#htview"), done = !!saved.done, timer = null;
      ed.value = saved.src || HT.start;
      function run() {
        var src = ed.value;
        fr.setAttribute("srcdoc", src);
        var ok = htChecks(src);
        el.querySelectorAll(".shtasks li").forEach(function (li, i) { li.classList.toggle("ok", ok[i]); });
        if (!done && ok.every(Boolean)) done = true;
        save({src: src, done: done});
        el.querySelector("#htwin").innerHTML = done ? '<p class="win">' + H.T(HT.win) + "</p>" : "";
      }
      function onInput() { clearTimeout(timer); timer = setTimeout(run, 300); }
      function onKey(e) { if (e.key === "Tab") { e.preventDefault(); var p = ed.selectionStart; ed.value = ed.value.slice(0, p) + "  " + ed.value.slice(ed.selectionEnd); ed.selectionStart = ed.selectionEnd = p + 2; onInput(); } }
      function onClick(e) { if (e.target.closest('[data-ht="reset"]')) { ed.value = HT.start; run(); } }
      ed.addEventListener("input", onInput); ed.addEventListener("keydown", onKey); el.addEventListener("click", onClick); run();
      return function () { clearTimeout(timer); ed.removeEventListener("input", onInput); ed.removeEventListener("keydown", onKey); el.removeEventListener("click", onClick); };
    },
    checks: htChecks
  };

  /* ================= SQL query lab ================= */
  var SQ = {
    intro: b("নিচে কলেজের student টেবিল। SQL লিখে \"চালাও\" চাপো, ফল সঙ্গে সঙ্গে নিচে আসবে। কাজের তালিকা ধরে এগোও।", "Below is the college's student table. Write SQL and press \"Run\"; the result appears straight away. Work through the task list."),
    run: b("চালাও", "Run"), table: b("পুরো টেবিল: student", "The whole table: student"), result: b("ফলাফল", "Result"),
    rows: b("টি সারি", " rows"), tasks: b("কাজের তালিকা", "Your tasks"),
    t: [
      b("পুরো টেবিল দেখাও: `SELECT * FROM student`", "Show the whole table: `SELECT * FROM student`"),
      b("শুধু name আর gpa কলাম দেখাও", "Show only the name and gpa columns"),
      b("যাদের gpa 4.5 বা তার বেশি, শুধু তাদের দেখাও", "Show only students whose gpa is 4.5 or more"),
      b("Dhaka জেলার শিক্ষার্থীদের নাম অনুযায়ী সাজিয়ে দেখাও", "Show students from Dhaka, sorted by name"),
      b("যাদের নাম S দিয়ে শুরু, তাদের দেখাও (LIKE ব্যবহার করো)", "Show students whose name starts with S (use LIKE)"),
      b("Science গ্রুপের শিক্ষার্থীদের gpa অনুযায়ী বড় থেকে ছোট সাজাও", "Show Science students sorted by gpa, highest first")
    ],
    win: b("চমৎকার! তুমি এখন ডেটাবেজ থেকে নিজের প্রশ্নের উত্তর বের করতে পারো। বাস্তবের ডেটাবেজেও ঠিক এই SQL চলে।", "Excellent! You can now get answers to your own questions out of a database. Real databases run exactly this SQL."),
    errs: {
      syntax: b("বুঝতে পারিনি এখানে: ", "I couldn't understand this part: "),
      table: b("এই নামে কোনো টেবিল নেই: ", "There is no table called: "),
      col: b("এই নামে কোনো কলাম নেই: ", "There is no column called: "),
      only: b("এই ল্যাবে শুধু SELECT চালানো যায়।", "Only SELECT queries run in this lab."),
      quote: b("লেখার মান একক উদ্ধৃতিতে রাখো, যেমন 'Dhaka'।", "Put text values in single quotes, like 'Dhaka'.")
    },
    start: "SELECT * FROM student;"
  };
  var SQ_COLS = ["roll", "name", "district", "grp", "gpa"];
  var SQ_ROWS = [
    [101, "Sadia", "Dhaka", "Science", 5.00], [102, "Rakib", "Khulna", "Commerce", 4.25], [103, "Tania", "Dhaka", "Humanities", 3.75],
    [104, "Sabbir", "Sylhet", "Science", 4.50], [105, "Nusrat", "Rajshahi", "Science", 4.83], [106, "Arif", "Dhaka", "Commerce", 3.50],
    [107, "Shuvo", "Khulna", "Humanities", 4.00], [108, "Mitu", "Dhaka", "Science", 4.17]
  ].map(function (r) { var o = {}; SQ_COLS.forEach(function (c, i) { o[c] = r[i]; }); return o; });
  function sqErr(kind, extra) { var e = new Error(kind); e.kind = kind; e.extra = extra || ""; return e; }
  function sqTok(src) {
    var t = [], i = 0, m;
    while (i < src.length) {
      var s = src.slice(i);
      if ((m = /^\s+/.exec(s))) { i += m[0].length; continue; }
      if ((m = /^--[^\n]*/.exec(s))) { i += m[0].length; continue; }
      if ((m = /^[0-9]+(\.[0-9]+)?/.exec(s))) { t.push({k: "num", v: parseFloat(m[0])}); i += m[0].length; continue; }
      if ((m = /^[A-Za-z_][A-Za-z_0-9]*/.exec(s))) { t.push({k: "id", v: m[0], u: m[0].toUpperCase()}); i += m[0].length; continue; }
      if (s[0] === "'") { var j = s.indexOf("'", 1); if (j < 0) throw sqErr("quote"); t.push({k: "str", v: s.slice(1, j)}); i += j + 1; continue; }
      if (s[0] === '"' || s[0] === "‘" || s[0] === "’" || s[0] === "“") throw sqErr("quote");
      if ((m = /^(<=|>=|<>|!=|=|<|>|,|\*|\(|\)|;)/.exec(s))) { t.push({k: "op", v: m[0]}); i += m[0].length; continue; }
      throw sqErr("syntax", s.slice(0, 12));
    }
    return t;
  }
  function sqRun(src) {
    var t = sqTok(src), p = 0;
    function peek() { return t[p]; }
    function kw(w) { var x = t[p]; if (x && x.k === "id" && x.u === w) { p++; return true; } return false; }
    function need(w) { if (!kw(w)) throw sqErr("syntax", t[p] ? String(t[p].v) : "…"); }
    function op(v) { var x = t[p]; if (x && x.k === "op" && x.v === v) { p++; return true; } return false; }
    function col() { var x = t[p]; if (!x || x.k !== "id") throw sqErr("syntax", x ? String(x.v) : "…"); p++; var c = x.v.toLowerCase(); if (SQ_COLS.indexOf(c) < 0) throw sqErr("col", x.v); return c; }
    if (!t.length) throw sqErr("syntax", "…");
    if (!(t[0].k === "id" && t[0].u === "SELECT")) { if (t[0].k === "id" && /^(INSERT|UPDATE|DELETE|DROP|CREATE|ALTER)$/.test(t[0].u)) throw sqErr("only"); throw sqErr("syntax", String(t[0].v)); }
    p = 1;
    var cols = [];
    if (op("*")) cols = SQ_COLS.slice(); else { do { cols.push(col()); } while (op(",")); }
    need("FROM");
    var tb = t[p]; if (!tb || tb.k !== "id") throw sqErr("syntax", "…"); p++;
    if (tb.v.toLowerCase() !== "student") throw sqErr("table", tb.v);
    function val() {
      var x = t[p]; if (!x) throw sqErr("syntax", "…");
      if (x.k === "num" || x.k === "str") { p++; return function () { return x.v; }; }
      var c = col(); return function (r) { return r[c]; };
    }
    function cmp() {
      if (op("(")) { var e = orE(); if (!op(")")) throw sqErr("syntax", "("); return e; }
      if (kw("NOT")) { var n = cmp(); return function (r) { return !n(r); }; }
      var a = val();
      if (kw("LIKE")) { var s = t[p]; if (!s || s.k !== "str") throw sqErr("quote"); p++;
        var re = new RegExp("^" + s.v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".") + "$", "i");
        return function (r) { return re.test(String(a(r))); }; }
      var o = t[p]; if (!o || o.k !== "op" || !/^(<=|>=|<>|!=|=|<|>)$/.test(o.v)) throw sqErr("syntax", o ? String(o.v) : "…"); p++;
      var c = val();
      return function (r) {
        var x = a(r), y = c(r);
        if (typeof x === "string" && typeof y === "string") { x = x.toLowerCase(); y = y.toLowerCase(); }
        switch (o.v) { case "=": return x == y; case "<>": case "!=": return x != y; case "<": return x < y; case ">": return x > y; case "<=": return x <= y; default: return x >= y; }
      };
    }
    function andE() { var l = cmp(); while (kw("AND")) { var r = cmp(), L = l; l = (function (L, r) { return function (x) { return L(x) && r(x); }; })(L, r); } return l; }
    function orE() { var l = andE(); while (kw("OR")) { var r = andE(), L = l; l = (function (L, r) { return function (x) { return L(x) || r(x); }; })(L, r); } return l; }
    var where = null, order = [], limit = null;
    if (kw("WHERE")) where = orE();
    if (kw("ORDER")) { need("BY"); do { var c = col(), d = 1; if (kw("DESC")) d = -1; else kw("ASC"); order.push([c, d]); } while (op(",")); }
    if (kw("LIMIT")) { var n = t[p]; if (!n || n.k !== "num") throw sqErr("syntax", "LIMIT"); p++; limit = n.v; }
    op(";");
    if (p < t.length) throw sqErr("syntax", String(t[p].v));
    var rows = SQ_ROWS.filter(function (r) { return !where || where(r); });
    if (order.length) rows = rows.slice().sort(function (x, y) { for (var i = 0; i < order.length; i++) { var c = order[i][0], a = x[c], b2 = y[c]; if (a < b2) return -order[i][1]; if (a > b2) return order[i][1]; } return 0; });
    if (limit != null) rows = rows.slice(0, limit);
    return {cols: cols, rows: rows};
  }
  function sqSig(res) { return res.cols.join(",") + "|" + res.rows.map(function (r) { return r.roll; }).join(","); }
  var SQ_WANT = [
    "SELECT * FROM student",
    "SELECT name, gpa FROM student",
    "SELECT * FROM student WHERE gpa >= 4.5",
    "SELECT * FROM student WHERE district = 'Dhaka' ORDER BY name",
    "SELECT * FROM student WHERE name LIKE 'S%'",
    "SELECT * FROM student WHERE grp = 'Science' ORDER BY gpa DESC"
  ];
  function sqCheck(res) {
    return SQ_WANT.map(function (q, i) {
      var w = sqRun(q);
      if (i === 1) return res.cols.length === 2 && res.cols.indexOf("name") >= 0 && res.cols.indexOf("gpa") >= 0 && res.rows.length === SQ_ROWS.length;
      var sameRows = res.rows.map(function (r) { return r.roll; }).join(",") === w.rows.map(function (r) { return r.roll; }).join(",");
      if (i === 2 || i === 4) { var a = res.rows.map(function (r) { return r.roll; }).sort().join(","), bb = w.rows.map(function (r) { return r.roll; }).sort().join(","); return a === bb && res.rows.length > 0; }
      if (i === 0) return sqSig(res) === sqSig(w);
      return sameRows;
    });
  }
  function sqTable(H, res) {
    return '<div class="tscroll"><table class="tbl sqtbl"><tr>' + res.cols.map(function (c) { return "<th>" + H.esc(c) + "</th>"; }).join("") + "</tr>" +
      res.rows.map(function (r) { return "<tr>" + res.cols.map(function (c) { var v = r[c]; return "<td>" + H.esc(typeof v === "number" && c === "gpa" ? v.toFixed(2) : v) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div>";
  }
  var sqlLab = {
    html: function (s, H) {
      return "<p>" + H.R(SQ.intro) + '</p><details class="panel"><summary class="rl">' + H.T(SQ.table) + "</summary>" + sqTable(H, {cols: SQ_COLS, rows: SQ_ROWS}) + "</details>" +
        '<label class="rl" for="sqed">SQL</label><textarea id="sqed" class="hted sqed" spellcheck="false" autocapitalize="off" autocomplete="off" rows="3"></textarea>' +
        '<div class="row"><button class="btn" data-sq="run">▶ ' + H.T(SQ.run) + '</button><span class="hint">Ctrl + Enter</span></div>' +
        '<div id="sqout" class="sqout" aria-live="polite"></div>' +
        '<div class="panel"><span class="rl">' + H.T(SQ.tasks) + '</span><ol class="shtasks">' + SQ.t.map(function (x, i) { return '<li data-t="' + i + '">' + H.R(x) + "</li>"; }).join("") + '</ol></div><div id="sqwin" aria-live="polite"></div>';
    },
    init: function (el, s, H, saved, save) {
      var ed = el.querySelector("#sqed"), out = el.querySelector("#sqout"), got = (saved.got || []).slice(), done = !!saved.done;
      ed.value = saved.src || SQ.start;
      function paint() {
        el.querySelectorAll(".shtasks li").forEach(function (li, i) { li.classList.toggle("ok", !!got[i]); });
        el.querySelector("#sqwin").innerHTML = done ? '<p class="win">' + H.T(SQ.win) + "</p>" : "";
      }
      function run() {
        var src = ed.value, res;
        try { res = sqRun(src); } catch (e) {
          var k = SQ.errs[e.kind] ? e.kind : "syntax";
          out.innerHTML = '<p class="err">' + H.T(SQ.errs[k]) + (e.extra ? "<code>" + H.esc(e.extra) + "</code>" : "") + "</p>";
          save({src: src, got: got, done: done}); return;
        }
        out.innerHTML = '<span class="rl">' + H.T(SQ.result) + " · " + H.num(res.rows.length) + H.T(SQ.rows) + "</span>" + sqTable(H, res);
        sqCheck(res).forEach(function (ok, i) { if (ok) got[i] = true; });
        if (!done && SQ.t.every(function (x, i) { return got[i]; })) done = true;
        save({src: src, got: got, done: done}); paint();
      }
      function onClick(e) { if (e.target.closest('[data-sq="run"]')) run(); }
      function onKey(e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); } }
      el.addEventListener("click", onClick); ed.addEventListener("keydown", onKey); paint();
      return function () { el.removeEventListener("click", onClick); ed.removeEventListener("keydown", onKey); };
    },
    run: sqRun
  };

  /* ================= Network topology lab ================= */
  var TP = {
    intro: b("একটা টপোলজি বাছো, তারপর যেকোনো তারে চাপ দিয়ে সেটা কেটে দাও। দেখো কোন কোন কম্পিউটার এখনো যোগাযোগ করতে পারে। চারটি টপোলজিতেই অন্তত একটা তার কেটে দেখো।", "Pick a topology, then press any cable to cut it. See which computers can still talk. Cut at least one cable in all four topologies."),
    names: {bus: b("বাস", "Bus"), ring: b("রিং", "Ring"), star: b("স্টার", "Star"), mesh: b("মেশ", "Mesh")},
    fix: b("সব তার জোড়া লাগাও", "Repair all cables"),
    cables: b("মোট তার", "Cables"), cut: b("কাটা তার", "Cut"), alive: b("যোগাযোগ করতে পারছে", "Can still talk"),
    hub: b("হাব/সুইচ", "Hub/switch"),
    msg: {
      ok: b("সব কম্পিউটার সবার সাথে যুক্ত।", "Every computer can reach every other."),
      busMain: b("মূল তার (ব্যাকবোন) কাটা: সিগন্যাল আর ঠিকমতো চলতে পারে না, তাই পুরো নেটওয়ার্ক অচল।", "The main cable (backbone) is cut: the signal can't travel properly, so the whole network stops."),
      busDrop: b("শুধু একটা কম্পিউটারের সংযোগ কাটা, বাকিরা ঠিক আছে।", "Only one computer's connection is cut; the rest are fine."),
      ring: b("রিংয়ে ডেটা একদিকে ঘুরে ঘুরে যায়। একটা জায়গায় কাটলেই চক্র ভেঙে যায়, তাই পুরো নেটওয়ার্ক অচল।", "In a ring, data travels one way round. One cut breaks the circle, so the whole network stops."),
      starSpoke: b("শুধু যে কম্পিউটারের তার কাটা, সে-ই বিচ্ছিন্ন। বাকিরা হাবের মাধ্যমে ঠিকই কথা বলছে।", "Only the computer whose cable was cut is cut off. The rest still talk through the hub."),
      starHub: b("কেন্দ্রের হাব বা সুইচ নষ্ট, তাই কেউ কারও সাথে কথা বলতে পারছে না। স্টারের দুর্বলতা এখানেই।", "The central hub or switch has failed, so nobody can talk. That's the weak point of a star."),
      mesh: b("মেশে প্রতিটি কম্পিউটার সবার সাথে সরাসরি যুক্ত, তাই একটা তার কাটলেও অন্য পথে ডেটা যায়। খরচ বেশি, কিন্তু সবচেয়ে নির্ভরযোগ্য।", "In a mesh every computer links directly to every other, so data takes another path when one cable is cut. Costly, but the most reliable."),
      meshCut: b("এতগুলো তার কাটায় কিছু কম্পিউটার আলাদা হয়ে গেছে।", "So many cables are cut that some computers are now cut off.")
    },
    win: b("চারটি টপোলজিই পরীক্ষা করা হলো। মনে রাখো: বাস আর রিং সস্তা কিন্তু একটা ত্রুটিতে সব অচল; স্টারে হাবই মূল ঝুঁকি; মেশ সবচেয়ে নির্ভরযোগ্য কিন্তু সবচেয়ে বেশি তার লাগে।", "You've tested all four. Remember: bus and ring are cheap but one fault stops everything; in a star the hub is the main risk; mesh is the most reliable but needs the most cable.")
  };
  function tpGeo(kind) {
    var n = [], e = [], i, cx = 160, cy = 112;
    if (kind === "bus") {
      for (i = 0; i < 6; i++) n.push({x: 40 + i * 48, y: i % 2 ? 180 : 44});
      for (i = 0; i < 5; i++) e.push({a: [40 + i * 48, 112], b: [88 + i * 48, 112], main: true});
      for (i = 0; i < 6; i++) e.push({a: [n[i].x, 112], b: [n[i].x, n[i].y], drop: i});
    } else if (kind === "ring" || kind === "star") {
      for (i = 0; i < 6; i++) { var t = -Math.PI / 2 + i * Math.PI / 3; n.push({x: cx + 88 * Math.cos(t), y: cy + 82 * Math.sin(t)}); }
      if (kind === "ring") for (i = 0; i < 6; i++) e.push({a: [n[i].x, n[i].y], b: [n[(i + 1) % 6].x, n[(i + 1) % 6].y], u: i, v: (i + 1) % 6});
      else for (i = 0; i < 6; i++) e.push({a: [cx, cy], b: [n[i].x, n[i].y], drop: i});
    } else {
      for (i = 0; i < 5; i++) { var t2 = -Math.PI / 2 + i * 2 * Math.PI / 5; n.push({x: cx + 90 * Math.cos(t2), y: cy + 6 + 86 * Math.sin(t2)}); }
      for (i = 0; i < 5; i++) for (var j = i + 1; j < 5; j++) e.push({a: [n[i].x, n[i].y], b: [n[j].x, n[j].y], u: i, v: j});
    }
    return {n: n, e: e};
  }
  function tpState(kind, g, cut, hubDown) {
    var N = g.n.length, on = [], i, msg = "ok";
    for (i = 0; i < N; i++) on.push(true);
    var anyCut = Object.keys(cut).some(function (k) { return cut[k]; });
    if (kind === "bus") {
      if (g.e.some(function (x, i) { return x.main && cut[i]; })) { on = on.map(function () { return false; }); msg = "busMain"; }
      else g.e.forEach(function (x, i) { if (x.drop != null && cut[i]) { on[x.drop] = false; msg = "busDrop"; } });
    } else if (kind === "ring") {
      if (anyCut) { on = on.map(function () { return false; }); msg = "ring"; }
    } else if (kind === "star") {
      if (hubDown) { on = on.map(function () { return false; }); msg = "starHub"; }
      else g.e.forEach(function (x, i) { if (cut[i]) { on[x.drop] = false; msg = "starSpoke"; } });
    } else {
      var adj = g.n.map(function () { return []; });
      g.e.forEach(function (x, i) { if (!cut[i]) { adj[x.u].push(x.v); adj[x.v].push(x.u); } });
      var seen = {}, best = [];
      for (i = 0; i < N; i++) if (!seen[i]) { var comp = [], st = [i]; seen[i] = 1; while (st.length) { var c = st.pop(); comp.push(c); adj[c].forEach(function (d) { if (!seen[d]) { seen[d] = 1; st.push(d); } }); } if (comp.length > best.length) best = comp; }
      on = on.map(function (_, k) { return best.length > 1 && best.indexOf(k) >= 0; });
      msg = !anyCut ? "ok" : (on.every(Boolean) ? "mesh" : "meshCut");
    }
    return {on: on, msg: msg, alive: on.filter(Boolean).length};
  }
  var topology = {
    html: function (s, H) {
      return "<p>" + H.R(TP.intro) + '</p><div class="row tpk" role="group">' + ["bus", "ring", "star", "mesh"].map(function (k) { return '<button class="btn ghost small" data-tp="' + k + '">' + H.T(TP.names[k]) + "</button>"; }).join("") +
        '</div><div class="tpbox"><svg id="tpsvg" viewBox="0 0 320 224" role="img"></svg></div><div class="row"><span id="tpstat" class="tpstat"></span><button class="btn ghost small" data-tpfix>' + H.T(TP.fix) + '</button></div><p id="tpmsg" class="hint" aria-live="polite"></p><div id="tpwin" aria-live="polite"></div>';
    },
    init: function (el, s, H, saved, save) {
      var kind = saved.kind || "bus", tried = saved.tried || {}, done = !!saved.done, cut = {}, hubDown = false;
      var svg = el.querySelector("#tpsvg");
      function draw() {
        var g = tpGeo(kind), st = tpState(kind, g, cut, hubDown), out = "";
        g.e.forEach(function (x, i) {
          var c = cut[i] ? "tpe cut" : "tpe" + (x.main ? " main" : "");
          out += '<line class="' + c + '" x1="' + x.a[0].toFixed(1) + '" y1="' + x.a[1].toFixed(1) + '" x2="' + x.b[0].toFixed(1) + '" y2="' + x.b[1].toFixed(1) + '"/>';
          out += '<line class="tphit" data-e="' + i + '" x1="' + x.a[0].toFixed(1) + '" y1="' + x.a[1].toFixed(1) + '" x2="' + x.b[0].toFixed(1) + '" y2="' + x.b[1].toFixed(1) + '"><title>' + H.esc(H.L(TP.cut)) + "</title></line>";
        });
        if (kind === "star") out += '<g data-hub class="tphub' + (hubDown ? " down" : "") + '"><rect x="138" y="100" width="44" height="24" rx="6"/><text x="160" y="116" text-anchor="middle">' + H.esc(H.L(TP.hub).split("/")[0]) + "</text></g>";
        g.n.forEach(function (p, i) { out += '<g class="tpn' + (st.on[i] ? " on" : "") + '"><rect x="' + (p.x - 15).toFixed(1) + '" y="' + (p.y - 12).toFixed(1) + '" width="30" height="24" rx="5"/><text x="' + p.x.toFixed(1) + '" y="' + (p.y + 5).toFixed(1) + '" text-anchor="middle">' + H.num(i + 1) + "</text></g>"; });
        svg.innerHTML = out;
        svg.setAttribute("aria-label", H.L(TP.names[kind]));
        var nCut = Object.keys(cut).filter(function (k) { return cut[k]; }).length + (hubDown ? 1 : 0);
        el.querySelector("#tpstat").innerHTML = H.T(TP.cables) + ": <b>" + H.num(g.e.length) + "</b> · " + H.T(TP.cut) + ": <b>" + H.num(nCut) + "</b> · " + H.T(TP.alive) + ": <b>" + H.num(st.alive) + "/" + H.num(g.n.length) + "</b>";
        el.querySelector("#tpmsg").innerHTML = H.T(TP.msg[st.msg]);
        el.querySelectorAll("[data-tp]").forEach(function (bt) { bt.classList.toggle("on", bt.getAttribute("data-tp") === kind); bt.setAttribute("aria-pressed", bt.getAttribute("data-tp") === kind ? "true" : "false"); });
        el.querySelector("#tpwin").innerHTML = done ? '<p class="win">' + H.T(TP.win) + "</p>" : "";
      }
      function onClick(e) {
        var t = e.target.closest("[data-tp],[data-e],[data-hub],[data-tpfix]"); if (!t) return;
        if (t.hasAttribute("data-tp")) { kind = t.getAttribute("data-tp"); cut = {}; hubDown = false; }
        else if (t.hasAttribute("data-tpfix")) { cut = {}; hubDown = false; }
        else { if (t.hasAttribute("data-hub")) hubDown = !hubDown; else { var i = +t.getAttribute("data-e"); cut[i] = !cut[i]; } tried[kind] = true; }
        if (!done && ["bus", "ring", "star", "mesh"].every(function (k) { return tried[k]; })) done = true;
        save({kind: kind, tried: tried, done: done}); draw();
      }
      el.addEventListener("click", onClick); draw();
      return function () { el.removeEventListener("click", onClick); };
    },
    state: tpState, geo: tpGeo
  };

  /* ================= Word processor lab ================= */
  var WPU = {
    intro: b("এটা একটা ছোট্ট ওয়ার্ড প্রসেসর। যে লাইন বদলাতে চাও তাতে চাপ দিয়ে বাছো (একসাথে কয়েকটা লাইনও বাছা যায়), তারপর ওপরের বোতাম চাপো। নিচের কাজগুলো শেষ করো।", "This is a tiny word processor. Tap a line to pick it (you can pick several at once), then press a button above. Finish the tasks below."),
    tools: {b: b("মোটা (Ctrl+B)", "Bold (Ctrl+B)"), i: b("বাঁকা (Ctrl+I)", "Italic (Ctrl+I)"), u: b("নিচে দাগ (Ctrl+U)", "Underline (Ctrl+U)"),
      s: b("ছোট লেখা", "Small text"), m: b("সাধারণ লেখা", "Normal text"), l: b("বড় লেখা", "Large text"),
      al: b("বাঁয়ে", "Left"), ac: b("মাঝখানে", "Centre"), ar: b("ডানে", "Right"), aj: b("দুই পাশ সমান", "Justify"),
      ul: b("বুলেট তালিকা", "Bullet list"), ol: b("নম্বর তালিকা", "Numbered list"), undo: b("আগের অবস্থায় ফেরো (Ctrl+Z)", "Undo (Ctrl+Z)"), none: b("বাছাই বাতিল", "Clear selection")},
    pick: b("আগে অন্তত একটা লাইন বাছো।", "Pick at least one line first."),
    picked: b("বাছা হয়েছে", "Picked"),
    tasks: b("কাজের তালিকা", "Your tasks"),
    reset: b("শুরু থেকে", "Start again"),
    docs: {
      notice: {
        blocks: [
          b("বার্ষিক বিজ্ঞান মেলা", "Annual Science Fair"),
          b("তারিখ: ১৫ জানুয়ারি", "Date: 15 January"),
          b("আমাদের স্কুলে এ বছরও বিজ্ঞান মেলা হবে। ষষ্ঠ থেকে দশম শ্রেণির যেকোনো শিক্ষার্থী দলে বা একা প্রকল্প দেখাতে পারবে।", "Our school will hold its science fair again this year. Any student from Class 6 to Class 10 can show a project, alone or in a team."),
          b("নাম জমা দেওয়ার শেষ দিন ১০ জানুয়ারি", "Last day to give your name: 10 January"),
          b("প্রতিটি দলে সর্বোচ্চ তিনজন", "At most three in a team"),
          b("সেরা তিনটি প্রকল্প পুরস্কার পাবে", "The best three projects win prizes"),
          b("প্রধান শিক্ষক", "Head teacher")
        ],
        tasks: [
          b("শিরোনামটা মোটা (বোল্ড) করো", "Make the title bold"),
          b("শিরোনামটা পাতার মাঝখানে আনো", "Put the title in the centre"),
          b("শিরোনামের লেখা বড় করো", "Make the title text large"),
          b("নিয়মের তিনটি লাইনকে বুলেট তালিকা বানাও", "Turn the three rule lines into a bullet list"),
          b("\"প্রধান শিক্ষক\" লাইনটা ডানে সরাও", "Move the \"Head teacher\" line to the right")
        ],
        check: function (d) {
          return [d[0].b, d[0].al === "c", d[0].sz === "l", d[3].li === "ul" && d[4].li === "ul" && d[5].li === "ul", d[6].al === "r"];
        },
        win: b("চমৎকার! সাদামাটা লেখাটা এখন গোছানো একটা নোটিশ। শিরোনাম বড় ও মোটা হলে চোখে আগে পড়ে, আর তালিকা থাকলে নিয়মগুলো এক নজরে পড়া যায়।", "Nicely done! The plain text is now a tidy notice. A big bold title catches the eye first, and a list lets people read the rules at a glance.")
      },
      tour: {
        blocks: [
          b("শিক্ষাসফরের নোটিশ", "Study tour notice"),
          b("সপ্তম শ্রেণির শিক্ষার্থীরা আগামী ২০ ফেব্রুয়ারি সোনারগাঁওয়ের লোকশিল্প জাদুঘরে শিক্ষাসফরে যাবে। সকাল ৮টায় স্কুলের মাঠ থেকে বাস ছাড়বে এবং বিকেল ৫টার মধ্যে ফিরবে।", "Class 7 students will go on a study tour to the Folk Art Museum at Sonargaon on 20 February. The bus leaves the school field at 8 a.m. and returns by 5 p.m."),
          b("সাথে যা আনবে:", "What to bring:"),
          b("অভিভাবকের সই করা অনুমতিপত্র", "A permission slip signed by a parent"),
          b("পানির বোতল ও দুপুরের খাবার", "A water bottle and lunch"),
          b("খাতা আর কলম", "A notebook and a pen"),
          b("বি.দ্র. স্কুলের পোশাক পরে আসতে হবে।", "Note: wear your school uniform."),
          b("শ্রেণিশিক্ষক, সপ্তম শ্রেণি", "Class teacher, Class 7")
        ],
        tasks: [
          b("শিরোনামটা মোটা, বড় আর মাঝখানে করো", "Make the title bold, large and centred"),
          b("মূল অনুচ্ছেদটা দুই পাশ সমান (জাস্টিফাই) করো", "Justify the main paragraph"),
          b("\"সাথে যা আনবে\" লাইনের নিচে দাগ দাও", "Underline the \"What to bring\" line"),
          b("আনার জিনিসগুলোকে নম্বর তালিকা বানাও", "Turn the things to bring into a numbered list"),
          b("বিশেষ দ্রষ্টব্যটা বাঁকা (ইটালিক) আর ছোট করো", "Make the note italic and small"),
          b("শিক্ষকের নামের লাইন ডানে সরাও", "Move the teacher's line to the right")
        ],
        check: function (d) {
          return [d[0].b && d[0].sz === "l" && d[0].al === "c", d[1].al === "j", d[2].u, d[3].li === "ol" && d[4].li === "ol" && d[5].li === "ol", d[6].i && d[6].sz === "s", d[7].al === "r"];
        },
        win: b("দারুণ! একই লেখা, কিন্তু এখন পড়তে অনেক সহজ। এটাই ফরম্যাটিংয়ের কাজ: কোনটা জরুরি আর কোনটা কোন ক্রমে, তা পাঠককে চোখে দেখিয়ে দেওয়া।", "Great! Same words, but much easier to read now. That's what formatting is for: showing the reader what matters and in what order.")
      }
    }
  };
  function wpFresh(doc) { return doc.blocks.map(function () { return {b: false, i: false, u: false, sz: "m", al: "l", li: ""}; }); }
  function wpApply(d, sel, act) {
    var ks = Object.keys(sel).filter(function (k) { return sel[k]; }).map(Number);
    if (!ks.length) return false;
    var all = function (f) { return ks.every(function (k) { return d[k][f]; }); };
    ks.forEach(function (k) {
      var x = d[k];
      if (act === "b" || act === "i" || act === "u") x[act] = !all(act);
      else if (act === "s" || act === "m" || act === "l") x.sz = act;
      else if (act.charAt(0) === "a") x.al = act.charAt(1);
      else if (act === "ul" || act === "ol") x.li = ks.every(function (j) { return d[j].li === act; }) ? "" : act;
    });
    return true;
  }
  var word = {
    html: function (s, H) {
      var T = WPU.tools, grp = function (a) { return '<div class="wpg" role="group">' + a.map(function (k) { return '<button class="wpt" data-wp="' + k + '" title="' + H.esc(H.L(T[k])) + '" aria-label="' + H.esc(H.L(T[k])) + '">' + ({b: "<b>B</b>", i: "<i>I</i>", u: "<u>U</u>", s: "A<sub>−</sub>", m: "A", l: "A<sup>+</sup>", al: "⇤", ac: "≡", ar: "⇥", aj: "☰", ul: "• ≡", ol: "১.≡", undo: "↶", none: "✕"})[k] + "</button>"; }).join("") + "</div>"; };
      var doc = WPU.docs[s.wp || "notice"];
      return "<p>" + H.R(WPU.intro) + '</p><div class="wpbar">' + grp(["b", "i", "u"]) + grp(["s", "m", "l"]) + grp(["al", "ac", "ar", "aj"]) + grp(["ul", "ol"]) + grp(["undo", "none"]) +
        '</div><p id="wpmsg" class="hint" aria-live="polite"></p><div id="wpdoc" class="wpdoc" tabindex="0"></div>' +
        '<div class="row"><button class="btn ghost small" data-wpreset>' + H.T(WPU.reset) + '</button></div><div class="panel"><span class="rl">' + H.T(WPU.tasks) + '</span><ol class="shtasks">' + doc.tasks.map(function (x, i) { return '<li data-t="' + i + '">' + H.R(x) + "</li>"; }).join("") + '</ol></div><div id="wpwin" aria-live="polite"></div>';
    },
    init: function (el, s, H, saved, save) {
      var doc = WPU.docs[s.wp || "notice"], d = saved.d && saved.d.length === doc.blocks.length ? saved.d : wpFresh(doc), sel = {}, hist = [], done = !!saved.done;
      function draw() {
        var out = "", n = 0;
        d.forEach(function (x, i) {
          n = x.li === "ol" ? n + 1 : 0;
          var mk = x.li === "ul" ? '<span class="wpm" aria-hidden="true">•</span>' : (x.li === "ol" ? '<span class="wpm" aria-hidden="true">' + H.num(n) + ".</span>" : "");
          var st = (x.b ? "font-weight:700;" : "") + (x.i ? "font-style:italic;" : "") + (x.u ? "text-decoration:underline;" : "");
          out += '<div class="wpb sz' + x.sz + " al" + x.al + (x.li ? " li" : "") + (sel[i] ? " sel" : "") + '" data-k="' + i + '" role="button" tabindex="0" aria-pressed="' + (sel[i] ? "true" : "false") + '">' + mk + '<span style="' + st + '">' + H.T(doc.blocks[i]) + "</span></div>";
        });
        el.querySelector("#wpdoc").innerHTML = out;
        var ok = doc.check(d);
        el.querySelectorAll(".shtasks li").forEach(function (li, i) { li.classList.toggle("ok", !!ok[i]); });
        if (!done && ok.every(Boolean)) done = true;
        el.querySelector("#wpwin").innerHTML = done ? '<p class="win">' + H.T(doc.win) + "</p>" : "";
        save({d: d, done: done});
      }
      function act(a) {
        var msg = el.querySelector("#wpmsg");
        if (a === "none") { sel = {}; msg.innerHTML = ""; draw(); return; }
        if (a === "undo") { if (hist.length) d = hist.pop(); draw(); return; }
        var snap = JSON.parse(JSON.stringify(d));
        if (!wpApply(d, sel, a)) { msg.innerHTML = H.T(WPU.pick); return; }
        hist.push(snap); if (hist.length > 30) hist.shift(); msg.innerHTML = ""; draw();
      }
      function onClick(e) {
        var t = e.target.closest("[data-wp],[data-k],[data-wpreset]"); if (!t) return;
        if (t.hasAttribute("data-wpreset")) { hist.push(JSON.parse(JSON.stringify(d))); d = wpFresh(doc); sel = {}; draw(); return; }
        if (t.hasAttribute("data-k")) { var k = +t.getAttribute("data-k"); sel[k] = !sel[k]; draw(); return; }
        act(t.getAttribute("data-wp"));
      }
      function onKey(e) {
        var c = e.target.closest && e.target.closest("[data-k]");
        if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); var k = +c.getAttribute("data-k"); sel[k] = !sel[k]; draw(); var nx = el.querySelector('[data-k="' + k + '"]'); if (nx) nx.focus(); return; }
        if ((e.ctrlKey || e.metaKey) && !e.altKey) { var m = {b: "b", i: "i", u: "u", z: "undo"}[e.key.toLowerCase()]; if (m && el.querySelector("#wpdoc").contains(e.target)) { e.preventDefault(); act(m); } }
      }
      el.addEventListener("click", onClick); el.addEventListener("keydown", onKey); draw();
      return function () { el.removeEventListener("click", onClick); el.removeEventListener("keydown", onKey); };
    },
    apply: wpApply, docs: WPU.docs
  };

  /* ================= Email lab ================= */
  var EM = {
    intro: b("তোমার বিজ্ঞান প্রকল্পের ফাইলটা শ্রেণিশিক্ষক রিনা আক্তারকে ইমেইলে পাঠাতে হবে। তাঁর ঠিকানা: rina.akter@example.com। ঠিকঠাক একটা ইমেইল লিখে পাঠাও।", "You need to email your science project file to your class teacher, Rina Akter. Her address is rina.akter@example.com. Write a proper email and send it."),
    to: b("প্রাপক (To)", "To"), sub: b("বিষয় (Subject)", "Subject"), body: b("মূল লেখা", "Message"),
    attach: b("ফাইল সংযুক্ত করো", "Attach a file"), send: b("পাঠাও", "Send"), sent: b("পাঠানো ইমেইল", "Sent mail"),
    files: [
      {n: "science-project.docx", kb: 240},
      {n: "class-photo.jpg", kb: 1800},
      {n: "free-game-hack.exe", kb: 5300, bad: true}
    ],
    tasks: [
      b("প্রাপকের ঘরে শিক্ষকের ঠিকানা ঠিকভাবে লেখো", "Write the teacher's address correctly in To"),
      b("বিষয়ের ঘরে ছোট করে লেখো ইমেইলটা কী নিয়ে", "Say briefly in Subject what the email is about"),
      b("মূল লেখায় সম্বোধন, দু-এক লাইন কথা আর নিজের নাম লেখো", "In the message, write a greeting, a line or two, and your name"),
      b("প্রকল্পের ফাইলটা সংযুক্ত করো", "Attach the project file"),
      b("পাঠাও বোতাম চাপো", "Press Send")
    ],
    err: {
      noTo: b("প্রাপকের ঠিকানা লেখোনি।", "You haven't written the address."),
      noAt: b("ইমেইল ঠিকানায় অবশ্যই @ চিহ্ন থাকে: নাম@ডোমেইন।", "An email address always has an @ sign: name@domain."),
      space: b("ইমেইল ঠিকানার মাঝে কোনো ফাঁকা জায়গা থাকে না।", "An email address never has a space in it."),
      wrong: b("ঠিকানাটা সঠিক গঠনের, কিন্তু এটা শিক্ষকের ঠিকানা নয়। একটা অক্ষর ভুল হলেও ইমেইল অন্য কারও কাছে চলে যেতে পারে, বা ফেরত আসে।", "The address has the right shape, but it isn't the teacher's. One wrong letter and the email goes to someone else, or bounces back."),
      noSub: b("বিষয় ফাঁকা। বিষয় না থাকলে প্রাপক বুঝতে পারেন না ইমেইলটা কী নিয়ে, অনেক সময় খোলেনও না।", "The subject is empty. Without one, the reader can't tell what it's about, and may not even open it."),
      short: b("মূল লেখা খুব ছোট। সম্বোধন, কেন লিখছ, আর শেষে নিজের নাম দাও।", "The message is too short. Add a greeting, why you're writing, and your name at the end."),
      noFile: b("প্রকল্পের ফাইলটা সংযুক্ত করা হয়নি।", "The project file isn't attached."),
      extra: b("দরকার নেই এমন ফাইলও সংযুক্ত আছে। শুধু যেটা পাঠানোর কথা, সেটাই দাও।", "There's an extra file attached that isn't needed. Attach only what you mean to send."),
      exe: b("সাবধান! .exe ফাইল হলো চালানোর মতো প্রোগ্রাম। অচেনা .exe ফাইলে ভাইরাস থাকতে পারে, তাই এমন ফাইল কাউকে পাঠাবে না, কারও কাছ থেকে এলে খুলবেও না। এটা সরিয়ে দাও।", "Careful! An .exe file is a program that runs. Unknown .exe files can carry viruses, so never send one, or open one someone sends you. Remove it.")
    },
    big: b("ছবিটা ১.৮ এমবি, পাঠানো যায়; তবে এখানে এর দরকার নেই।", "The photo is 1.8 MB and could be sent, but it isn't needed here."),
    ok: b("ইমেইল পাঠানো হয়েছে!", "Email sent!"),
    win: b("চমৎকার! সঠিক ঠিকানা, পরিষ্কার বিষয়, ভদ্র ভাষা আর ঠিক ফাইল: একটা ভালো ইমেইলের সব কিছুই এতে আছে।", "Excellent! Right address, a clear subject, polite words and the right file: everything a good email needs."),
    remove: b("সরাও", "Remove")
  };
  var EM_TO = "rina.akter@example.com";
  function emCheck(f) {
    var to = (f.to || "").trim().toLowerCase(), sub = (f.sub || "").trim(), body = (f.body || "").trim(), at = f.att || [];
    var e = null;
    if (!to) e = "noTo"; else if (/\s/.test(to)) e = "space"; else if (to.indexOf("@") < 0) e = "noAt"; else if (to !== EM_TO) e = "wrong";
    var ok = [to === EM_TO, sub.length >= 3, body.length >= 25 && body.split(/\n+/).filter(function (l) { return l.trim(); }).length >= 2, at.indexOf(0) >= 0 && at.length === 1];
    if (!e) { if (!ok[1]) e = "noSub"; else if (!ok[2]) e = "short"; else if (at.indexOf(2) >= 0) e = "exe"; else if (at.indexOf(0) < 0) e = "noFile"; else if (at.length > 1) e = "extra"; }
    return {ok: ok, err: e};
  }
  var email = {
    html: function (s, H) {
      return "<p>" + H.R(EM.intro) + '</p><div class="emwin"><div class="emf"><label for="emto">' + H.T(EM.to) + '</label><input id="emto" type="email" autocomplete="off" spellcheck="false" inputmode="email"></div>' +
        '<div class="emf"><label for="emsub">' + H.T(EM.sub) + '</label><input id="emsub" type="text" autocomplete="off"></div>' +
        '<div class="emf col"><label for="embody">' + H.T(EM.body) + '</label><textarea id="embody" rows="6"></textarea></div>' +
        '<div class="emf col"><span class="rl">' + H.T(EM.attach) + '</span><div class="emfiles">' + EM.files.map(function (f, i) { return '<button class="btn ghost small" data-emf="' + i + '">📎 ' + f.n + " <small>(" + (f.kb >= 1000 ? H.num((f.kb / 1000).toFixed(1)) + " MB" : H.num(f.kb) + " KB") + ")</small></button>"; }).join("") + '</div><div id="ematt" class="ematt"></div></div>' +
        '<div class="row"><button class="btn" data-emsend>' + H.T(EM.send) + '</button></div><p id="emmsg" class="hint" aria-live="polite"></p></div>' +
        '<div class="panel"><span class="rl">' + H.T(WPU.tasks) + '</span><ol class="shtasks">' + EM.tasks.map(function (x, i) { return '<li data-t="' + i + '">' + H.R(x) + "</li>"; }).join("") + '</ol></div><div id="emwinmsg" aria-live="polite"></div>';
    },
    init: function (el, s, H, saved, save) {
      var f = {to: saved.to || "", sub: saved.sub || "", body: saved.body || "", att: (saved.att || []).slice()}, sent = !!saved.sent, done = !!saved.done;
      var to = el.querySelector("#emto"), su = el.querySelector("#emsub"), bo = el.querySelector("#embody");
      to.value = f.to; su.value = f.sub; bo.value = f.body;
      function draw(msg, good) {
        var c = emCheck(f), ok = c.ok.concat([sent]);
        el.querySelectorAll(".shtasks li").forEach(function (li, i) { li.classList.toggle("ok", !!ok[i]); });
        el.querySelector("#ematt").innerHTML = f.att.map(function (i) { return '<span class="chip' + (EM.files[i].bad ? " bad" : "") + '">📎 ' + EM.files[i].n + ' <button class="lnk" data-emrm="' + i + '">' + H.T(EM.remove) + "</button></span>"; }).join("");
        if (msg !== undefined) { var m = el.querySelector("#emmsg"); m.innerHTML = msg ? H.T(msg) : ""; m.classList.toggle("good", !!good); }
        el.querySelector("#emwinmsg").innerHTML = done ? '<p class="win">' + H.T(EM.win) + "</p>" : "";
        save({to: f.to, sub: f.sub, body: f.body, att: f.att, sent: sent, done: done});
      }
      function onInput() { f.to = to.value; f.sub = su.value; f.body = bo.value; if (sent) sent = false; draw(); }
      function onClick(e) {
        var t = e.target.closest("[data-emf],[data-emrm],[data-emsend]"); if (!t) return;
        if (t.hasAttribute("data-emf")) { var i = +t.getAttribute("data-emf"); if (f.att.indexOf(i) < 0) f.att.push(i); sent = false; draw(EM.files[i].bad ? EM.err.exe : (i === 1 ? EM.big : null)); return; }
        if (t.hasAttribute("data-emrm")) { var j = +t.getAttribute("data-emrm"); f.att = f.att.filter(function (x) { return x !== j; }); sent = false; draw(null); return; }
        var c = emCheck(f);
        if (c.err) { draw(EM.err[c.err]); return; }
        sent = true; done = true; draw(EM.ok, true);
      }
      el.addEventListener("input", onInput); el.addEventListener("click", onClick); draw();
      return function () { el.removeEventListener("input", onInput); el.removeEventListener("click", onClick); };
    },
    check: emCheck
  };

  /* ================= Figures (SVG) ================= */
  function box(x, y, w, h, cls, txt, sub) {
    return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + cls + '" opacity=".16" stroke="' + cls + '" stroke-width="2"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + (sub ? h / 2 - 4 : h / 2 + 5)) + '" text-anchor="middle" font-size="15" font-weight="700">' + txt + "</text>" +
      (sub ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 15) + '" text-anchor="middle" font-size="12">' + sub + "</text>" : "") + "</g>";
  }
  function arrow(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="currentColor" stroke-width="2" marker-end="url(#ah)"/>'; }
  var DEFS = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
  var figs = {
    solveSteps: function (H) {
      var t = H.lang() === "bn" ? ["সমস্যা বোঝা", "বিশ্লেষণ", "সমাধানের উপায় বাছাই", "অ্যালগরিদম/ফ্লোচার্ট", "প্রোগ্রাম লেখা", "পরীক্ষা ও ঠিক করা"] : ["Understand", "Analyse", "Pick a method", "Algorithm / flowchart", "Write the program", "Test and fix"];
      var cols = ["#0b6e4f", "#2563eb", "#7c3aed", "#c2410c", "#0e7490", "#15803d"], s = "";
      t.forEach(function (x, i) { var c = i % 3, r = Math.floor(i / 3), X = 10 + c * 200, Y = 10 + r * 90; s += box(X, Y, 170, 56, cols[i], H.esc(H.num(i + 1) + ". " + x)); if (c < 2) s += arrow(X + 172, Y + 28, X + 198, Y + 28); });
      s += '<path d="M 525 68 C 525 82, 95 70, 95 98" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#ah)"/>';
      return '<svg viewBox="0 0 600 170" role="img" aria-label="' + H.esc(t.join(", ")) + '" style="color:var(--soft)">' + DEFS + s + "</svg>";
    },
    translators: function (H) {
      var bn = H.lang() === "bn";
      var a = bn ? ["সোর্স কোড", "কম্পাইলার", "পুরোটা একবারে অনুবাদ", "মেশিন কোড ফাইল", "ইন্টারপ্রেটার", "এক লাইন করে অনুবাদ ও চালানো", "সাথে সাথে ফল"] : ["Source code", "Compiler", "translates all at once", "Machine-code file", "Interpreter", "translates and runs line by line", "Result right away"];
      var s = box(10, 60, 130, 56, "#0b6e4f", a[0]) + arrow(142, 80, 196, 40) + arrow(142, 96, 196, 136) +
        box(200, 10, 190, 56, "#2563eb", a[1], a[2]) + arrow(392, 38, 436, 38) + box(440, 10, 150, 56, "#2563eb", a[3]) +
        box(200, 110, 190, 56, "#c2410c", a[4], a[5]) + arrow(392, 138, 436, 138) + box(440, 110, 150, 56, "#c2410c", a[6]);
      return '<svg viewBox="0 0 600 176" role="img" aria-label="' + H.esc(a.join(", ")) + '" style="color:var(--soft)">' + DEFS + s + "</svg>";
    },
    flowLargest: function (H) {
      var bn = H.lang() === "bn";
      var t = bn ? ["শুরু", "a, b, c ইনপুট", "a > b আর a > c?", "b > c?", "বড়: a", "বড়: b", "বড়: c", "শেষ", "হ্যাঁ", "না"] : ["Start", "Input a, b, c", "a > b and a > c?", "b > c?", "Largest: a", "Largest: b", "Largest: c", "End", "yes", "no"];
      var c1 = "#0b6e4f", c2 = "#2563eb", c3 = "#c2410c";
      var s = box(230, 6, 140, 36, c1, t[0]) + arrow(300, 42, 300, 58) + box(215, 60, 170, 36, c2, t[1]) + arrow(300, 96, 300, 112) +
        box(200, 114, 200, 40, c3, t[2]) + arrow(200, 134, 120, 134) + '<text x="160" y="128" font-size="12" text-anchor="middle">' + t[8] + "</text>" + box(20, 116, 100, 36, c1, t[4]) +
        arrow(300, 154, 300, 172) + '<text x="312" y="168" font-size="12">' + t[9] + "</text>" + box(225, 174, 150, 40, c3, t[3]) +
        arrow(375, 194, 450, 194) + '<text x="412" y="188" font-size="12" text-anchor="middle">' + t[8] + "</text>" + box(452, 176, 110, 36, c1, t[5]) +
        arrow(300, 214, 300, 232) + '<text x="312" y="228" font-size="12">' + t[9] + "</text>" + box(245, 234, 110, 36, c1, t[6]) +
        arrow(300, 270, 300, 288) + box(230, 290, 140, 36, c1, t[7]);
      return '<svg viewBox="0 0 580 332" role="img" aria-label="' + H.esc(t.slice(0, 8).join(", ")) + '" style="color:var(--soft)">' + DEFS + s + "</svg>";
    }
  };


  /* ================= Database lab (Dakhil 9-10): enter, sort, filter, report ================= */
  var DB = {
    intro: b("মাদ্রাসার অফিসে নবম শ্রেণির শিক্ষার্থীদের একটা ছোট ডেটাবেজ টেবিল আছে। নিচের কাজগুলো একটা একটা করে করো। প্রতিটি কাজ শেষ হলে পাশে টিক পড়বে।",
      "The madrasah office keeps a small database table of its Class 9 students. Do the tasks below one by one. Each gets a tick when it's done."),
    tname: b("টেবিল: শিক্ষার্থী", "Table: Students"),
    cols: [b("রোল", "Roll"), b("নাম", "Name"), b("গ্রাম", "Village"), b("আইসিটি নম্বর", "ICT marks")],
    types: [b("সংখ্যা", "Number"), b("টেক্সট", "Text"), b("টেক্সট", "Text"), b("সংখ্যা", "Number")],
    formH: b("নতুন রেকর্ড (ডেটা এন্ট্রি ফর্ম)", "New record (data entry form)"),
    add: b("রেকর্ড যোগ করো", "Add record"),
    sortL: b("সাজাও", "Sort"), filterL: b("দেখাও", "Show"),
    sorts: [b("যেভাবে আছে (রোল অনুযায়ী)", "As entered (by roll)"), b("নাম: বর্ণানুক্রমে", "Name: alphabetical"), b("নম্বর: বেশি থেকে কম", "Marks: highest first"), b("নম্বর: কম থেকে বেশি", "Marks: lowest first")],
    all: b("সব গ্রাম", "All villages"),
    report: b("রিপোর্ট বানাও", "Make a report"),
    repH: b("ফলাফল রিপোর্ট · দাখিল নবম শ্রেণি", "Results report · Dakhil Class 9"),
    repTotal: b("মোট শিক্ষার্থী", "Students"), repAvg: b("গড় নম্বর", "Average marks"), repTop: b("সর্বোচ্চ", "Highest"),
    shown: b("টি রেকর্ড দেখা যাচ্ছে", " records shown"),
    tasks: b("কাজগুলো", "Tasks"),
    t: [
      b("ফর্মে নতুন রেকর্ড যোগ করো: রোল ১১, নাম তাসনিম, গ্রাম চরপাড়া, নম্বর ৭৮।", "Add a new record with the form: roll 11, name Tasnim, village Charpara, marks 78."),
      b("নাম ধরে বর্ণানুক্রমে সাজাও।", "Sort by name in alphabetical order."),
      b("নম্বর ধরে বেশি থেকে কম সাজাও।", "Sort by marks, highest first."),
      b("শুধু চরপাড়া গ্রামের শিক্ষার্থীদের দেখাও।", "Show only the students from Charpara."),
      b("চরপাড়ার শিক্ষার্থীদের নম্বর অনুযায়ী (বেশি থেকে কম) সাজিয়ে রিপোর্ট বানাও।", "Make a report of the Charpara students, sorted by marks, highest first.")
    ],
    errs: {
      roll: b("রোল ফিল্ডের ধরন সংখ্যা, তাই এখানে শুধু অঙ্ক বসবে।", "The Roll field's type is Number, so only digits go here."),
      dup: b("এই রোল আগেই আছে। রোল এই টেবিলের প্রাইমারি কি, তাই একই রোল দুবার বসানো যায় না।", "That roll already exists. Roll is this table's primary key, so the same roll can't go in twice."),
      name: b("নামের ঘর ফাঁকা রাখা যাবে না।", "The name can't be left empty."),
      marks: b("নম্বরের ধরন সংখ্যা, আর তা ০ থেকে ১০০-এর মধ্যে হতে হবে।", "Marks are a Number, and must be between 0 and 100.")
    },
    added: b("রেকর্ড যোগ হলো। টেবিলে এখন মোট {n}টি রেকর্ড।", "Record added. The table now has {n} records."),
    repWrong: b("রিপোর্ট হলো, কিন্তু শেষ কাজটার জন্য আগে চরপাড়া বেছে নিয়ে নম্বর বেশি থেকে কম সাজাও।", "That's a report, but for the last task first pick Charpara and sort by marks, highest first."),
    win: b("দারুণ! তুমি ডেটা এন্ট্রি, বর্ণানুক্রমিক ও সংখ্যানুক্রমিক সাজানো, কুয়েরি (ছেঁকে দেখা) আর রিপোর্ট, DBMS-এর চারটা মূল কাজই করে ফেললে।", "Well done! You've done the four core DBMS jobs: data entry, alphabetical and numerical sorting, a query (filtering) and a report.")
  };
  var DB_VIL = [b("চরপাড়া", "Charpara"), b("নয়াগ্রাম", "Nayagram"), b("দক্ষিণপাড়া", "Dakshinpara")];
  var DB_ROWS = [
    [1, b("আব্দুল্লাহ", "Abdullah"), 0, 72], [2, b("ফাতিমা", "Fatima"), 1, 88], [3, b("ইমরান", "Imran"), 0, 64], [4, b("সুমাইয়া", "Sumaiya"), 2, 91],
    [5, b("হাসান", "Hasan"), 1, 57], [6, b("নুসরাত", "Nusrat"), 0, 83], [7, b("মাহফুজ", "Mahfuz"), 2, 76], [8, b("জান্নাত", "Jannat"), 1, 69],
    [9, b("রাকিব", "Rakib"), 0, 95], [10, b("আয়েশা", "Ayesha"), 2, 80]
  ];
  function dbDigits(s) { return String(s).trim().replace(/[০-৯]/g, function (d) { return "০১২৩৪৫৬৭৮৯".indexOf(d); }); }
  var dbLab = {
    html: function (s, H) {
      var f = DB.cols;
      return "<p>" + H.R(DB.intro) + "</p>" +
        '<div class="panel"><span class="rl">' + H.T(DB.tasks) + '</span><ol class="shtasks">' + DB.t.map(function (x, i) { return '<li data-t="' + i + '">' + H.R(x) + "</li>"; }).join("") + "</ol></div>" +
        '<details class="panel" open><summary class="rl">' + H.T(DB.formH) + '</summary><div class="dbform">' +
        '<label>' + H.T(f[0]) + ' <small>(' + H.T(DB.types[0]) + ')</small><input type="text" inputmode="numeric" id="dbR" autocomplete="off"></label>' +
        '<label>' + H.T(f[1]) + ' <small>(' + H.T(DB.types[1]) + ')</small><input type="text" id="dbN" autocomplete="off"></label>' +
        '<label>' + H.T(f[2]) + ' <small>(' + H.T(DB.types[2]) + ')</small><select id="dbV">' + DB_VIL.map(function (v, i) { return '<option value="' + i + '">' + H.T(v) + "</option>"; }).join("") + "</select></label>" +
        '<label>' + H.T(f[3]) + ' <small>(' + H.T(DB.types[3]) + ')</small><input type="text" inputmode="numeric" id="dbM" autocomplete="off"></label>' +
        '</div><div class="row"><button class="btn" data-db="add">' + H.T(DB.add) + '</button></div><p id="dbmsg" aria-live="polite"></p></details>' +
        '<div class="row dbctl"><label>' + H.T(DB.sortL) + ' <select id="dbS">' + DB.sorts.map(function (x, i) { return '<option value="' + i + '">' + H.T(x) + "</option>"; }).join("") + "</select></label>" +
        '<label>' + H.T(DB.filterL) + ' <select id="dbF"><option value="-1">' + H.T(DB.all) + "</option>" + DB_VIL.map(function (v, i) { return '<option value="' + i + '">' + H.T(v) + "</option>"; }).join("") + "</select></label>" +
        '<button class="btn ghost small" data-db="report">' + H.T(DB.report) + "</button></div>" +
        '<p class="rl" id="dbcap"></p><div id="dbtbl"></div><div id="dbrep" aria-live="polite"></div><div id="dbwin" aria-live="polite"></div>';
    },
    init: function (el, s, H, saved, save) {
      var add = (saved.add || []).slice(), got = (saved.got || []).slice(), done = !!saved.done, sort = 0, filt = -1;
      function rows() {
        var r = DB_ROWS.map(function (x) { return {r: x[0], n: H.L(x[1]), v: x[2], m: x[3]}; }).concat(add.map(function (x) { return {r: x.r, n: x.n, v: x.v, m: x.m}; }));
        if (filt >= 0) r = r.filter(function (x) { return x.v === filt; });
        if (sort === 1) r.sort(function (a, c) { return a.n.localeCompare(c.n, H.lang() === "bn" ? "bn" : "en"); });
        else if (sort === 2) r.sort(function (a, c) { return c.m - a.m || a.r - c.r; });
        else if (sort === 3) r.sort(function (a, c) { return a.m - c.m || a.r - c.r; });
        else r.sort(function (a, c) { return a.r - c.r; });
        return r;
      }
      function table(r) {
        return '<div class="tscroll"><table class="tbl sqtbl"><tr>' + DB.cols.map(function (c) { return "<th>" + H.T(c) + "</th>"; }).join("") + "</tr>" +
          r.map(function (x) { return "<tr><td>" + H.num(x.r) + "</td><td>" + H.esc(x.n) + "</td><td>" + H.T(DB_VIL[x.v]) + "</td><td>" + H.num(x.m) + "</td></tr>"; }).join("") + "</table></div>";
      }
      function persist() { save({add: add, got: got, done: done}); }
      function mark(i) { if (!got[i]) { got[i] = true; } if (!done && DB.t.every(function (x, j) { return got[j]; })) done = true; persist(); paint(); }
      function paint() {
        var r = rows();
        el.querySelector("#dbcap").textContent = H.L(DB.tname) + " · " + H.num(r.length) + H.L(DB.shown);
        el.querySelector("#dbtbl").innerHTML = table(r);
        el.querySelectorAll(".shtasks li").forEach(function (li, i) { li.classList.toggle("ok", !!got[i]); });
        el.querySelector("#dbwin").innerHTML = done ? '<p class="win">' + H.T(DB.win) + "</p>" : "";
      }
      function msg(t, bad) { var m = el.querySelector("#dbmsg"); m.className = bad ? "err" : "ok"; m.textContent = t; }
      function addRec() {
        var R0 = dbDigits(el.querySelector("#dbR").value), N = el.querySelector("#dbN").value.trim(), V = +el.querySelector("#dbV").value, M0 = dbDigits(el.querySelector("#dbM").value);
        if (!/^\d+$/.test(R0)) return msg(H.L(DB.errs.roll), true);
        var r = +R0;
        if (DB_ROWS.some(function (x) { return x[0] === r; }) || add.some(function (x) { return x.r === r; })) return msg(H.L(DB.errs.dup), true);
        if (!N) return msg(H.L(DB.errs.name), true);
        if (!/^\d+$/.test(M0) || +M0 > 100) return msg(H.L(DB.errs.marks), true);
        add.push({r: r, n: N.slice(0, 40), v: V, m: +M0});
        ["#dbR", "#dbN", "#dbM"].forEach(function (q) { el.querySelector(q).value = ""; });
        msg(H.L(DB.added).replace("{n}", H.num(DB_ROWS.length + add.length)));
        mark(0);
      }
      function report() {
        var r = rows(), tot = r.reduce(function (a, x) { return a + x.m; }, 0);
        var sub = H.L(DB.sorts[sort]) + " · " + (filt >= 0 ? H.L(DB_VIL[filt]) : H.L(DB.all));
        el.querySelector("#dbrep").innerHTML = '<div class="dbrep"><h4>' + H.T(DB.repH) + '</h4><p class="hint">' + H.esc(sub) + "</p>" + table(r) +
          '<p class="dbsum"><span>' + H.T(DB.repTotal) + ": <b>" + H.num(r.length) + "</b></span><span>" + H.T(DB.repAvg) + ": <b>" + H.num(r.length ? (Math.round(10 * tot / r.length) / 10) : 0) + "</b></span><span>" + H.T(DB.repTop) + ": <b>" + H.num(r.length ? Math.max.apply(null, r.map(function (x) { return x.m; })) : 0) + "</b></span></p></div>" +
          (filt === 0 && sort === 2 ? "" : '<p class="hint">' + H.T(DB.repWrong) + "</p>");
        if (filt === 0 && sort === 2) mark(4);
      }
      function onClick(e) {
        var t = e.target.closest("[data-db]"); if (!t) return;
        if (t.getAttribute("data-db") === "add") addRec(); else report();
      }
      function onChange(e) {
        if (e.target.id === "dbS") { sort = +e.target.value; if (sort === 1) mark(1); if (sort === 2) mark(2); paint(); }
        if (e.target.id === "dbF") { filt = +e.target.value; if (filt === 0) mark(3); paint(); }
      }
      el.addEventListener("click", onClick); el.addEventListener("change", onChange); paint();
      return function () { el.removeEventListener("click", onClick); el.removeEventListener("change", onChange); };
    }
  };

  window.ICT_LABS = {uninstall: uninstall, trouble: trouble, password: password, sheet: sheet, pixel: pixel, binary: binary, gates: gates, html: htmlLab, sql: sqlLab, topology: topology, word: word, email: email, figs: figs, dbms: dbLab, paint: paint};
})();
