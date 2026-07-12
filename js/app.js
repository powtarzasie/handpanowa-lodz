/* =====================================================================
   HANDPANOWA ŁÓDŹ — wspólny JavaScript
   Nagłówek, menu, stopka, animacje, kanwa rezonansu, filmy, lightbox.
   Treść pochodzi z pliku tresc/dane.js (obiekt window.HL).
   ===================================================================== */
(function () {
  "use strict";
  var HL = window.HL || {};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Ikony (inline SVG) ---------- */
  var I = {
    menu: '<span class="bars"><i></i><i></i><i></i></span>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M3 9h18M8 2.5v4M16 2.5v4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c5-4.6 7.5-8 7.5-11.2A7.5 7.5 0 0 0 4.5 9.8C4.5 13 7 16.4 12 21Z"/><circle cx="12" cy="9.7" r="2.6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5 11-12"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V5.5h-3c-2.2 0-4 1.8-4 4V12H7.5v3.5H10V22h3.5v-6.5H16l.6-3.5H13.5V9.6c0-.4.2-.6.5-.6z"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a2.8 2.8 0 0 0-2-2C18.2 5.7 12 5.7 12 5.7s-6.2 0-8 .5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1.7 12 29 29 0 0 0 2 15.8a2.8 2.8 0 0 0 2 2c1.8.5 8 .5 8 .5s6.2 0 8-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22.3 12 29 29 0 0 0 22 8.2zM10 15V9l5.2 3z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2A3 3 0 0 1 16 11M21 20c0-2.6-1.4-4.4-3.5-5.1"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
    relax: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c1.5 3 1.5 5 0 7.5C10.5 8 10.5 6 12 3Z"/><path d="M3 13c3 0 5 .8 7 3-3 .6-5 0-7-3Z"/><path d="M21 13c-3 0-5 .8-7 3 3 .6 5 0 7-3Z"/><path d="M4 21h16"/></svg>',
    enso: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M28 8.5A15 15 0 1 0 33 22"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg>'
  };
  // ikony są dekoracyjne — ukryj je przed czytnikami ekranu (obok jest tekst)
  Object.keys(I).forEach(function (k) { if (I[k].indexOf("<svg ") === 0) I[k] = I[k].replace("<svg ", '<svg aria-hidden="true" focusable="false" '); });
  window.HL_ICONS = I;

  /* ---------- Nawigacja ---------- */
  var NAV = [
    { href: "index.html",     label: "Start" },
    { href: "spotkania.html", label: "Spotkania" },
    { href: "nauka.html",     label: "Nauka" },
    { href: "galeria.html",   label: "Galeria" },
    { href: "o-nas.html",     label: "O nas" }
  ];
  function currentFile() {
    var p = location.pathname.split("/").pop();
    return (!p || p === "") ? "index.html" : p;
  }

  function buildHeader() {
    var cur = currentFile();
    var links = NAV.map(function (n) {
      var active = n.href === cur ? ' aria-current="page"' : "";
      return '<a href="' + n.href + '"' + active + '>' + n.label + "</a>";
    }).join("");
    var ov = NAV.concat([{ href: "dolacz.html", label: "Dołącz" }]).map(function (n, i) {
      var active = n.href === cur ? ' aria-current="page"' : "";
      return '<a href="' + n.href + '"' + active + '><span class="idx">0' + (i + 1) + '</span>' + n.label + "</a>";
    }).join("");

    var header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<div class="wrap nav-inner">' +
        '<a class="brand" href="index.html" aria-label="Handpanowa Łódź — strona główna">' +
          '<img src="media/logo/logomark-sm.webp" width="42" height="42" alt="" fetchpriority="high">' +
          '<span class="brand-text"><b>Handpanowa Łódź</b><span>Gramy razem</span></span>' +
        "</a>" +
        '<nav class="nav-links" aria-label="Menu główne">' + links + "</nav>" +
        '<a class="btn btn-primary btn-sm nav-cta" href="dolacz.html">Dołącz do nas</a>' +
        '<button class="nav-toggle" aria-expanded="false" aria-controls="nav-overlay">' + I.menu + "Menu</button>" +
      "</div>";

    var overlay = document.createElement("div");
    overlay.className = "nav-overlay";
    overlay.id = "nav-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Menu");
    overlay.innerHTML =
      '<div class="nav-ov-top">' +
        '<a class="brand" href="index.html"><span class="brand-text"><b>Handpanowa Łódź</b><span>Oddolna społeczność</span></span></a>' +
        '<button class="nav-close" aria-label="Zamknij menu">Zamknij ' + I.close + "</button>" +
      "</div>" +
      '<nav class="nav-menu" aria-label="Menu">' + ov + "</nav>" +
      '<div class="nav-ov-foot">' +
        '<a class="btn btn-primary" href="dolacz.html">Dołącz do kręgu</a>' +
        '<div class="socials">' +
          '<a href="' + (HL.grupa && HL.grupa.youtube) + '" target="_blank" rel="noopener" aria-label="YouTube">' + I.yt + "</a>" +
          '<a href="' + safeLink(HL.grupa && HL.grupa.facebook) + '" target="_blank" rel="noopener" aria-label="Facebook">' + I.fb + "</a>" +
        "</div>" +
      "</div>";

    document.body.prepend(overlay);
    document.body.prepend(header);

    // interakcje
    var toggle = header.querySelector(".nav-toggle");
    var close = overlay.querySelector(".nav-close");
    function open() { overlay.classList.add("open"); document.body.classList.add("nav-open"); toggle.setAttribute("aria-expanded", "true"); close.focus(); }
    function shut() { overlay.classList.remove("open"); document.body.classList.remove("nav-open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
    toggle.addEventListener("click", open);
    close.addEventListener("click", shut);
    overlay.querySelectorAll(".nav-menu a").forEach(function (a) { a.addEventListener("click", shut); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && overlay.classList.contains("open")) shut(); });

    // efekt scroll
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 12); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function safeLink(v) {
    if (!v || String(v).indexOf("{{") === 0) return "#";
    return v;
  }

  function buildFooter() {
    var g = HL.grupa || {};
    var f = document.createElement("footer");
    f.className = "site-footer";
    f.innerHTML =
      '<div class="wrap">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<img src="media/logo/logomark.webp" width="120" alt="Handpanowa Łódź">' +
            '<p style="max-width:34ch;color:#C7BBA6">' + esc(g.haslo || "") + "</p>" +
          "</div>" +
          '<div class="footer-links"><h4>Strona</h4>' +
            NAV.concat([{ href: "dolacz.html", label: "Dołącz" }]).map(function (n) { return '<a href="' + n.href + '">' + n.label + "</a>"; }).join("<br>") +
          "</div>" +
          '<div class="footer-contact"><h4>Bądźmy w kontakcie</h4>' +
            '<a href="' + safeLink(g.youtube) + '" target="_blank" rel="noopener">YouTube ' + (g.youtubeHandle || "") + "</a><br>" +
            '<a href="' + safeLink(g.facebook) + '" target="_blank" rel="noopener">Grupa na Facebooku</a><br>' +
            '<span style="color:#A9B7BC">Łódź i okolice</span>' +
          "</div>" +
        "</div>" +
        '<div class="footer-bottom">' +
          "<span>© " + new Date().getFullYear() + " Handpanowa Łódź · Oddolna społeczność handpanowa</span>" +
          '<span>Zrobione z 💛 dla kręgu grających w Łodzi</span>' +
        "</div>" +
      "</div>";
    document.body.appendChild(f);
  }

  /* ---------- Pomocnicze ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  // Zamienia {{DO_UZUPEŁNIENIA: ...}} na widoczny, oznaczony placeholder
  function todoify(s) {
    return esc(s).replace(/\{\{DO_UZUPE.NIENIA:\s*([^}]+)\}\}/g, function (_, m) {
      return '<span class="todo" title="Do uzupełnienia">✎ ' + m.trim() + "</span>";
    });
  }
  function hasTodo(s) { return typeof s === "string" && /\{\{DO_UZUPE.NIENIA/.test(s); }
  window.HLu = { esc: esc, todoify: todoify, hasTodo: hasTodo, safeLink: safeLink, icons: I };

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }
  window.HL_reveal = initReveal;

  /* ---------- Kanwa rezonansu (hero) ---------- */
  function initRipples() {
    var canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var ripples = [];
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var running = true;

    function resize() {
      var r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    var cx = function () { return w * 0.5; };
    var cy = function () { return h * 0.52; };

    function spawn(x, y, strong) {
      if (ripples.length > 24) return;
      ripples.push({ x: x, y: y, r: 6, max: strong ? Math.max(w, h) * 0.9 : Math.max(w, h) * 0.55, a: strong ? 0.5 : 0.30, hue: Math.random() < 0.5 ? "224,122,46" : "44,96,114" });
    }

    /* Pętla animacji uruchamia się na krótko po wejściu i „uspokaja”,
       gdy nic się nie dzieje (oszczędza baterię i nie miga). Dotyk ją budzi. */
    var activeUntil = 0, lastSpawn = 0;
    function drawStatic() {
      ctx.clearRect(0, 0, w, h);
      for (var k = 1; k <= 6; k++) {
        ctx.beginPath(); ctx.arc(cx(), cy(), k * Math.max(w, h) * 0.075, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(" + (k % 2 ? "224,122,46" : "44,96,114") + ",0.10)";
        ctx.lineWidth = 1.2; ctx.stroke();
      }
    }
    function loop(now) {
      ctx.clearRect(0, 0, w, h);
      if (now < activeUntil && now - lastSpawn > 1300) { lastSpawn = now; spawn(cx() + (Math.random() - .5) * 44, cy() + (Math.random() - .5) * 30, false); }
      for (var i = ripples.length - 1; i >= 0; i--) {
        var p = ripples[i];
        p.r += 1.1;
        var alpha = p.a * (1 - p.r / p.max);
        if (alpha <= 0.005 || p.r >= p.max) { ripples.splice(i, 1); continue; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(" + p.hue + "," + alpha.toFixed(3) + ")";
        ctx.lineWidth = 1.4; ctx.stroke();
      }
      if (ripples.length === 0 && now >= activeUntil) { running = false; drawStatic(); return; }
      requestAnimationFrame(loop);
    }
    function wake(ms) {
      activeUntil = Math.max(activeUntil, performance.now() + (ms || 0));
      if (!running) { running = true; requestAnimationFrame(loop); }
    }

    if (reduce) { drawStatic(); return; }

    var last = 0;
    canvas.parentElement.addEventListener("pointermove", function (e) {
      var now = Date.now(); if (now - last < 100) return; last = now;
      var r = canvas.getBoundingClientRect();
      spawn(e.clientX - r.left, e.clientY - r.top, false); wake(1800);
    });
    canvas.parentElement.addEventListener("pointerdown", function (e) {
      var r = canvas.getBoundingClientRect();
      spawn(e.clientX - r.left, e.clientY - r.top, true); wake(2600);
    });
    document.addEventListener("visibilitychange", function () { if (!document.hidden && performance.now() < activeUntil) wake(0); });
    // wejście: kilka kręgów + ~6,5 s ambientu, potem wyciszenie
    for (var s = 0; s < 4; s++) ripples.push({ x: cx(), y: cy(), r: 40 + s * 60, max: Math.max(w, h) * 0.7, a: 0.20, hue: s % 2 ? "224,122,46" : "44,96,114" });
    wake(6500);
  }

  /* ---------- Filmy YouTube (facade) ---------- */
  function ytFacade(container) {
    container.querySelectorAll(".yt[data-yt]").forEach(function (box) {
      box.setAttribute("role", "button");
      box.setAttribute("tabindex", "0");
      var id = box.getAttribute("data-yt");
      function load() {
        var ifr = document.createElement("iframe");
        ifr.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
        ifr.title = box.getAttribute("data-title") || "Film YouTube";
        ifr.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        ifr.setAttribute("allowfullscreen", "");
        box.innerHTML = ""; box.appendChild(ifr);
      }
      box.addEventListener("click", load);
      box.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); load(); } });
    });
  }
  window.HL_ytFacade = ytFacade;

  /* ---------- Lightbox galerii ---------- */
  function initLightbox() {
    var figs = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
    if (!figs.length) return;
    var box = document.createElement("div");
    box.className = "lightbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Podgląd zdjęcia");
    box.innerHTML =
      '<button class="lb-close" aria-label="Zamknij">' + I.close + "</button>" +
      '<button class="lb-nav prev" aria-label="Poprzednie">‹</button>' +
      '<img alt="">' +
      '<button class="lb-nav next" aria-label="Następne">›</button>' +
      '<div class="lb-cap"></div>';
    document.body.appendChild(box);
    var img = box.querySelector("img"), cap = box.querySelector(".lb-cap");
    var idx = 0;
    function show(i) {
      idx = (i + figs.length) % figs.length;
      var f = figs[idx];
      img.src = f.getAttribute("data-full") || f.querySelector("img").src;
      img.alt = f.querySelector("img") ? f.querySelector("img").alt : "";
      cap.textContent = f.getAttribute("data-cap") || "";
    }
    function openAt(i) { show(i); box.classList.add("open"); }
    function shut() { box.classList.remove("open"); img.src = ""; }
    figs.forEach(function (f, i) { f.addEventListener("click", function () { openAt(i); }); });
    box.querySelector(".lb-close").addEventListener("click", shut);
    box.querySelector(".prev").addEventListener("click", function (e) { e.stopPropagation(); show(idx - 1); });
    box.querySelector(".next").addEventListener("click", function (e) { e.stopPropagation(); show(idx + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) shut(); });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("open")) return;
      if (e.key === "Escape") shut();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }
  window.HL_initLightbox = initLightbox;

  /* ---------- Data helpers ---------- */
  function sortedMeetings() {
    return (HL.spotkania || []).slice().sort(function (a, b) { return a.data < b.data ? 1 : -1; });
  }
  function nextMeeting() {
    var up = (HL.spotkania || []).filter(function (m) { return m.status === "nadchodzace"; })
      .sort(function (a, b) { return a.data < b.data ? -1 : 1; });
    return up[0] || null;
  }
  window.HL_meetings = { sorted: sortedMeetings, next: nextMeeting };

  /* ---------- Render karty następnego spotkania ---------- */
  function renderNext() {
    var host = document.getElementById("next-meeting");
    if (!host) return;
    var m = nextMeeting();
    if (!m) { host.innerHTML = '<div class="card center"><p>Wkrótce ogłosimy termin kolejnego spotkania. Zajrzyj na naszego <a href="' + safeLink(HL.grupa.facebook) + '">Facebooka</a>.</p></div>'; return; }
    var miejsce = (m.miejsce && (m.miejsce.nazwa || m.miejsce.adres)) ? todoify(m.miejsce.nazwa || m.miejsce.adres) : "Miejsce wkrótce";
    host.innerHTML =
      '<article class="next-card reveal">' +
        '<div class="body">' +
          '<span class="badge">' + I.spark + " Najbliższe spotkanie · nr " + m.numer + "</span>" +
          "<h3>" + esc(m.tytul) + "</h3>" +
          '<div class="next-meta">' +
            "<div>" + I.cal + "<span>" + todoify(m.dataOpis || m.data) + "</span></div>" +
            "<div>" + I.clock + "<span>" + esc(m.godzina || HL.grupa.godziny) + "</span></div>" +
            "<div>" + I.pin + "<span>" + miejsce + "</span></div>" +
          "</div>" +
          "<p style='color:#E4D9C6'>" + esc(m.opis) + "</p>" +
          '<div class="btn-row">' +
            '<a class="btn btn-primary" href="spotkanie.html?id=' + m.id + '">Szczegóły spotkania ' + I.arrow + "</a>" +
            '<a class="btn btn-outline-light" href="dolacz.html">Chcę dołączyć</a>' +
          "</div>" +
        "</div>" +
        '<div class="media">' + (m.plakat ? '<img src="' + (m.plakatSm || m.plakat) + '"' + (m.plakatSm ? ' srcset="' + m.plakatSm + ' 800w, ' + m.plakat + ' 1600w" sizes="(min-width:900px) 45vw, 100vw"' : "") + ' alt="' + esc(m.plakatAlt || "") + '" loading="lazy">' : "") + "</div>" +
      "</article>";
    initReveal();
  }
  window.HL_renderNext = renderNext;

  /* ---------- Render filmów z gracefully pustym stanem ---------- */
  function renderVideos(host, opts) {
    if (typeof host === "string") host = document.getElementById(host);
    if (!host) return;
    opts = opts || {};
    var films = (HL.filmy || []).filter(function (f) { return f && f.id; });
    var limit = opts.limit || films.length;
    var g = HL.grupa || {};
    var subLink = safeLink(g.youtube);
    var subCard =
      '<div class="yt-empty">' +
        '<div class="ico">' + I.yt + "</div>" +
        "<h3>" + (films.length ? "To dopiero początek" : "Wkrótce więcej nagrań") + "</h3>" +
        "<p class='lead' style='margin:.6rem auto 1.2rem;max-width:44ch'>Nasz kanał na YouTube (" + esc(g.youtubeHandle || "") +
        ") dopiero się rozkręca. Zasubskrybuj, żeby nie przegapić nagrań ze wspólnego grania.</p>" +
        '<a class="btn btn-primary" href="' + subLink + '" target="_blank" rel="noopener">' + I.yt + " Subskrybuj kanał</a>" +
      "</div>";

    if (!films.length) { host.innerHTML = subCard; host.classList.remove("videos"); return; }

    var cards = films.slice(0, limit).map(function (f) {
      return '<div><div class="yt" data-yt="' + esc(f.id) + '" data-title="' + esc(f.tytul) + '" aria-label="Odtwórz: ' + esc(f.tytul) + '">' +
        '<img src="https://i.ytimg.com/vi/' + esc(f.id) + '/hqdefault.jpg" loading="lazy" alt="Miniatura filmu: ' + esc(f.tytul) + '" onerror="this.style.opacity=0">' +
        '<span class="play">' + '<span>' + I.play + "</span></span></div>" +
        '<p class="yt-title">' + esc(f.tytul) + "</p>" +
        (f.opis ? '<p class="yt-desc">' + esc(f.opis) + "</p>" : "") + "</div>";
    }).join("");

    // dołóż kartę subskrypcji jako ostatni „kafelek”, gdy nagrań jest mało
    var extra = (films.length <= 2 && opts.subCard !== false) ? '<div>' + subCard + "</div>" : "";
    host.innerHTML = cards + extra;
    host.classList.add("videos");
    ytFacade(host);
  }
  window.HL_renderVideos = renderVideos;

  /* ---------- Start ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    buildHeader();
    renderNext();
    buildFooter();
    initReveal();
    initRipples();
    initLightbox();
    var vids = document.getElementById("video-list"); if (vids && vids.hasAttribute("data-render")) renderVideos(vids, { limit: parseInt(vids.getAttribute("data-render"), 10) || 0 });
    else if (vids) ytFacade(vids);
  });
})();
