/* Python runner used by code screens. One worker, started only when a code screen needs it,
   so learners who never open a code lab never download Python.
   ICT_PY.run(code, inputs) -> Promise<{ok, out, err, line, timeout}> */
(function () {
  "use strict";
  var here = document.currentScript ? document.currentScript.src : location.href;
  var w = null, state = "off", waiters = [], jobs = {}, seq = 0, listeners = [];
  var LIMIT = 6000;

  function emit() { listeners.forEach(function (f) { try { f(state); } catch (e) {} }); }
  function settle(ok) { waiters.splice(0).forEach(function (f) { f(ok); }); }
  function start() {
    if (w) return;
    state = "loading"; emit();
    var wu = new URL("pyworker.js", here);
    // A host that can't serve Pyodide's own files (such as the preview) may point to the official Pyodide CDN instead.
    if (window.ICT_PY_BASE) wu.searchParams.set("base", window.ICT_PY_BASE);
    try { w = new Worker(wu.href); }
    catch (e) { state = "fail"; emit(); settle(false); return; }
    w.onmessage = function (e) {
      var d = e.data;
      if (d.ready) { state = "ready"; emit(); settle(true); return; }
      if (d.fail) { state = "fail"; emit(); settle(false); return; }
      var j = jobs[d.id]; if (!j) return;
      clearTimeout(j.t); delete jobs[d.id]; j.res(d);
    };
    w.onerror = function () { if (state === "loading") { state = "fail"; emit(); settle(false); } };
  }
  function whenReady() {
    start();
    if (state === "ready") return Promise.resolve(true);
    if (state === "fail") return Promise.resolve(false);
    return new Promise(function (r) { waiters.push(r); });
  }
  function restart() {
    if (w) { try { w.terminate(); } catch (e) {} }
    w = null; state = "off";
    Object.keys(jobs).forEach(function (k) { clearTimeout(jobs[k].t); });
    jobs = {};
    start();
  }
  function run(code, inputs) {
    return whenReady().then(function (ok) {
      if (!ok) return {ok: false, out: "", err: "PY_UNAVAILABLE"};
      return new Promise(function (res) {
        var id = ++seq;
        var t = setTimeout(function () { delete jobs[id]; restart(); res({ok: false, out: "", err: "TIMEOUT", timeout: true}); }, LIMIT);
        jobs[id] = {res: res, t: t};
        w.postMessage({id: id, code: code, inputs: inputs || []});
      });
    });
  }
  function retry() { if (state === "fail") { w = null; state = "off"; } start(); }

  window.ICT_PY = {
    run: run,
    warm: start,
    retry: retry,
    state: function () { return state; },
    on: function (f) { listeners.push(f); return function () { listeners = listeners.filter(function (x) { return x !== f; }); }; }
  };
})();
