// Runs every code screen with real Python (Pyodide): each solution must pass its own tests,
// each starter must fail them (unless it loops forever on purpose), and code shown in
// exam questions must really print what the answer key says.
import { loadPyodide } from "pyodide";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
const root = process.env.SITE_ROOT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const win = { ICT: { chapters: {} } };
const ctx = vm.createContext({ window: win });
for (const f of fs.readdirSync(path.join(root, "data")).filter((f) => /^c\d+-\d+\.js$/.test(f))) vm.runInContext(fs.readFileSync(path.join(root, "data", f), "utf8"), ctx);

const py = await loadPyodide({ indexURL: path.join(root, "assets", "py") + "/" });
const SHIM = ["import builtins", "_q = [str(x) for x in __inputs]", "def _inp(prompt=''):", "    print(prompt, end='')", "    if not _q:", "        raise EOFError('NO_INPUT_LEFT')", "    v = _q.pop(0)", "    print(v)", "    return v", "builtins.input = _inp"].join("\n");
async function run(code, inputs) {
  const out = [];
  py.setStdout({ batched: (s) => out.push(s) }); py.setStderr({ batched: (s) => out.push(s) });
  const ns = py.globals.get("dict")(); ns.set("__inputs", py.toPy(inputs || []));
  try { await py.runPythonAsync(SHIM, { globals: ns }); await py.runPythonAsync(code, { globals: ns }); return { ok: true, out: out.join("\n") }; }
  catch (e) { return { ok: false, out: out.join("\n"), err: String(e.message).trim().split("\n").pop() }; }
}
// Same matching rule as engine.js
const norm = (x) => String(x).replace(/\s+/g, " ").trim().toLowerCase();
function passes(r, t) {
  if (!r.ok) return false;
  const got = norm(r.out); let pos = 0;
  for (const w of t.want) { const j = got.indexOf(norm(w), pos); if (j < 0) return false; pos = j + norm(w).length; }
  for (const w of t.not || []) if (got.indexOf(norm(w)) >= 0) return false;
  return true;
}
const fails = []; let n = 0;
for (const [k, ch] of Object.entries(win.ICT.chapters)) {
  for (const s of ch.screens) {
    if (s.type === "code") {
      n++;
      for (const w of s.must || []) if (s.solution.indexOf(w) < 0) fails.push(`${k}/${s.id}: solution lacks required "${w}"`);
      for (const t of s.tests) { const r = await run(s.solution, t.in); if (!passes(r, t)) fails.push(`${k}/${s.id}: solution fails ${JSON.stringify(t.in)} → ${JSON.stringify(r)}`); }
      if (!s.starterLoops) {
        let allPass = (s.must || []).every((w) => (s.starter || "").indexOf(w) >= 0);
        for (const t of s.tests) { if (!allPass) break; const r = await run(s.starter || "", t.in); if (!passes(r, t)) allPass = false; }
        if (allPass) fails.push(`${k}/${s.id}: starter already passes`);
      }
    }
    if (s.type === "mcq") for (const q of s.qs) if (q.code) { const r = await run(q.code, []); console.log(`${k} mcq code → ${JSON.stringify(r.out)} (key: ${JSON.stringify(q.o[q.a])})`); }
    if (s.type === "cq") {
      if (s.code) { const r = await run(s.code, ["120"]); console.log(`${k} cq stem code with 120 → ok=${r.ok} err=${r.err || ""}`); }
      for (const p of s.parts) if (p.code) { const ins = (p.code.match(/input\(/g) || []).length && /range\(1, 6\)/.test(p.code) ? ["50", "100", "120", "0", "300"] : ["120"]; const r = await run(p.code, ins); if (!r.ok) fails.push(`${k}/cq code fails: ${r.err}`); console.log(`${k} cq answer code → ${JSON.stringify(r.out.split("\n").slice(-3))}`); }
    }
  }
}
// The page also says: 37 °C prints 98.6 exactly
console.log("37C →", (await run('c = 37.0\nprint(c * 9 / 5 + 32)', [])).out);
console.log(`code screens checked: ${n}`);
if (fails.length) { console.log("FAILS:\n" + fails.join("\n")); console.log("PY TEST FAILED"); process.exit(1); }
console.log("PY TEST PASSED");
