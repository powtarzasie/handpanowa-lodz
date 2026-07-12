# Lista rzeczy do uzupełnienia ✎

Poniżej wszystkie miejsca, w których na stronie brakuje **prawdziwych danych**.
Do czasu uzupełnienia widać je na stronie jako pomarańczowy znacznik **✎**.

Wszystkie znajdują się w pliku **`tresc/dane.js`**. Po wpisaniu prawdziwej
wartości (w miejsce tekstu `{{DO_UZUPEŁNIENIA: ...}}`) znacznik zniknie sam.

| # | Co uzupełnić | Gdzie w pliku (`grupa:` / `spotkania:`) |
|---|--------------|------------------------------------------|
| 1 | **Link do grupy na Facebooku** | `grupa.facebook` |
| 2 | **Adres e-mail kontaktowy** grupy | `grupa.email` |
| 3 | **Miejsce spotkania 8** (nazwa) — niedziela 26.07 | spotkanie `id: 8` → `miejsce.nazwa` |
| 4 | **Adres spotkania 8** — do mapy | spotkanie `id: 8` → `miejsce.adres` |
| 5 | **Miejsce spotkania 9** (nazwa) — niedziela 09.08 | spotkanie `id: 9` → `miejsce.nazwa` |
| 6 | **Adres spotkania 9** — do mapy | spotkanie `id: 9` → `miejsce.adres` |
| 7 | **Potwierdzić miejsce spotkania 7** (05.07) — która z 6 miejscówek? | spotkanie `id: 7` → `miejsce.nazwa` |
| 8 | **Daty i krótkie opisy spotkań 1–6** (jeśli chcecie je pokazać w archiwum) | `archiwumNota` |

## Rzeczy „miło mieć" (nie blokują strony)

- **Zdjęcia ze spotkań 1–6** — jeśli istnieją, można je dodać do archiwum (patrz `JAK-EDYTOWAC.md`, sekcja 2).
- **Więcej filmów z YouTube** — w miarę jak kanał `@handpanŁódź` będzie się zapełniał, dopisujcie identyfikatory w sekcji `filmy:`.
- **Prawdziwe nagrania dźwięków handpana** (opcjonalnie) — obecnie mapa D Kurd używa
  dźwięku *syntetycznego (poglądowego)*, wyraźnie tak opisanego. Jeśli kiedyś nagracie
  poszczególne pola instrumentu, można podmienić dźwięk na prawdziwy.

---

**Jak sprawdzić, czy coś zostało?** Otwórz stronę i poszukaj pomarańczowych znaczników **✎**,
albo w pliku `dane.js` użyj funkcji „Znajdź” (Ctrl+F) i wpisz: `DO_UZUPEŁNIENIA`.
