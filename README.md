# Handpanowa Łódź — strona społeczności

Strona internetowa oddolnej społeczności handpanowej **Handpanowa Łódź**.
Statyczna (HTML/CSS/JS, bez budowania), mobile-first, po polsku.

🌐 **Na żywo:** https://powtarzasie.github.io/handpanowa-lodz/

## Jak to działa

To zwykła strona statyczna — nic nie trzeba instalować ani „budować".
Cała treść (spotkania, filmy, lekcje, zasady) siedzi w **jednym pliku**:

```
tresc/dane.js
```

Instrukcja krok-po-kroku dla osób nietechnicznych: [`tresc/JAK-EDYTOWAC.md`](tresc/JAK-EDYTOWAC.md)
Lista rzeczy do uzupełnienia prawdziwymi danymi: [`tresc/DO-UZUPELNIENIA.md`](tresc/DO-UZUPELNIENIA.md)

## Podgląd lokalnie

W folderze projektu:

```bash
python -m http.server 8123
```

i otwórz http://localhost:8123

## Publikacja

Strona jest hostowana na **GitHub Pages** z gałęzi `main` (katalog główny).
Po zapisaniu zmian (commit + push do `main`) strona aktualizuje się sama w ciągu minuty.

## Struktura

```
index.html, spotkania.html, spotkanie.html, nauka.html,
galeria.html, o-nas.html, dolacz.html   ← strony
css/styl.css                            ← wygląd
js/                                     ← logika (nawigacja, handpan D Kurd, galeria)
tresc/dane.js                           ← ★ CAŁA TREŚĆ DO EDYCJI
media/                                  ← logo, zdjęcia, plakaty, grafiki
```

---
Zrobione z 💛 dla kręgu grających w Łodzi.
