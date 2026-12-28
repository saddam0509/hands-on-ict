// Opens every screen of every chapter in Bangla and English, student and teacher mode, plus the worksheet,
// and plays through the interactive screens. Fails on any script error or empty screen.
import { JSDOM, VirtualConsole } from "jsdom";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = process.env.SITE_ROOT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => errors.push(String((e && (e.stack || e.message)) || e)));
vc.on("error", (e) => errors.push(String(e)));
const dom = await JSDOM.fromFile(path.join(root, "index.html"), { runScripts: "dangerously", resources: "usable", pretendToBeVisual: true, virtualConsole: vc });
await new Promise((r) => dom.window.addEventListener("load", r));
const w = dom.window, d = w.document;
w.print = () => {}; w.scrollTo = () => {}; w.ICT_FAST = true;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const go = (h) => { w.location.hash = h; w.ICT_APP.render(); };
const click = (el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
const q1 = (s) => d.querySelector(s), qa = (s) => Array.from(d.querySelectorAll(s));
let screens = 0;
const fails = [];
function check(label) {
  const sc = q1(".screen") || q1("#app");
  if (!sc || sc.textContent.trim().length < 20) fails.push("empty: " + label);
  const text = d.getElementById("app").innerHTML.replace(/<[^>]+>/g, " ");
  if (/undefined|\[object Object\]|NaN/.test(text)) fails.push("bad text: " + label);
}
function setMode(m) { const b = q1('[data-act="mode"][data-m="' + m + '"]'); if (!b.classList.contains("on")) click(b); }
function setLang(l) { if (d.documentElement.lang !== l) click(q1('[data-act="lang"]')); }
const keys = Object.keys(w.ICT.chapters);
for (const lang of ["bn", "en"]) for (const mode of ["student", "teacher"]) {
  go("#/"); setLang(lang); setMode(mode); click(q1('[data-act="clear"]')); click(q1('[data-act="clear"]')); check("home " + lang + " " + mode);
  for (const c of w.ICT.course.classes) { go("#/c/" + c.id); check("class " + c.id + " " + lang + " " + mode); }
  for (const k of keys) {
    const n = w.ICT_APP.steps(k).length;
    for (let i = 0; i < n; i++) {
      go("#/ch/" + k + "/" + i); screens++;
      const label = k + "/" + i + " " + lang + " " + mode;
      check(label);
      const s = w.ICT_APP.steps(k)[i];
      if (s.type === "choice" && mode === "student") { const o = q1('[data-act="opt"]'); if (o) click(o); check(label + " picked"); }
      if (s.type === "sort" && mode === "student") {
        s.items.forEach((it, j) => click(q1('[data-act="sortPick"][data-i="' + j + '"][data-b="' + it.b + '"]')));
        click(q1('[data-act="sortDone"]'));
        const sl = q1(".scoreline"); if (!sl) fails.push("sort score " + label);
      }
      if (s.type === "order" && mode === "student") {
        for (let j = 0; j < s.steps.length; j++) { const bt = q1('[data-act="ordPick"][data-i="' + j + '"]'); if (!bt) { fails.push("order missing " + j + " " + label); break; } click(bt); }
        if (!q1(".win")) fails.push("order not won " + label);
      }
      if (s.type === "trace") { for (let j = 0; j < s.steps.length; j++) { const nb = q1('[data-act="trNext"]'); if (nb && !nb.disabled) click(nb); } check(label + " traced"); }
      if (s.type === "mcq" && mode === "student") { s.qs.forEach((q, j) => click(q1('[data-act="mcq"][data-q="' + j + '"][data-o="' + q.a + '"]'))); if (!q1(".scoreline")) fails.push("mcq score " + label); }
      if ((s.type === "mcq" || s.type === "cq") && mode === "teacher") { click(q1('[data-act="reveal"]')); if (s.type === "mcq" && !q1(".opt.right")) fails.push("reveal " + label); if (s.type === "cq" && qa(".model").length !== s.parts.length) fails.push("cq reveal " + label); }
      if (s.type === "cq" && mode === "student") { s.parts.forEach((p, j) => { const bt = q1('[data-act="cqOpen"][data-i="' + j + '"]'); if (bt) click(bt); }); if (qa(".model").length !== s.parts.length) fails.push("cq models " + label); }
      if (s.type === "game") {
        await sleep(5); // let the hashchange redraw settle before playing
        const lab = q1("#lab");
        if (!lab || lab.textContent.trim().length < 10) fails.push("game empty " + label);
        if (mode === "student") {
          const g = (sel) => lab.querySelector(sel);
          if (s.game === "robot") {
            const SOL = { "6-6/robo1": [["f","f","f","f"], ["f","r","f","f","r","f"], ["f","r","f","f","l","f","f","f"]], "6-6/robo2": [[["L",8],"f","E"], [["L",3],"f","r","f","l","E"]], "7-6/robo": [[["L",3],"f","f","r","E"], [["L",3],"f","l","f","r","E"], [["L",6],"f","E","r","f","f","r",["L",6],"f","E"]], "910-6/robo": [[["L",4],"f","r","f","l","E"], [["L",3],"f","f","f","r","E"], [["L",5],"f","E","r","f","f","r",["L",5],"f","E","l","f","f"]] };
            const sol = SOL[k + "/" + s.id];
            if (!sol) fails.push("no robot solution in test " + label);
            else for (let lv = 0; lv < sol.length; lv++) {
              for (const t of sol[lv]) {
                if (Array.isArray(t)) { click(g('[data-g="add"][data-k="L"]')); const cyc = qa('#lab [data-g="cyc"]').pop(); for (let n = 2; n < t[1]; n++) click(qa('#lab [data-g="cyc"]').pop()); if (!cyc) fails.push("no loop block " + label); }
                else { const bt = g('[data-g="add"][data-k="' + t + '"]'); if (!bt || bt.disabled) { fails.push("robot block " + t + " lv" + lv + " " + label); break; } click(bt); }
              }
              click(g('[data-g="run"]')); await sleep(150);
              if (lv < sol.length - 1) { const nx = g('[data-g="next"]'); if (!nx) { fails.push("robot level " + lv + " not won " + label + ": " + (g(".gmsg") || {}).textContent); break; } click(nx); }
            }
          }
          if (s.game === "match") {
            for (let p = 0; p < s.pairs.length; p++) { const ids = qa('#lab .mcard[data-p="' + p + '"]').map((c) => c.getAttribute("data-i")); ids.forEach((id) => click(g('.mcard[data-i="' + id + '"]'))); }
          }
          if (s.game === "race") {
            click(g('[data-g="go"]'));
            s.qs.forEach((qq) => { click(g('[data-g="ans"][data-v="' + (qq.a ? 1 : 0) + '"]')); click(g('[data-g="nx"]')); });
          }
          if (s.game === "catch") {
            click(g('[data-g="go"]'));
            for (let t = 0; t < 400 && !(w.ICT_APP.ans && false); t++) { await sleep(6); const f = g('.fall[data-ok="1"]:not(.hitd)'); if (f) click(f); if (g(".gwin")) break; }
          }
          const nb = q1('.navrow [data-nav="next"]');
          if (!g(".gwin") || (nb && nb.disabled)) fails.push("game not won " + s.game + " " + label);
        }
      }
      if (s.type === "lab") {
        const lab = q1("#lab");
        if (s.lab === "uninstall") { click(lab.querySelector('[data-lab="del"]')); click(lab.querySelector('[data-lab="un"]')); if (lab.querySelector("#unBoth").hidden) fails.push("uninstall " + label); }
        if (s.lab === "trouble") {
          let guard = 0;
          for (;;) {
            if (++guard > 60) { fails.push("trouble stuck " + label); break; }
            const nx = lab.querySelector('[data-ts="next"]'); if (nx) { click(nx); continue; }
            const opts = lab.querySelectorAll("[data-ts]"); if (!opts.length) break;
            click(opts[opts.length - 1]); const a0 = lab.querySelector('[data-ts="0"]'); if (a0) click(a0);
          }
          if (!lab.querySelector(".win")) fails.push("trouble not finished " + label);
        }
        if (s.lab === "password") {
          const inp = lab.querySelector("#pwi"); inp.value = "123456"; inp.dispatchEvent(new w.Event("input"));
          if (lab.textContent.indexOf("✕") < 0) fails.push("pw weak " + label);
          click(lab.querySelector('[data-pw="gen"]'));
          if (!/শক্তিশালী|strong/i.test(lab.querySelector("#pwo").textContent)) fails.push("pw passphrase " + label + ": " + lab.querySelector("#pwi").value);
        }
        if (s.lab === "sheet") {
          const inp = lab.querySelector("#shin");
          const put = (cell, v) => { click(lab.querySelector('[data-cell="' + cell + '"]')); inp.value = v; click(lab.querySelector('[data-sh="set"]')); };
          put("E2", "255"); if (!/=/.test(lab.querySelector("#shmsg").textContent)) fails.push("sheet typed hint " + label);
          put("E2", "=SUMM(B2:D2)"); if (lab.querySelector('[data-cell="E2"]').textContent !== "#NAME?") fails.push("sheet name err " + label);
          put("E2", "=sum(b2:d2)"); put("F2", "=AVERAGE(B2:D2)"); put("G2", '=IF(F2>=33,"পাস","ফেল")');
          if (lab.querySelectorAll(".shtasks li.ok").length !== 3) fails.push("sheet row2 " + label + " " + lab.querySelectorAll(".shtasks li.ok").length);
          click(lab.querySelector('[data-sh="fill"]'));
          if (lab.querySelector('[data-cell="G5"]').textContent !== "ফেল") fails.push("sheet fill G5 " + label + ": " + lab.querySelector('[data-cell="G5"]').textContent);
          put("B6", "=MAX(B2:B5)");
          if (!lab.querySelector(".win")) fails.push("sheet not won " + label);
        }
        if (s.lab === "pixel") {
          ["10", "50", "300"].forEach(v => click(lab.querySelector('[data-px="' + v + '"]')));
          const z = lab.querySelector("#pxz"); z.value = "6"; z.dispatchEvent(new w.Event("input"));
          if (!lab.querySelector(".win")) fails.push("pixel not won " + label);
          if (!/৫৪০০০|54000/.test(lab.querySelector("#pxinfo").textContent)) fails.push("pixel info " + label + ": " + lab.querySelector("#pxinfo").textContent);
        }
        if (s.lab === "paint") {
          click(lab.querySelector('[data-pt="fill"]')); click(lab.querySelector('[data-pcol="0"]')); click(lab.querySelector('[data-c="0"]'));
          if (lab.querySelector(".win")) fails.push("paint won too early " + label);
          click(lab.querySelector('[data-pt="ghost"]'));
          const reds = Array.from(lab.querySelectorAll(".pc.gh")).map(c => c.getAttribute("data-c"));
          if (reds.length !== 52) fails.push("paint guide " + label + ": " + reds.length);
          click(lab.querySelector('[data-pt="pen"]')); click(lab.querySelector('[data-pcol="1"]'));
          reds.forEach(i => click(lab.querySelector('[data-c="' + i + '"]')));
          if (!lab.querySelector(".win")) fails.push("paint not won " + label + ": " + lab.querySelector("#ptwin").textContent);
          click(lab.querySelector('[data-pt="undo"]'));
          if (lab.querySelector('[data-c="' + reds[reds.length - 1] + '"]').style.background.indexOf("244") < 0 && lab.querySelector('[data-c="' + reds[reds.length - 1] + '"]').style.background.indexOf("f42a41") < 0) {} else fails.push("paint undo " + label);
        }
        if (s.lab === "binary") {
          const flip = v => { for (let i = 0; i < 8; i++) if ((v >> i) & 1) click(lab.querySelector('[data-bit="' + i + '"]')); };
          [45, 200, 7].forEach(v => { click(lab.querySelector('[data-bs="clear"]')); flip(v); });
          if (!lab.querySelector(".win")) fails.push("binary not won " + label);
          if (lab.querySelector("#bsout").textContent.indexOf("111") < 0) fails.push("binary out " + label);
        }
        if (s.lab === "gates") {
          ["AND", "OR", "XOR", "NAND"].forEach(g => { click(lab.querySelector('[data-g="' + g + '"]')); const A = lab.querySelector('[data-in="a"]'), B = lab.querySelector('[data-in="b"]'); click(B); click(A); click(B); });
          lab.querySelector("#hsS").value = "AND"; lab.querySelector("#hsC").value = "XOR"; click(lab.querySelector("[data-ha]"));
          if (!lab.querySelector("#gha .err")) fails.push("gates wrong HA accepted " + label);
          lab.querySelector("#hsS").value = "XOR"; lab.querySelector("#hsC").value = "AND"; click(lab.querySelector("[data-ha]"));
          if (!lab.querySelector("#gwin .win")) fails.push("gates not won " + label + ": " + lab.querySelector(".hint").textContent);
        }
        if (s.lab === "dbms") {
          const set = (q, v) => { const e = lab.querySelector(q); e.value = v; e.dispatchEvent(new w.Event(q.startsWith("#dbS") || q.startsWith("#dbF") || q === "#dbV" ? "change" : "input", {bubbles: true})); };
          const addB = () => click(lab.querySelector('[data-db="add"]'));
          set("#dbR", "abc"); addB(); if (!lab.querySelector("#dbmsg.err")) fails.push("db roll type " + label);
          set("#dbR", "1"); set("#dbN", "X"); set("#dbM", "50"); addB(); if (!lab.querySelector("#dbmsg.err")) fails.push("db dup roll " + label);
          set("#dbR", "৯৯"); set("#dbN", "Test"); set("#dbM", "120"); addB(); if (!lab.querySelector("#dbmsg.err")) fails.push("db marks range " + label);
          set("#dbM", "৮৮"); addB(); if (!lab.querySelector("#dbmsg.ok")) fails.push("db add " + label + ": " + lab.querySelector("#dbmsg").textContent);
          set("#dbS", "1"); set("#dbS", "2"); set("#dbF", "0"); click(lab.querySelector('[data-db="report"]'));
          if (!lab.querySelector(".dbrep")) fails.push("db report " + label);
          if (!lab.querySelector("#dbwin .win")) fails.push("db not won " + label + " " + lab.querySelectorAll(".shtasks li.ok").length);
        }
        if (s.lab === "sql") {
          const ed = lab.querySelector("#sqed"), go = () => click(lab.querySelector('[data-sq="run"]'));
          ed.value = "SELECT * FROM student WHERE district = \"Dhaka\""; go();
          if (!lab.querySelector("#sqout .err")) fails.push("sql quote err " + label);
          ed.value = "DELETE FROM student"; go();
          if (!lab.querySelector("#sqout .err")) fails.push("sql only err " + label);
          ["SELECT * FROM student;", "select gpa, name from student", "SELECT * FROM student WHERE gpa >= 4.5 ORDER BY gpa", "SELECT * FROM student WHERE district = 'dhaka' ORDER BY name ASC", "SELECT * FROM student WHERE name LIKE 's%'", "SELECT roll, name, district, grp, gpa FROM student WHERE grp = 'Science' ORDER BY gpa DESC"].forEach(q => { ed.value = q; go(); });
          if (lab.querySelectorAll(".shtasks li.ok").length !== 6) fails.push("sql tasks " + label + " " + lab.querySelectorAll(".shtasks li.ok").length);
          if (!lab.querySelector("#sqwin .win")) fails.push("sql not won " + label);
        }
        if (s.lab === "topology") {
          const pick = k => click(lab.querySelector('[data-tp="' + k + '"]'));
          const alive = () => lab.querySelector("#tpstat").textContent;
          pick("star"); click(lab.querySelector("[data-hub]"));
          if (!/(০|0)\/(৬|6)/.test(alive())) fails.push("topo hub " + label + ": " + alive());
          pick("mesh"); click(lab.querySelector('[data-e="0"]'));
          if (!/(৫|5)\/(৫|5)/.test(alive())) fails.push("topo mesh " + label + ": " + alive());
          pick("ring"); click(lab.querySelector('[data-e="2"]'));
          pick("bus"); click(lab.querySelector('[data-e="7"]'));
          if (!/(৫|5)\/(৬|6)/.test(alive())) fails.push("topo bus drop " + label + ": " + alive());
          if (!lab.querySelector("#tpwin .win")) fails.push("topo not won " + label);
        }
        if (s.lab === "word") {
          await new Promise(r => setTimeout(r, 30));
          const wl = q1("#lab"), wd = s.wp || "notice";
          const sel = ks => { click(wl.querySelector('[data-wp="none"]')); ks.forEach(k => click(wl.querySelector('[data-k="' + k + '"]'))); };
          const tool = a => click(wl.querySelector('[data-wp="' + a + '"]'));
          tool("b"); if (!/লাইন|line/.test(wl.querySelector("#wpmsg").textContent)) fails.push("word no-pick msg " + label);
          if (wd === "notice") { sel([0]); tool("b"); tool("ac"); tool("l"); sel([3, 4, 5]); tool("ul"); sel([6]); tool("ar"); }
          else { sel([0]); tool("b"); tool("l"); tool("ac"); sel([1]); tool("aj"); sel([2]); tool("u"); sel([3, 4, 5]); tool("ol"); sel([6]); tool("i"); tool("s"); sel([7]); tool("ar"); }
          if (!wl.querySelector("#wpwin .win")) fails.push("word not won " + label + " ok=" + wl.querySelectorAll(".shtasks li.ok").length);
          tool("undo"); if (wl.querySelectorAll(".shtasks li.ok").length === wl.querySelectorAll(".shtasks li").length) fails.push("word undo " + label);
        }
        if (s.lab === "email") {
          await new Promise(r => setTimeout(r, 30));
          const el2 = q1("#lab"), set = (id, v) => { const f = el2.querySelector(id); f.value = v; f.dispatchEvent(new w.Event("input", {bubbles: true})); };
          const send = () => click(el2.querySelector("[data-emsend]")), msg = () => el2.querySelector("#emmsg").textContent;
          set("#emto", "rina akter"); send(); if (!/ফাঁকা|space/.test(msg())) fails.push("email space " + label);
          set("#emto", "rina.akter@example.com"); set("#emsub", "Science project"); set("#embody", "Dear Madam,\nHere is my science project file.\nSadia");
          click(el2.querySelector('[data-emf="2"]')); send(); if (!/exe/.test(msg())) fails.push("email exe " + label);
          click(el2.querySelector('[data-emrm="2"]')); click(el2.querySelector('[data-emf="0"]')); send();
          if (!el2.querySelector("#emwinmsg .win")) fails.push("email not won " + label + " msg=" + msg());
        }
        if (s.lab === "html") {
          await new Promise(r => setTimeout(r, 30));
          const hl = q1("#lab"), ed = hl.querySelector("#hted");
          ed.value = '<h1>Club</h1><p>We build things.</p><ul><li>a</li><li>b</li><li>c</li></ul><a href="x.html">x</a><table><tr><td>1</td></tr><tr><td>2</td></tr></table><script>parent.HACK=1</script>';
          ed.dispatchEvent(new w.Event("input"));
          await new Promise(r => setTimeout(r, 400));
          if (!hl.querySelector("#htwin .win")) fails.push("html not won " + label + " ok=" + hl.querySelectorAll(".shtasks li.ok").length);
          if (hl.querySelector("#htview").getAttribute("sandbox") !== "") fails.push("html sandbox " + label);
          if (w.HACK) fails.push("html script ran " + label);
        }
        check(label + " lab");
      }
      if (mode === "student" && s.type !== "end") { const nx = q1(".navrow .btn:not(.ghost)"); if (nx && nx.disabled) fails.push("next still locked " + label); }
      if (s.type === "code" && !q1("#code")) fails.push("no editor " + label);
    }
    go("#/ws/" + k); check("worksheet " + k + " " + lang);
    if (!/Answer key|উত্তরমালা/.test(q1(".sheet.pb").textContent)) fails.push("worksheet key " + k + " " + lang);
  }
}
// home page: five classes, no chapter list; class page: every chapter in one list
const wait = (ms) => new Promise(r => setTimeout(r, ms));
const key = (k) => d.dispatchEvent(new w.KeyboardEvent("keydown", { key: k, bubbles: true }));
setLang("bn"); setMode("student"); go("#/");
if (qa(".tiles .tile").length !== 5) fails.push("home tiles " + qa(".tiles .tile").length);
if (qa(".nowc").length) fails.push("home still lists chapters");
if (!q1("#classes")) fails.push("home no #classes");
for (const c of w.ICT.course.classes) { go("#/c/" + c.id); if (qa(".chapters > li").length !== c.ch.length) fails.push("class list " + c.id); }
// tracks: Madrasa shows 5 classes, technical 2, and a shared chapter opened from a Dakhil class goes back to it
const trk = (id) => { go("#/"); const bt = q1('[data-act="track"][data-t="' + id + '"]'); if (!bt) { fails.push("track button " + id); return; } click(bt); go("#/"); };
trk("mad"); if (qa(".tiles .tile").length !== 5) fails.push("mad tiles " + qa(".tiles .tile").length);
trk("tech"); if (qa(".tiles .tile").length !== 2) fails.push("tech tiles " + qa(".tiles .tile").length);
if (!q1(".trnote")) fails.push("tech note");
go("#/c/d910"); go("#/ch/910-4/1"); if (!q1('.crumbb[data-go="#/c/d910"]')) fails.push("d910 crumb");
go("#/c/910"); go("#/ch/910-4/1"); if (!q1('.crumbb[data-go="#/c/910"]')) fails.push("910 crumb");
trk("gen"); if (qa(".tiles .tile").length !== 5) fails.push("gen tiles again " + qa(".tiles .tile").length);
// Present mode
setMode("teacher"); go("#/c/910");
const pb = q1('[data-act="present"][data-k="910-2"]'); if (!pb) fails.push("no present button");
click(pb); await wait(20);
if (!d.documentElement.classList.contains("present") || !q1(".pres")) fails.push("present did not start");
if (!/#\/ch\/910-2\/1$/.test(w.location.hash)) fails.push("present start step " + w.location.hash);
if (q1(".top")) fails.push("present shows header");
key("n"); if (!d.documentElement.classList.contains("notes")) fails.push("present N");
key("b"); if (!d.documentElement.classList.contains("blank")) fails.push("present B");
key("x"); if (d.documentElement.classList.contains("blank")) fails.push("present unblank");
key("ArrowRight"); await wait(20); if (!/\/2$/.test(w.location.hash)) fails.push("present next key " + w.location.hash);
key("ArrowLeft"); await wait(20); key("ArrowLeft"); await wait(20); if (!/\/1$/.test(w.location.hash)) fails.push("present back stops at 1 " + w.location.hash);
go("#/ch/910-2/0"); await wait(20); if (!/\/1$/.test(w.location.hash)) fails.push("present skips plan " + w.location.hash);
for (const lang of ["bn", "en"]) { setLangP(lang);
  for (const k of keys) { const n = w.ICT_APP.steps(k).length; for (let i = 1; i < n; i++) { go("#/ch/" + k + "/" + i); screens++;
    const pbody = q1(".pres-body"); if (!pbody || pbody.textContent.trim().length < 20) fails.push("present empty " + k + "/" + i + " " + lang);
    const txt = d.getElementById("app").innerHTML.replace(/<[^>]+>/g, " "); if (/undefined|\[object Object\]|NaN/.test(txt)) fails.push("present bad text " + k + "/" + i); } } }
key("Escape"); await wait(20);
if (d.documentElement.classList.contains("present") || q1(".pres")) fails.push("present did not exit");
function setLangP(l) { if (d.documentElement.lang !== l) { const was = d.documentElement.classList.contains("present"); key("Escape"); click(q1('[data-act="lang"]')); if (was) { go("#/c/910"); click(q1('[data-act="present"][data-k="910-2"]')); } } }
// Teacher desk: class list, lesson plan and slides for every chapter
go("#/");
setMode("teacher");
for (const lang of ["bn", "en"]) { go("#/"); setLang(lang);
  go("#/c/910"); if (!q1(".dlist") || q1(".lvmap")) fails.push("teacher class page is not the desk list " + lang);
  if (!q1('.drow [data-go="#/t/910-2"]') || !q1('.drow [data-go="#/sl/910-2/0"]')) fails.push("desk row buttons " + lang);
  for (const k of keys) {
    go("#/t/" + k); screens++;
    const pp = q1(".paper"); if (!pp || pp.textContent.trim().length < 200) fails.push("plan empty " + k + " " + lang);
    if (!q1(".dinfo") || !q1(".dflow")) fails.push("plan tables " + k);
    const ptxt = d.getElementById("app").innerHTML.replace(/<[^>]+>/g, " "); if (/undefined|\[object Object\]|NaN/.test(ptxt)) fails.push("plan bad text " + k + " " + lang);
    for (let i = 0; ; i++) { go("#/sl/" + k + "/" + i); screens++;
      const sb = q1(".slide"); if (!sb || sb.textContent.trim().length < 10) { fails.push("slide empty " + k + "/" + i + " " + lang); break; }
      if (q1(".top")) fails.push("slide shows header " + k);
      const st = d.getElementById("app").innerHTML.replace(/<[^>]+>/g, " "); if (/undefined|\[object Object\]|NaN/.test(st)) fails.push("slide bad text " + k + "/" + i + " " + lang);
      const rv = q1('[data-act="slReveal"]'); if (rv) { if (rv.getAttribute("aria-pressed") !== "true") click(rv); if ((q1(".st-mcq") || q1(".st-ask")) && !q1(".sopts li.right")) fails.push("slide reveal " + k + "/" + i); if (q1(".st-cq") && !q1(".scq .model")) fails.push("cq reveal " + k + "/" + i); }
      if (!q1('[data-nav="next"]')) { if (i < 4) fails.push("too few slides " + k); break; } } } }
go("#/"); setLang("bn"); go("#/sl/910-2/0"); key("ArrowRight"); await wait(20); if (!/#\/sl\/910-2\/1$/.test(w.location.hash)) fails.push("slide next key " + w.location.hash);
key("n"); if (!d.documentElement.classList.contains("notes")) fails.push("slide N"); key("n");
const act = Array.from({length: 40}, (_, i) => i).find((i) => { go("#/sl/910-2/" + i); return !!q1('[data-act="slOpen"]'); });
if (act == null) fails.push("no activity slide in 910-2");
else { click(q1('[data-act="slOpen"]')); await wait(20); if (!q1(".pres") || !/#\/ch\/910-2\//.test(w.location.hash)) fails.push("activity did not open " + w.location.hash);
  key("Escape"); await wait(20); if (w.location.hash !== "#/sl/910-2/" + act) fails.push("Esc did not return to slide " + w.location.hash); }
key("Escape"); await wait(20); if (w.location.hash !== "#/t/910-2" || d.documentElement.classList.contains("slmode")) fails.push("slides Esc to plan " + w.location.hash);
go("#/ch/910-2/0"); if (!q1('[data-go="#/t/910-2"]')) fails.push("plan step links to desk");
setMode("student");
go("#/"); click(q1('[data-act="clear"]')); click(q1('[data-act="clear"]'));
if (w.localStorage && Object.keys(JSON.parse(w.localStorage.getItem("ict1.ans") || "{}")).length) fails.push("clear data");
if (Object.values(w.ICT_APP.stats("910-2")).some((v, i) => i % 2 === 0 && v > 0)) fails.push("clear did not reset scores");
// author card and footer
for (const lang of ["bn", "en"]) { go("#/"); setLang(lang);
  const av = q1(".author img.avatar"); if (!av || !/author\.jpg$/.test(av.getAttribute("src")) || !av.getAttribute("alt")) fails.push("author photo " + lang);
  if (!qa(".author-body a").some((a) => a.href === "https://www.linkedin.com/in/md-saddam-hossain-05091991/" && a.target === "_blank" && /noopener/.test(a.rel))) fails.push("author linkedin " + lang);
  const f = q1("footer.site-foot"); if (!f) fails.push("footer on home " + lang);
  else { const hrefs = Array.from(f.querySelectorAll("a")).map((a) => a.href);
    for (const h of ["https://github.com/saddam0509/hands-on-ict", "https://github.com/saddam0509/hands-on-ict/issues", "https://github.com/saddam0509/hands-on-ict/blob/main/LICENSE", "https://github.com/saddam0509/hands-on-ict/blob/main/LICENSE-CONTENT.md", "https://www.linkedin.com/in/md-saddam-hossain-05091991/"]) if (!hrefs.includes(h)) fails.push("footer link " + h + " " + lang);
    if (f.querySelector('[data-act="clear"]')) fails.push("clear button still in footer"); }
  if (!q1('header.top [data-act="clear"]')) fails.push("reset in top bar on home " + lang);
  go("#/c/910"); if (!q1("footer.site-foot")) fails.push("footer on class page " + lang);
  go("#/ch/910-1/1"); if (!q1("footer.site-foot")) fails.push("footer on chapter page " + lang);
  if (!q1('header.top [data-act="clear"]')) fails.push("reset in top bar on chapter " + lang);
  check("footer " + lang); }
console.log("screens opened: " + screens + ", chapters: " + keys.join(", "));
const real = errors.filter((e) => !/Worker is not defined|Not implemented/.test(e));
if (real.length) console.log("SCRIPT ERRORS:\n" + real.slice(0, 10).join("\n---\n"));
if (fails.length) console.log("FAILS:\n" + fails.slice(0, 40).join("\n"));
console.log(real.length || fails.length ? "UI TEST FAILED" : "UI TEST PASSED");
process.exit(real.length || fails.length ? 1 : 0);
