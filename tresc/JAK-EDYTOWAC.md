# Jak aktualizować stronę Handpanowej Łodzi 🪘

Ten poradnik jest dla osoby, która **nie zna się na programowaniu**. Spokojnie —
wszystko, co widać na stronie, bierze się z **jednego pliku z tekstem**:

```
tresc/dane.js
```

Otwierasz go w zwykłym edytorze tekstu (np. **Notatnik**, jeszcze lepiej
darmowy **Notepad++** albo **VS Code**), zmieniasz to, co trzeba, zapisujesz —
i gotowe.

---

## 🧭 Złote zasady (przeczytaj raz, zapamiętaj na zawsze)

1. **Zmieniaj tylko tekst w cudzysłowach.** Przykład:
   ```
   tytul: "Gramy wakacyjnie — spotkanie 8",
             ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^  ← to wolno zmieniać
   ```
2. **Nie kasuj** nawiasów `{ }`, `[ ]`, cudzysłowów `"` ani przecinków `,`.
3. Każda linia zwykle **kończy się przecinkiem** — zostaw go tam, gdzie był.
4. **Polskie znaki** (ą, ć, ę, ł, ó, ż, ź) są w porządku — pisz normalnie.
5. Po zapisaniu pliku **odśwież stronę** w przeglądarce (klawisz **F5** lub **Ctrl+R**).
6. Jeśli coś przestanie działać — cofnij ostatnią zmianę (**Ctrl+Z**) i zapisz.
   Warto **przed edycją zrobić kopię** pliku `dane.js` (skopiuj i wklej obok).

> 💡 Data spotkania ma format **ROK-MIESIĄC-DZIEŃ**, np. `2026-08-09`.
> Dzięki temu strona sama ustawia spotkania w dobrej kolejności.

---

## 📅 1. Dodać nowe spotkanie

W pliku `tresc/dane.js` znajdź sekcję `spotkania: [`. W środku są bloki `{ ... }` —
każdy to jedno spotkanie. Żeby dodać nowe:

1. **Skopiuj** cały jeden blok (od `{` do `},`) — najlepiej ten najświeższy.
2. **Wklej** go tuż obok (nad innymi spotkaniami).
3. Zmień pola:

```js
{
  id: 10,                         // unikalny numer — daj o 1 większy niż ostatni
  numer: 10,                      // numer spotkania pokazywany na stronie
  status: "nadchodzace",          // "nadchodzace" = w planach, "archiwum" = już było
  tytul: "Nazwa spotkania",
  data: "2026-09-13",             // ROK-MIESIĄC-DZIEŃ
  dataOpis: "Niedziela, 13 września",
  godzina: "15:00–18:00",
  miejsce: {
    nazwa: "Park na Zdrowiu",
    adres: "Konstantynowska, 94-303 Łódź",   // adres = mapa zadziała sama
  },
  opis: "Krótki, ciepły opis spotkania.",
  plan: [
    "Powitanie i rozgrzewka",
    "Wspólne granie",
    "Rozmowy i jam"
  ],
  plakat: "media/plakaty/nazwa-pliku.webp",   // patrz sekcja „Zdjęcia i plakaty"
  plakatSm: "media/plakaty/nazwa-pliku.sm.webp",
  plakatAlt: "Opis obrazka dla osób niewidomych",
  zdjecia: [],
  filmy: [],
  podsumowanie: ""
},
```

Zapisz plik, odśwież stronę — spotkanie pojawi się samo na stronie głównej i w „Spotkaniach”.

---

## 🖼️ 2. Dodać zdjęcia / relację po spotkaniu

1. **Wgraj zdjęcia** do folderu `media/foto/`. Nazywaj je bez polskich znaków i spacji,
   np. `spotkanie-10-a.jpg`. (Jeśli umiesz, zmniejsz je wcześniej do ~1600 px szerokości —
   będą się szybciej ładować. Jeśli nie umiesz, nic się nie stanie.)
2. W bloku danego spotkania znajdź `zdjecia: []` i wpisz:

```js
zdjecia: [
  { src: "media/foto/spotkanie-10-a.jpg", sm: "media/foto/spotkanie-10-a.jpg", alt: "Opis zdjęcia" },
  { src: "media/foto/spotkanie-10-b.jpg", sm: "media/foto/spotkanie-10-b.jpg", alt: "Opis zdjęcia" }
],
```

3. Dopisz wspomnienie w polu `podsumowanie: "..."`.
4. Zmień `status` z `"nadchodzace"` na `"archiwum"` (patrz sekcja o archiwizacji).

Zdjęcia pojawią się na stronie spotkania **i** w Galerii — automatycznie.

> `src` to duże zdjęcie (otwiera się po kliknięciu), `sm` to mniejsza miniatura.
> Możesz w obu wpisać ten sam plik — strona sobie poradzi.

---

## 🎬 3. Dodać film z YouTube

Z linku do filmu potrzebujesz tylko **11-znakowego identyfikatora**.
Przykład: z `https://youtu.be/YvdoupJ6tIY` bierzesz `YvdoupJ6tIY`.

**A) Do galerii filmów** — w sekcji `filmy: [` dopisz:

```js
{
  id: "TU_WKLEJ_ID",
  tytul: "Tytuł filmu",
  opis: "Krótki opis (opcjonalnie)."
},
```

**B) Do konkretnego spotkania** — w bloku spotkania, w polu `filmy`, wpisz same identyfikatory:

```js
filmy: ["YvdoupJ6tIY", "INNE_ID"],
```

Miniatury i odtwarzanie zadziałają same. Gdy kanał się zapełni, sekcje z filmami
wypełnią się automatycznie.

---

## 🎓 4. Dodać ćwiczenie / lekcję D Kurd

Sekcja nauki jest w `dane.js` pod `dkurd:`.

- **Nowe ćwiczenie** — w `cwiczenia: [` dopisz:
  ```js
  { tytul: "Nazwa ćwiczenia", poziom: "start", opis: "Opis krok po kroku." },
  ```
  `poziom` może być: `"start"`, `"średni"` albo `"razem"` (na wspólne granie).

- **Nowy akord** — w `akordy: [` dopisz (używaj tylko dźwięków, które są na instrumencie!):
  ```js
  { nazwa: "Gm", pelna: "G-moll", stopien: "iv", nuty: ["G", "B♭", "D"], kolor: "opis nastroju" },
  ```

- **Nowa progresja** — w `progresje: [`:
  ```js
  { nazwa: "Nazwa", akordy: ["Dm", "C", "B♭", "C"], opis: "Krótki opis." },
  ```

> ⚠️ **Ważne:** wpisuj tylko akordy zbudowane z dźwięków, które faktycznie są na
> Waszym instrumencie. Jeśli macie inny strój niż przykładowy D Kurd 9, zaktualizuj
> najpierw pola `ding` i `pola` (nazwy dźwięków i częstotliwości `freq`).

---

## 📦 5. Przenieść spotkanie do archiwum

Gdy spotkanie już się odbyło, w jego bloku zmień jedną rzecz:

```js
status: "archiwum",
```

Strona sama przeniesie je z „Nadchodzących” do „Archiwum wspólnego grania”.
Warto przy okazji dodać `zdjecia` i `podsumowanie` (sekcja 2).

---

## 🔗 6. Ustawić linki (Facebook, e-mail)

Na górze pliku, w sekcji `grupa:`:

```js
facebook: "https://www.facebook.com/groups/TU_WASZA_GRUPA",
email: "kontakt@twojadomena.pl",
```

Dopóki tam jest tekst `{{DO_UZUPEŁNIENIA: ...}}`, na stronie w tych miejscach
widać pomarańczowy znacznik **✎ do uzupełnienia**. Po wpisaniu prawdziwego linku
zniknie sam.

---

## 🆘 Coś poszło nie tak?

- Strona zrobiła się pusta / biała → prawdopodobnie skasowany nawias albo cudzysłów.
  Naciśnij **Ctrl+Z** (cofnij) aż wróci, zapisz, odśwież.
- Nie masz kopii? Otwórz `dane.js` i sprawdź, czy każdy `{` ma swój `}`,
  a każdy `"` swój drugi `"`.
- W ostateczności odtwórz plik z kopii, którą (mam nadzieję 🙂) zrobiłeś/aś przed edycją.

Miłego grania i aktualizowania! 🪘💛
