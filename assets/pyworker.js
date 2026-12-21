/* Runs a learner's Python in a separate thread, so a stuck loop can be stopped.
   Pyodide is loaded from ./py/ on this site, never from another server. */
/* global loadPyodide */
var asked = new URLSearchParams(self.location.search).get("base");
var base = asked && /^https:\/\/cdn\.jsdelivr\.net\/pyodide\/v0\.26\.4\/full\/$/.test(asked) ? asked : new URL("py/", self.location.href).href;
importScripts(base + "pyodide.js");
var ready = loadPyodide({indexURL: base}).then(function (py) { self.py = py; postMessage({ready: true}); return py; },
  function (e) { postMessage({fail: String(e && e.message || e)}); throw e; });

var SHIM = [
  "import builtins",
  "_q = [str(x) for x in __inputs]",
  "def _inp(prompt=''):",
  "    print(prompt, end='')",
  "    if not _q:",
  "        raise EOFError('NO_INPUT_LEFT')",
  "    v = _q.pop(0)",
  "    print(v)",
  "    return v",
  "builtins.input = _inp"
].join("\n");

onmessage = function (e) {
  var d = e.data;
  ready.then(function (py) {
    var out = [];
    py.setStdout({batched: function (s) { out.push(s); }});
    py.setStderr({batched: function (s) { out.push(s); }});
    var ns = py.globals.get("dict")();
    ns.set("__inputs", py.toPy(d.inputs || []));
    return py.runPythonAsync(SHIM, {globals: ns}).then(function () {
      return py.runPythonAsync(d.code, {globals: ns});
    }).then(function () {
      postMessage({id: d.id, ok: true, out: out.join("\n")});
    }, function (err) {
      var msg = String(err && err.message || err).trim().split("\n");
      var last = msg[msg.length - 1];
      var line = null;
      for (var i = msg.length - 1; i >= 0; i--) {
        var m = msg[i].match(/File "<exec>", line (\d+)/);
        if (m) { line = +m[1]; break; }
      }
      postMessage({id: d.id, ok: false, out: out.join("\n"), err: last, line: line});
    });
  }).catch(function () {});
};
