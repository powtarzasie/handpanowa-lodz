/* =====================================================================
   HANDPANOWA ŁÓDŹ — spotkania (lista + pojedyncze spotkanie)
   ===================================================================== */
(function () {
  "use strict";
  var HL = window.HL || {};
  var U = window.HLu, I = window.HL_ICONS;

  function yearOf(iso) { return (iso || "").slice(0, 4); }
  function dateLine(m) {
    var y = yearOf(m.data);
    var base = m.dataOpis || m.data;
    return U.todoify(base) + (y && !U.hasTodo(base) ? " " + y : "") + " · " + U.esc(m.godzina || (HL.grupa && HL.grupa.godziny) || "");
  }
  function mapsUrl(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }

  function eventCard(m) {
    var isNext = m.status === "nadchodzace";
    var img = m.plakatSm || m.plakat || (m.zdjecia && m.zdjecia[0] && m.zdjecia[0].src);
    return '<article class="card event-card reveal">' +
      (img ? '<a class="thumb" href="spotkanie.html?id=' + m.id + '" aria-label="' + U.esc(m.tytul) + '"><img src="' + img + '" loading="lazy" alt="' + U.esc(m.plakatAlt || m.tytul) + '"></a>' : "") +
      '<span class="tag ' + (isNext ? "" : "past") + '">' + (isNext ? "Nadchodzące · nr " + m.numer : "Archiwum · nr " + m.numer) + "</span>" +
      '<h3><a href="spotkanie.html?id=' + m.id + '">' + U.esc(m.tytul) + "</a></h3>" +
      '<div class="when">' + I.cal + "<span>" + dateLine(m) + "</span></div>" +
      "<p>" + U.esc((m.opis || "").slice(0, 130)) + ((m.opis || "").length > 130 ? "…" : "") + "</p>" +
      '<a class="more" href="spotkanie.html?id=' + m.id + '">Zobacz szczegóły ' + I.arrow + "</a>" +
      "</article>";
  }

  /* ---------- LISTA SPOTKAŃ ---------- */
  function renderList() {
    var up = document.getElementById("meetings-upcoming");
    var ar = document.getElementById("meetings-archive");
    if (!up && !ar) return;
    var all = HL.spotkania || [];
    var upcoming = all.filter(function (m) { return m.status === "nadchodzace"; }).sort(function (a, b) { return a.data < b.data ? -1 : 1; });
    var archive = all.filter(function (m) { return m.status === "archiwum"; }).sort(function (a, b) { return a.data < b.data ? 1 : -1; });

    if (up) up.innerHTML = upcoming.length ? upcoming.map(eventCard).join("") :
      '<p class="lead">Wkrótce ogłosimy kolejny termin. Zajrzyj na <a href="' + U.safeLink(HL.grupa.facebook) + '">Facebooka</a>.</p>';
    if (ar) {
      ar.innerHTML = archive.map(eventCard).join("") +
        (HL.archiwumNota ? '<article class="card event-card reveal" style="justify-content:center;text-align:center;align-items:center"><div class="pillar"><div class="ico" style="margin:0 auto 1rem">' + I.enso + "</div></div><h3>Wcześniejsze spotkania</h3><p>" + U.todoify(HL.archiwumNota) + "</p></article>" : "");
    }

    var places = document.getElementById("places-list");
    if (places && HL.miejscowki) {
      places.innerHTML = HL.miejscowki.map(function (p) {
        return '<a class="place reveal" href="' + mapsUrl(p.adres) + '" target="_blank" rel="noopener">' +
          '<span class="n">' + p.nr + "</span><span><b>" + U.esc(p.nazwa) + "</b><span>" + U.esc(p.adres) + "</span></span>" +
          '<span class="go">' + I.arrow + "</span></a>";
      }).join("");
    }
    if (window.HL_reveal) window.HL_reveal();
  }

  /* ---------- POJEDYNCZE SPOTKANIE ---------- */
  function getId() {
    var m = location.search.match(/[?&]id=(\d+)/);
    return m ? parseInt(m[1], 10) : null;
  }
  function renderDetail() {
    var host = document.getElementById("meeting-detail");
    if (!host) return;
    var id = getId();
    var m = (HL.spotkania || []).filter(function (x) { return x.id === id; })[0];
    if (!m) {
      host.innerHTML = '<div class="wrap section center"><h1>Nie znaleziono spotkania</h1><p class="lead">Być może zostało już zarchiwizowane.</p><p class="mt-3"><a class="btn btn-primary" href="spotkania.html">Wszystkie spotkania</a></p></div>';
      document.title = "Spotkanie — Handpanowa Łódź";
      return;
    }
    document.title = m.tytul + " — Handpanowa Łódź";
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", (m.opis || "").slice(0, 155));

    var isNext = m.status === "nadchodzace";
    var miejsceNazwa = (m.miejsce && m.miejsce.nazwa) || "";
    var miejsceAdres = (m.miejsce && m.miejsce.adres) || "";
    var mapQ = (!U.hasTodo(miejsceAdres) && miejsceAdres) ? miejsceAdres : ((!U.hasTodo(miejsceNazwa) && miejsceNazwa) ? miejsceNazwa + ", Łódź" : "");

    var html = "";
    // NAGŁÓWEK
    html += '<section class="page-hero"><div class="wrap wrap-narrow">' +
      '<p class="breadcrumb"><a href="index.html">Start</a> › <a href="spotkania.html">Spotkania</a> › ' + U.esc(m.tytul) + "</p>" +
      '<span class="eyebrow">' + (isNext ? "Nadchodzące spotkanie" : "Z naszego archiwum") + " · nr " + m.numer + "</span>" +
      '<h1 class="mt-2">' + U.esc(m.tytul) + "</h1>" +
      '<div class="next-meta" style="margin-top:1.2rem">' +
        "<div>" + I.cal + "<span>" + dateLine(m) + "</span></div>" +
        (miejsceNazwa || miejsceAdres ? "<div>" + I.pin + "<span>" + U.todoify(miejsceNazwa || miejsceAdres) + "</span></div>" : "") +
      "</div>" +
      "<p class='lead mt-3'>" + U.esc(m.opis) + "</p>" +
      (isNext ? '<div class="hero-cta mt-3"><a class="btn btn-primary" href="dolacz.html">Chcę dołączyć</a>' + (mapQ ? '<a class="btn btn-ghost" href="' + mapsUrl(mapQ) + '" target="_blank" rel="noopener">Zobacz na mapie</a>' : "") + "</div>" : "") +
      "</div></section>";

    // PLAN + PLAKAT
    html += '<section class="section"><div class="wrap split">';
    html += '<div class="reveal">';
    if (m.plan && m.plan.length) {
      html += '<h2>Plan spotkania</h2><ul class="rules mt-3">' + m.plan.map(function (p) { return "<li>" + I.check + "<span>" + U.esc(p) + "</span></li>"; }).join("") + "</ul>";
    }
    if (miejsceNazwa || miejsceAdres) {
      html += '<h3 class="mt-4">Miejsce</h3><p class="mt-2"><strong>' + U.todoify(miejsceNazwa) + "</strong>" + (miejsceAdres ? "<br>" + U.todoify(miejsceAdres) : "") + "</p>";
      if (mapQ) {
        html += '<div class="map-embed mt-2" data-map="' + U.esc(mapQ) + '"><div class="map-facade" role="button" tabindex="0" aria-label="Pokaż mapę"><div><div class="pin">' + I.pin + '</div><b>Pokaż mapę</b></div></div></div>';
      }
    }
    html += "</div>";
    if (m.plakat) {
      html += '<div class="reveal d2"><img src="' + m.plakat + '" alt="' + U.esc(m.plakatAlt || m.tytul) + '" loading="lazy" style="border-radius:var(--r-lg);box-shadow:var(--sh-md);width:100%"></div>';
    }
    html += "</div></section>";

    // PODSUMOWANIE + ZDJĘCIA
    if (m.podsumowanie || (m.zdjecia && m.zdjecia.length)) {
      html += '<section class="section section-deep"><div class="wrap">';
      if (m.podsumowanie) html += '<div class="sec-head reveal"><span class="eyebrow">Jak było</span><h2>Wspomnienie ze spotkania</h2><p class="lead">' + U.esc(m.podsumowanie) + "</p></div>";
      if (m.zdjecia && m.zdjecia.length) {
        html += '<div class="gallery">' + m.zdjecia.map(function (z) {
          return '<figure data-lightbox data-full="' + z.src + '" data-cap="' + U.esc(z.alt || "") + '"><img src="' + (z.sm || z.src) + '" loading="lazy" alt="' + U.esc(z.alt || "") + '"></figure>';
        }).join("") + "</div>";
      }
      html += "</div></section>";
    }

    // FILMY
    if (m.filmy && m.filmy.length) {
      html += '<section class="section"><div class="wrap"><div class="sec-head reveal"><span class="eyebrow">Nagrania</span><h2>Zobacz z tego spotkania</h2></div><div class="grid videos" id="meeting-videos"></div></div></section>';
    }

    // NAWIGACJA
    html += '<section class="section"><div class="wrap center"><a class="btn btn-ghost" href="spotkania.html">← Wszystkie spotkania</a></div></section>';

    host.innerHTML = html;

    // filmy render
    if (m.filmy && m.filmy.length) {
      var vhost = document.getElementById("meeting-videos");
      vhost.innerHTML = m.filmy.map(function (id) {
        var f = (HL.filmy || []).filter(function (x) { return x.id === id; })[0] || { id: id, tytul: "Film ze spotkania" };
        return '<div><div class="yt" data-yt="' + U.esc(id) + '" data-title="' + U.esc(f.tytul) + '" aria-label="Odtwórz: ' + U.esc(f.tytul) + '"><img src="https://i.ytimg.com/vi/' + U.esc(id) + '/hqdefault.jpg" loading="lazy" alt="" onerror="this.style.opacity=0"><span class="play"><span>' + I.play + '</span></span></div><p class="yt-title">' + U.esc(f.tytul) + "</p></div>";
      }).join("");
      if (window.HL_ytFacade) window.HL_ytFacade(vhost);
    }

    // mapa facade
    host.querySelectorAll("[data-map] .map-facade").forEach(function (fac) {
      var wrap = fac.closest("[data-map]");
      function load() {
        var q = wrap.getAttribute("data-map");
        var ifr = document.createElement("iframe");
        ifr.src = "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&z=14&output=embed";
        ifr.title = "Mapa: " + q; ifr.loading = "lazy";
        wrap.innerHTML = ""; wrap.appendChild(ifr);
      }
      fac.addEventListener("click", load);
      fac.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); load(); } });
    });

    if (window.HL_initLightbox) window.HL_initLightbox();
    if (window.HL_reveal) window.HL_reveal();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderList();
    renderDetail();
  });
})();
