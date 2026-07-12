/* =====================================================================
   HANDPANOWA ŁÓDŹ — interaktywny handpan D Kurd
   Mapa dźwięków, akordy, progresje. Dźwięk poglądowy (synteza) — opcjonalny.
   ===================================================================== */
(function () {
  "use strict";
  var HL = window.HL || {};
  var U = window.HLu, I = window.HL_ICONS;
  var D = HL.dkurd;
  if (!D) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Dźwięk (Web Audio, opcjonalny, poglądowy) ---------- */
  var Sound = {
    on: false, ctx: null,
    ensure: function () { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ctx = null; } } if (this.ctx && this.ctx.state === "suspended") this.ctx.resume(); return this.ctx; },
    play: function (freq, when, dur) {
      if (!this.on) return;
      var ctx = this.ensure(); if (!ctx || !freq) return;
      when = when || ctx.currentTime; dur = dur || 1.8;
      var master = ctx.createGain();
      var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2600;
      master.connect(lp); lp.connect(ctx.destination);
      // podstawa + kilka składowych (charakter „metaliczny, miękki")
      var partials = [[1, 0.6], [2, 0.18], [3, 0.09], [4.2, 0.05]];
      partials.forEach(function (p) {
        var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = freq * p[0];
        var g = ctx.createGain(); g.gain.value = 0;
        o.connect(g); g.connect(master);
        var a = 0.006, peak = p[1];
        g.gain.setValueAtTime(0, when);
        g.gain.linearRampToValueAtTime(peak, when + a);
        g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
        o.start(when); o.stop(when + dur + 0.05);
      });
      master.gain.value = 0.9;
    }
  };

  /* ---------- Budowa SVG handpana ---------- */
  var CX = 200, CY = 200, R = 140, FR = 34, DR = 47;
  function polar(deg, r) { var rad = deg * Math.PI / 180; return [CX + r * Math.sin(rad), CY - r * Math.cos(rad)]; }
  var fieldEls = {}; // nazwa -> group element

  function buildSVG() {
    var stage = document.getElementById("handpan-stage");
    if (!stage) return;
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 400 400");
    svg.setAttribute("class", "handpan-svg");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", "Interaktywna mapa handpana D Kurd. Dotknij pola, aby poznać dźwięk.");

    // definicje gradientów
    svg.innerHTML =
      '<defs>' +
      '<radialGradient id="dome" cx="42%" cy="34%" r="75%"><stop offset="0%" stop-color="#3a5766"/><stop offset="55%" stop-color="#1a3a49"/><stop offset="100%" stop-color="#0c2029"/></radialGradient>' +
      '<radialGradient id="fld" cx="40%" cy="34%" r="72%"><stop offset="0%" stop-color="#e7b072"/><stop offset="45%" stop-color="#bd7f3f"/><stop offset="100%" stop-color="#7c4e26"/></radialGradient>' +
      '<radialGradient id="fldOn" cx="40%" cy="34%" r="72%"><stop offset="0%" stop-color="#ffd9a0"/><stop offset="45%" stop-color="#f0a24e"/><stop offset="100%" stop-color="#c96a1f"/></radialGradient>' +
      '<radialGradient id="ding" cx="42%" cy="36%" r="72%"><stop offset="0%" stop-color="#ffe3ad"/><stop offset="45%" stop-color="#d6982f"/><stop offset="100%" stop-color="#8a5a1c"/></radialGradient>' +
      '</defs>';

    // kopuła
    var dome = document.createElementNS(svgNS, "circle");
    dome.setAttribute("cx", CX); dome.setAttribute("cy", CY); dome.setAttribute("r", 192);
    dome.setAttribute("fill", "url(#dome)"); dome.setAttribute("stroke", "rgba(255,255,255,.08)"); dome.setAttribute("stroke-width", "2");
    svg.appendChild(dome);
    var rim = document.createElementNS(svgNS, "circle");
    rim.setAttribute("cx", CX); rim.setAttribute("cy", CY); rim.setAttribute("r", 178);
    rim.setAttribute("fill", "none"); rim.setAttribute("stroke", "rgba(0,0,0,.25)"); rim.setAttribute("stroke-width", "1");
    svg.appendChild(rim);

    // pulsujący pierścień-zaproszenie (znika po pierwszym dotknięciu)
    if (!reduce) {
      var hint = document.createElementNS(svgNS, "circle");
      hint.setAttribute("cx", CX); hint.setAttribute("cy", CY); hint.setAttribute("r", 150);
      hint.setAttribute("fill", "none"); hint.setAttribute("stroke", "#f0a24e"); hint.setAttribute("stroke-width", "2");
      hint.setAttribute("class", "hp-hint"); hint.setAttribute("id", "hp-hint"); hint.setAttribute("pointer-events", "none");
      svg.appendChild(hint);
    }

    // grupa warstwy na ripple
    var rippleLayer = document.createElementNS(svgNS, "g");
    rippleLayer.setAttribute("id", "hp-ripples");
    svg.appendChild(rippleLayer);

    // Ding
    fieldEls["_ding"] = makeField(svg, CX, CY, DR, D.ding.nuta, "Ding", "url(#ding)", D.ding, true);
    // pola
    (D.pola || []).forEach(function (p) {
      var xy = polar(p.poz, R);
      fieldEls[p.nazwa] = makeField(svg, xy[0], xy[1], FR, p.nuta, p.stopien, "url(#fld)", p, false);
    });

    stage.appendChild(svg);
    window.__hpSvg = svg;
  }

  function makeField(svg, x, y, r, label, sub, fill, data, isDing) {
    var svgNS = "http://www.w3.org/2000/svg";
    var g = document.createElementNS(svgNS, "g");
    g.setAttribute("class", "hp-field");
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("data-note", data.nazwa || data.nuta);
    g.setAttribute("data-freq", data.freq || "");
    g.setAttribute("aria-label", (data.nazwa || label) + ", stopień " + (data.stopien || sub));
    var c = document.createElementNS(svgNS, "circle");
    c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", r);
    c.setAttribute("fill", fill);
    c.setAttribute("stroke", "rgba(0,0,0,.3)"); c.setAttribute("stroke-width", "2");
    g.appendChild(c);
    // dimple
    var dim = document.createElementNS(svgNS, "ellipse");
    dim.setAttribute("cx", x); dim.setAttribute("cy", y + r * 0.05); dim.setAttribute("rx", r * 0.30); dim.setAttribute("ry", r * 0.22);
    dim.setAttribute("fill", "rgba(0,0,0,.28)");
    g.appendChild(dim);
    // label
    var t = document.createElementNS(svgNS, "text");
    t.setAttribute("x", x); t.setAttribute("y", y - r * 0.22); t.setAttribute("text-anchor", "middle");
    t.setAttribute("fill", "#fff8ec"); t.setAttribute("font-size", isDing ? 26 : 20); t.setAttribute("font-weight", "700");
    t.setAttribute("dominant-baseline", "middle");
    t.textContent = label;
    g.appendChild(t);
    var s = document.createElementNS(svgNS, "text");
    s.setAttribute("x", x); s.setAttribute("y", y + r * 0.5); s.setAttribute("text-anchor", "middle");
    s.setAttribute("fill", "rgba(255,248,236,.7)"); s.setAttribute("font-size", isDing ? 11 : 10); s.setAttribute("font-weight", "600");
    s.textContent = isDing ? "Ding" : sub;
    g.appendChild(s);

    g._circle = c; g._data = data;
    function hit() { strike(data, g); }
    g.addEventListener("click", hit);
    g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(); } });
    svg.appendChild(g);
    return g;
  }

  function flash(g, hold) {
    if (!g) return;
    g._circle.setAttribute("fill", g._data === D.ding ? "url(#ding)" : "url(#fldOn)");
    g._circle.setAttribute("stroke", "#ffd9a0");
    g._circle.setAttribute("stroke-width", "4");
    if (!hold) setTimeout(function () { unflash(g); }, 360);
  }
  function unflash(g) {
    if (!g) return;
    g._circle.setAttribute("fill", g._data === D.ding ? "url(#ding)" : "url(#fld)");
    g._circle.setAttribute("stroke", "rgba(0,0,0,.3)");
    g._circle.setAttribute("stroke-width", "2");
  }

  function rippleAt(g) {
    if (reduce || !g) return;
    var svgNS = "http://www.w3.org/2000/svg";
    var layer = document.getElementById("hp-ripples");
    var c = g._circle;
    var r0 = +c.getAttribute("r");
    var ring = document.createElementNS(svgNS, "circle");
    ring.setAttribute("cx", c.getAttribute("cx")); ring.setAttribute("cy", c.getAttribute("cy"));
    ring.setAttribute("r", r0); ring.setAttribute("fill", "none");
    ring.setAttribute("stroke", "#f0a24e"); ring.setAttribute("stroke-width", "3");
    layer.appendChild(ring);
    var start = null;
    function step(ts) { if (!start) start = ts; var p = (ts - start) / 650; if (p >= 1) { ring.remove(); return; } ring.setAttribute("r", r0 + p * 46); ring.setAttribute("stroke-width", 3 * (1 - p)); ring.setAttribute("opacity", 1 - p); requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }

  function readout(data) {
    var el = document.getElementById("hp-readout");
    if (!el) return;
    var isDing = data === D.ding;
    el.innerHTML = "<b>" + U.esc(data.nazwa) + "</b> · " + (isDing ? "Ding — dom" : "stopień " + U.esc(data.stopien)) + (data.opis ? " · <span style='color:#CDBFA8'>" + U.esc(data.opis) + "</span>" : "");
  }

  function strike(data, g) {
    var hint = document.getElementById("hp-hint"); if (hint) hint.remove();
    Sound.ensure();
    Sound.play(data.freq);
    flash(g); rippleAt(g); readout(data);
  }

  /* ---------- Odtwarzanie akordów / progresji ---------- */
  function fieldsForNote(note) {
    var out = [];
    if (D.ding.nuta === note) out.push({ g: fieldEls["_ding"], freq: D.ding.freq });
    (D.pola || []).forEach(function (p) { if (p.nuta === note) out.push({ g: fieldEls[p.nazwa], freq: p.freq }); });
    return out;
  }
  // wybierz jedną (najniższą) instancję danego dźwięku dla czystego brzmienia
  function voice(note) { var f = fieldsForNote(note); f.sort(function (a, b) { return a.freq - b.freq; }); return f[0]; }

  function playChord(notes, arp) {
    var ctx = Sound.ensure();
    var t0 = ctx ? ctx.currentTime : 0;
    notes.forEach(function (n, i) {
      var v = voice(n); if (!v) return;
      var delay = arp ? i * 0.16 : 0;
      if (Sound.on && ctx) Sound.play(v.freq, t0 + delay, 1.9);
      setTimeout(function () { flash(v.g); rippleAt(v.g); }, (arp ? i * 160 : 0));
    });
  }

  function highlightChordHold(notes) {
    // podświetl wszystkie pola danych dźwięków (na chwilę)
    var gs = [];
    notes.forEach(function (n) { fieldsForNote(n).forEach(function (v) { gs.push(v.g); }); });
    gs.forEach(function (g) { flash(g, true); });
    setTimeout(function () { gs.forEach(unflash); }, 620);
  }

  function playProgression(chords, mapNameToNotes) {
    chords.forEach(function (name, i) {
      setTimeout(function () {
        var notes = mapNameToNotes[name];
        if (!notes) return;
        highlightChordHold(notes);
        var ctx = Sound.ensure();
        if (Sound.on && ctx) notes.forEach(function (n, j) { var v = voice(n); if (v) Sound.play(v.freq, ctx.currentTime + j * 0.02, 1.6); });
      }, i * 780);
    });
  }

  /* ---------- Render sekcji ---------- */
  function renderText() {
    var map = {
      "dk-lead": D.lead, "dk-charakter": D.charakter,
      "dk-stroj": D.strojNazwa, "dk-skala": D.skalaNazwa,
      "dk-dwud-opis": D.dwudzwieki.opis, "dk-akordy-nota": D.akordyNota
    };
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) el.innerHTML = U.todoify(map[id] || ""); });

    // ABC handpana
    var abc = HL.handpanABC;
    if (abc) {
      var lead = document.getElementById("abc-lead"); if (lead) lead.innerHTML = U.esc(abc.lead);
      var pts = document.getElementById("abc-points");
      if (pts) pts.innerHTML = abc.punkty.map(function (p, i) {
        return '<article class="card reveal d' + ((i % 3) + 1) + '"><h3>' + U.esc(p.tytul) + "</h3><p style='color:var(--c-ink-soft);margin-top:.4rem'>" + U.esc(p.opis) + "</p></article>";
      }).join("");
    }

    // dwudźwięki
    var dw = document.getElementById("dk-dwudzwieki");
    if (dw) dw.innerHTML = D.dwudzwieki.przyklady.map(function (x) {
      return '<button class="chord-card" data-notes="' + x.nuty.join(",") + '" data-arp="1"><div class="cc-top"><span class="cc-name" style="font-size:1.4rem">' + U.esc(x.nazwa) + '</span></div><p class="cc-color" style="font-style:normal;margin-top:.3rem">' + U.esc(x.opis) + '</p><span class="cc-play btn btn-ghost btn-sm">' + I.play + " Zagraj</span></button>";
    }).join("");

    // akordy
    var ac = document.getElementById("dk-akordy");
    if (ac) ac.innerHTML = D.akordy.map(function (a) {
      return '<button class="chord-card" data-notes="' + a.nuty.join(",") + '" data-arp="1" aria-label="Akord ' + U.esc(a.pelna) + '">' +
        '<div class="cc-top"><span class="cc-name">' + U.esc(a.nazwa) + '</span><span class="cc-deg">' + U.esc(a.stopien) + '</span></div>' +
        '<div class="cc-notes">' + a.nuty.map(function (n) { return "<span>" + U.esc(n) + "</span>"; }).join("") + "</div>" +
        '<p class="cc-color">' + U.esc(a.kolor) + "</p>" +
        '<span class="cc-play btn btn-ghost btn-sm mt-2">' + I.play + " Zagraj</span></button>";
    }).join("");

    // progresje
    var mapNameToNotes = {};
    D.akordy.forEach(function (a) { mapNameToNotes[a.nazwa] = a.nuty; });
    var pr = document.getElementById("dk-progresje");
    if (pr) pr.innerHTML = D.progresje.map(function (p) {
      return '<div class="prog reveal"><button class="btn btn-primary btn-sm prog-play" data-chords="' + p.akordy.join(",") + '" aria-label="Zagraj progresję ' + U.esc(p.nazwa) + '">' + I.play + "</button>" +
        '<div class="chords">' + p.akordy.map(function (c) { return "<b>" + U.esc(c) + "</b>"; }).join("") + "</div>" +
        '<div class="meta"><strong>' + U.esc(p.nazwa) + "</strong><span>" + U.esc(p.opis) + "</span></div></div>";
    }).join("");

    // ćwiczenia
    var ex = document.getElementById("dk-cwiczenia");
    var lvlClass = { start: "start", "średni": "mid", razem: "together" };
    var lvlLabel = { start: "Na start", "średni": "Średni", razem: "Razem" };
    if (ex) ex.innerHTML = D.cwiczenia.map(function (c) {
      var lc = lvlClass[c.poziom] || "start";
      return '<article class="ex reveal"><span class="lvl ' + lc + '">' + (lvlLabel[c.poziom] || c.poziom) + "</span><h4>" + U.esc(c.tytul) + "</h4><p>" + U.esc(c.opis) + "</p></article>";
    }).join("");

    // podłącz akcje
    document.querySelectorAll(".chord-card[data-notes]").forEach(function (btn) {
      btn.addEventListener("click", function () { playChord(btn.getAttribute("data-notes").split(","), btn.getAttribute("data-arp") === "1"); });
    });
    document.querySelectorAll(".prog-play[data-chords]").forEach(function (btn) {
      btn.addEventListener("click", function () { playProgression(btn.getAttribute("data-chords").split(","), mapNameToNotes); });
    });
  }

  function initSoundToggle() {
    var btn = document.getElementById("sound-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      Sound.on = !Sound.on;
      btn.setAttribute("aria-pressed", Sound.on ? "true" : "false");
      btn.classList.toggle("active", Sound.on);
      btn.querySelector(".lbl").textContent = Sound.on ? "Dźwięk: włączony" : "Dźwięk poglądowy: wyłączony";
      if (Sound.on) { Sound.ensure(); Sound.play(D.ding.freq, 0, 1.4); }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildSVG();
    renderText();
    initSoundToggle();
    if (window.HL_reveal) window.HL_reveal();
  });
})();
