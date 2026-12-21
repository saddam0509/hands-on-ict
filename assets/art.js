/* Pictures drawn in code: Tuni the tailorbird (our guide), icons, and the home scene.
   Everything here is original artwork, made for this site. */
(function () {
  "use strict";

  /* ---------- Tuni, a tailorbird. Moods: hi, happy, think, wave ---------- */
  function tuniG(mood) {
    var eye = mood === "happy"
      ? '<path d="M77 49q5-6 10 0" fill="none" stroke="#1d1b3a" stroke-width="2.8" stroke-linecap="round"/>'
      : '<circle cx="82" cy="48" r="5.6" fill="#fff"/><circle cx="' + (mood === "think" ? 83 : 83.6) + '" cy="' + (mood === "think" ? 45.8 : 48.6) + '" r="3.3" fill="#1d1b3a"/><circle cx="' + (mood === "think" ? 84 : 84.8) + '" cy="' + (mood === "think" ? 44.6 : 47.2) + '" r="1.1" fill="#fff"/>';
    var wing = mood === "wave"
      ? '<path d="M46 70C38 56 44 40 58 38c4 12 0 26-12 32z" fill="#6fb23a"/>'
      : '<path d="M41 72c8-11 25-9 30 3-8 11-23 11-30-3z" fill="#6fb23a"/><path d="M47 76c6 3 13 3 18 0" fill="none" stroke="#5a9a2c" stroke-width="1.6" stroke-linecap="round"/>';
    var extra = mood === "think" ? '<circle cx="104" cy="30" r="3" fill="#ffc935"/><circle cx="111" cy="20" r="4.4" fill="#ffc935"/>' : "";
    return '<ellipse cx="60" cy="112" rx="26" ry="4" fill="#000" opacity=".12"/>' +
      '<path d="M37 72C22 54 19 33 26 16c8 8 14 26 20 50z" fill="#5d9e2f"/>' +
      '<path d="M54 95l-2 13M66 95v13M47 108h9M62 108h9" stroke="#e98a5b" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="60" cy="78" rx="28" ry="22" fill="#8fd14f"/>' +
      '<ellipse cx="67" cy="85" rx="18" ry="12.5" fill="#fbf6d8"/>' + wing +
      '<circle cx="76" cy="50" r="20" fill="#8fd14f"/>' +
      '<path d="M57 47c2-14 16-21 29-15 6 3 9 8 9 12-11-6-25-4-38 3z" fill="#ef6a2e"/>' +
      '<circle cx="83" cy="59" r="4" fill="#ff8fa3" opacity=".75"/>' + eye +
      '<path d="M94 50l21 4-21 3z" fill="#ffb23e"/><path d="M94 53.6h14" stroke="#e58f1c" stroke-width="1.2"/>' + extra;
  }
  function tuni(mood, cls) {
    return '<svg class="tuni ' + (cls || "") + '" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' + tuniG(mood || "hi") + "</svg>";
  }

  /* ---------- line icons, 24 x 24 ---------- */
  var P = {
    home: "M3 11l9-8 9 8M5 10v10h14V10",
    globe: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18",
    student: "M7 9a5 5 0 0110 0v11H7zM9 14h6M10 4h4",
    teacher: "M3 4h18v11H3zM8 20l4-5 4 5M7 8h6M7 11h9",
    text: "M3 18L8 6l5 12M5 14h6M14 18l3.5-8 3.5 8M15.3 15.5h4.4",
    next: "M5 12h14M13 6l6 6-6 6",
    back: "M19 12H5M11 6l-6 6 6 6",
    check: "M5 12.5l4.5 4.5L19 7",
    x: "M6 6l12 12M18 6L6 18",
    print: "M7 9V3h10v6M7 17H4v-8h16v8h-3M7 14h10v7H7z",
    lock: "M6 11h12v10H6zM8 11V8a4 4 0 018 0v3",
    wifi: "M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0M12 19.5h.01",
    book: "M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19V5M8 7h7",
    chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    game: "M6 9h12a4 4 0 014 4v1a3 3 0 01-5.5 1.7L15 14H9l-1.5 1.7A3 3 0 012 14v-1a4 4 0 014-4zM7 11v3M5.5 12.5h3M16 12h.01M18 13.5h.01",
    flask: "M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3M7.5 15h9",
    code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
    quiz: "M10 6h10M10 12h10M10 18h10M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2",
    pen: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
    trophy: "M8 4h8v5a4 4 0 01-8 0zM8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v3M9 21h6l-1-5h-4z",
    bulb: "M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0012 3z",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
    steps: "M4 19h5v-4h5v-4h5V5",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",
    redo: "M20 11a8 8 0 10-2.3 5.7M20 4v7h-7",
    full: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
    sort: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    play: "M7 4v16l13-8z",
    monitor: "M3 4h18v12H3zM8 20h8M12 16v4",
    mouse: "M8 3h8a3 3 0 013 3v9a6 6 0 01-6 6h-2a6 6 0 01-6-6V6a3 3 0 013-3zM12 3v6",
    net: "M5 4a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM19 4a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM12 15a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM7 7.5l4 8M17 7.5l-4 8M7.5 6.5h9",
    db: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
    clock: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2",
    heart: "M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z",
    gift: "M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z",
    wrench: "M14.7 6.3a4 4 0 0 0-5.3 5L3.5 17.2a1.9 1.9 0 0 0 2.7 2.7l5.9-5.9a4 4 0 0 0 5-5.3l-2.5 2.5-2.3-.6-.6-2.3z"
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + (P[name] || P.bulb) + '"/></svg>';
  }
  function star(cls) {
    return '<svg class="ic star ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.8l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.8l-5.8 3.3 1.5-6.4L2.8 9.4l6.5-.6z"/></svg>';
  }

  /* ---------- the home scene: Tuni on a laptop running Python ---------- */
  function hero(lang) {
    var out = lang === "bn" ? "হ্যালো, বাংলাদেশ!" : "Hello, Bangladesh!";
    var say = lang === "bn" ? "চলো খেলি!" : "Let's play!";
    return '<svg class="scene" viewBox="0 0 540 430" role="img" aria-label="' + (lang === "bn" ? "ল্যাপটপের ওপর বসে আছে টুনি পাখি, পর্দায় পাইথন কোড চলছে" : "Tuni the bird sits on a laptop running Python code") + '">' +
      '<circle cx="430" cy="110" r="84" fill="#4a63d9" opacity=".06"/><circle cx="80" cy="330" r="96" fill="#2a8f68" opacity=".06"/>' +
      // laptop
      '<path d="M60 340h420l34 34a8 8 0 01-6 13H32a8 8 0 01-6-13z" fill="#e6ecfb"/><path d="M214 352h112l-6 10H220z" fill="#c4cde8"/>' +
      '<rect x="92" y="138" width="356" height="210" rx="18" fill="#1d1b3a"/><rect x="106" y="152" width="328" height="182" rx="10" fill="#26296a"/>' +
      // code lines
      '<rect x="124" y="174" width="56" height="11" rx="5.5" fill="#ff7ac6"/><rect x="188" y="174" width="96" height="11" rx="5.5" fill="#ffc935"/>' +
      '<rect x="144" y="196" width="112" height="11" rx="5.5" fill="#3ee08f"/><rect x="264" y="196" width="40" height="11" rx="5.5" fill="#fff" opacity=".35"/>' +
      '<rect x="144" y="218" width="70" height="11" rx="5.5" fill="#6fb0ff"/><rect x="222" y="218" width="58" height="11" rx="5.5" fill="#ff8a2b"/>' +
      '<rect x="124" y="240" width="150" height="11" rx="5.5" fill="#fff" opacity=".35"/>' +
      '<g class="bob b2"><rect x="352" y="166" width="66" height="28" rx="14" fill="#19c37d"/><path d="M372 172v16l13-8z" fill="#fff"/></g>' +
      '<rect x="120" y="268" width="300" height="50" rx="10" fill="#33378a"/>' +
      '<text x="136" y="300" font-size="19" font-weight="700" fill="#8ff0bd" font-family="Baloo Da 2, Hind Siliguri, sans-serif">' + out + "</text>" +
      // floating shield card
      '<g class="bob b1"><g transform="translate(18 64) rotate(-9)"><rect width="92" height="100" rx="20" fill="#fff"/><path d="M46 18l26 10v18c0 17-11 27-26 31-15-4-26-14-26-31V28z" fill="#ff5e57"/><path d="M35 48l8 8 15-15" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g></g>' +
      // wifi bubble
      '<g class="bob b3"><circle cx="488" cy="250" r="38" fill="#ffc935"/><path d="M466 246a30 30 0 0144 0M473 255a20 20 0 0130 0M480 264a10 10 0 0116 0" fill="none" stroke="#1d1b3a" stroke-width="5" stroke-linecap="round"/><circle cx="488" cy="273" r="3.5" fill="#1d1b3a"/></g>' +
      // lock chip
      '<g class="bob b2"><g transform="translate(26 214) rotate(8)"><rect width="66" height="66" rx="18" fill="#7c5cff"/><rect x="19" y="30" width="28" height="22" rx="5" fill="#fff"/><path d="M24 30v-6a9 9 0 0118 0v6" fill="none" stroke="#fff" stroke-width="5"/></g></g>' +
      // sparkles
      '<path d="M150 70l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#ffc935"/><path d="M472 34l3.5 8 8 3.5-8 3.5-3.5 8-3.5-8-8-3.5 8-3.5z" fill="#8a72de"/><path d="M110 120l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#e07aa6" opacity=".8"/>' +
      // Tuni and her speech bubble
      '<g transform="translate(206 20) scale(1.02)">' + tuniG("wave") + "</g>" +
      '<g class="bob b1"><rect x="330" y="42" width="150" height="54" rx="27" fill="#fff"/><path d="M344 88l-14 18 30-12z" fill="#fff"/>' +
      '<text x="405" y="77" text-anchor="middle" font-size="23" font-weight="800" fill="#1d1b3a" font-family="Baloo Da 2, Hind Siliguri, sans-serif">' + say + "</text></g>" +
      "</svg>";
  }

  /* ---------- big screen in a classroom, for the teacher band ---------- */
  function classroom(lang) {
    return '<svg class="room" viewBox="0 0 420 300" aria-hidden="true" focusable="false">' +
      '<rect x="40" y="20" width="340" height="190" rx="16" fill="#fff"/><rect x="56" y="36" width="308" height="158" rx="8" fill="#2f6bff"/>' +
      '<rect x="76" y="58" width="150" height="16" rx="8" fill="#fff"/><rect x="76" y="86" width="210" height="10" rx="5" fill="#fff" opacity=".6"/>' +
      '<rect x="76" y="112" width="128" height="30" rx="15" fill="#ffc935"/><rect x="214" y="112" width="128" height="30" rx="15" fill="#fff" opacity=".9"/>' +
      '<rect x="76" y="150" width="128" height="30" rx="15" fill="#fff" opacity=".9"/><rect x="214" y="150" width="128" height="30" rx="15" fill="#19c37d"/>' +
      '<g transform="translate(300 40) scale(.5)">' + tuniG("happy") + "</g>" +
      [70, 150, 230, 310].map(function (x, i) {
        var c = ["#ff5e57", "#ffc935", "#19c37d", "#ff7ac6"][i];
        return '<circle cx="' + (x + 20) + '" cy="250" r="20" fill="' + c + '"/><path d="M' + (x - 6) + ' 300c0-22 12-32 26-32s26 10 26 32z" fill="' + c + '"/>' + (i % 2 ? '<path d="M' + (x + 36) + ' 262l12-30" stroke="' + c + '" stroke-width="9" stroke-linecap="round"/>' : "");
      }).join("") + "</svg>";
  }

  /* ---------- confetti, for a right answer or a finished chapter ---------- */
  function confetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var box = document.createElement("div"), cols = ["#ff5e57", "#ffc935", "#19c37d", "#2f6bff", "#ff7ac6", "#7c5cff", "#ff8a2b"];
    box.className = "confetti"; box.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 44; i++) {
      var p = document.createElement("i");
      p.style.left = (Math.random() * 100) + "%";
      p.style.background = cols[i % cols.length];
      p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      p.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
      p.style.animationDelay = (Math.random() * 0.25) + "s";
      if (i % 3 === 0) p.style.borderRadius = "50%";
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 2000);
  }

  window.ICT_ART = {tuni: tuni, tuniG: tuniG, icon: icon, star: star, hero: hero, classroom: classroom, confetti: confetti};
})();
