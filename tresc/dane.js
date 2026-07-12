/* =====================================================================
   HANDPANOWA ŁÓDŹ — PLIK Z TREŚCIĄ STRONY
   ---------------------------------------------------------------------
   To jest JEDYNE miejsce, które trzeba edytować, żeby zaktualizować stronę.
   Nie trzeba znać się na programowaniu — wystarczy zmieniać tekst
   MIĘDZY cudzysłowami "..." i trzymać się istniejącego wzoru.

   ZASADY BEZPIECZNEJ EDYCJI:
   • Zmieniaj tylko tekst w cudzysłowach: "tutaj".
   • Każdą linię w nawiasach { } kończ przecinkiem.
   • Polskie znaki (ą, ć, ę, ł, ó, ż, ź) są w porządku.
   • Nie kasuj nawiasów { } [ ] ani przecinków.
   • Po zapisaniu odśwież stronę w przeglądarce (Ctrl+R).

   Instrukcja krok-po-kroku jest w pliku:  tresc/JAK-EDYTOWAC.md

   Miejsca do uzupełnienia prawdziwymi danymi oznaczyliśmy tak:
        {{DO_UZUPEŁNIENIA: co wpisać}}
   Pełną listę takich miejsc znajdziesz w tresc/DO-UZUPELNIENIA.md
   ===================================================================== */

window.HL = {

  /* ---------- PODSTAWOWE INFORMACJE O GRUPIE ---------- */
  grupa: {
    nazwa: "Handpanowa Łódź",
    podtytul: "Oddolna społeczność handpanowa",
    haslo: "Gramy razem, spotykamy się i tworzymy dobry, lokalny klimat wokół handpana.",
    miasto: "Łódź",
    skladka: "50 zł",           // składka od osoby na ustalone spotkanie
    godziny: "15:00–18:00",     // typowe godziny spotkań

    // Linki (uzupełnij prawdziwymi adresami, gdy będą dostępne)
    facebook: "{{DO_UZUPEŁNIENIA: link do zamkniętej grupy na Facebooku}}",
    youtube: "https://www.youtube.com/channel/UCpeNsqcH2x_2y0pIHVfCixw",
    youtubeHandle: "@handpanŁódź",
    email: "{{DO_UZUPEŁNIENIA: adres e-mail kontaktowy grupy}}",

    // Trzy filary klimatu grupy (z plakatów)
    filary: [
      { ikona: "spolecznosc", tytul: "Społeczność", opis: "Ludzie, których łączy handpan. Spotykamy się, poznajemy i dobrze czujemy w swoim towarzystwie." },
      { ikona: "muzyka",      tytul: "Muzyka",      opis: "Wspólne granie, improwizacja i jamy. Bez oceniania — liczy się radość z dźwięku." },
      { ikona: "relaks",      tytul: "Relaks",      opis: "Spokojny, życzliwy rytm. Rezonans handpana wycisza i łączy ludzi w jednym kręgu." }
    ]
  },

  /* ---------- NAJBLIŻSZE I ARCHIWALNE SPOTKANIA ----------
     status: "nadchodzace"  → pokazywane jako plany
             "archiwum"     → pokazywane jako wspomnienia
     Kolejność nie ma znaczenia — strona sama sortuje po dacie. */
  spotkania: [

    {
      id: 8,
      numer: 8,
      status: "nadchodzace",
      tytul: "Gramy wakacyjnie — spotkanie 8",
      data: "2026-07-26",            // format ROK-MIESIĄC-DZIEŃ
      dataOpis: "Niedziela, 26 lipca",
      godzina: "15:00–18:00",
      miejsce: {
        nazwa: "{{DO_UZUPEŁNIENIA: dokładne miejsce spotkania 8}}",
        adres: "{{DO_UZUPEŁNIENIA: adres spotkania 8 (np. park, altana)}}",
      },
      opis: "Wakacyjne, plenerowe granie w miłym gronie. Rozgrzewka, wspólne rytmy, improwizacja i dużo rozmów. Zabierz handpan (albo przyjdź posłuchać) i dołącz do kręgu.",
      plan: [
        "Powitanie i rozgrzewka",
        "Wspólny puls i proste rytmy",
        "Improwizacja i granie w kręgu",
        "Rozmowy, wymiana inspiracji"
      ],
      plakat: "media/plakaty/plakat-kolejne.webp",
      plakatSm: "media/plakaty/plakat-kolejne.sm.webp",
      plakatAlt: "Plakat wakacyjnego spotkania Handpanowej Łodzi — ludzie grają na handpanach w parku",
      zdjecia: [],
      filmy: [],
      podsumowanie: ""
    },

    {
      id: 9,
      numer: 9,
      status: "nadchodzace",
      tytul: "Gramy wakacyjnie — spotkanie 9",
      data: "2026-08-09",
      dataOpis: "Niedziela, 9 sierpnia",
      godzina: "15:00–18:00",
      miejsce: {
        nazwa: "{{DO_UZUPEŁNIENIA: dokładne miejsce spotkania 9}}",
        adres: "{{DO_UZUPEŁNIENIA: adres spotkania 9}}",
      },
      opis: "Drugi wakacyjny termin — celowo zaplanowany z wyprzedzeniem, żeby jak najwięcej osób mogło dołączyć do wspólnego grania mimo urlopów i wyjazdów.",
      plan: [
        "Powitanie i rozgrzewka",
        "Wspólne rytmy i ćwiczenia",
        "Improwizacja i jam",
        "Rozmowy przy handpanie"
      ],
      plakat: "media/plakaty/plakat-wakacje.webp",
      plakatSm: "media/plakaty/plakat-wakacje.sm.webp",
      plakatAlt: "Plakat wakacyjnego spotkania Handpanowej Łodzi",
      zdjecia: [],
      filmy: [],
      podsumowanie: ""
    },

    {
      id: 7,
      numer: 7,
      status: "archiwum",
      tytul: "Spotkanie 7 — niezależność rąk",
      data: "2026-07-05",
      dataOpis: "Niedziela, 5 lipca",
      godzina: "15:00–18:00+",
      miejsce: {
        nazwa: "{{DO_UZUPEŁNIENIA: potwierdź miejsce spotkania 7 (jedna z miejscówek z mapy)}}",
        adres: "",
      },
      opis: "Termin wybrany wspólnie w ankiecie. Bawiliśmy się rytmem i niezależnością rąk — od prostego, spokojnego pulsu po ćwiczenie „Wystarczy, wystarczająco dobrze”, w którym każda ręka prowadzi własną linię.",
      plan: [
        "Rozgrzewka i wspólny puls",
        "Ćwiczenie niezależności rąk",
        "Rytm „Wystarczy, wystarczająco dobrze”",
        "Improwizacja i wspólne granie"
      ],
      plakat: "media/plakaty/plakat-rytm-7.webp",
      plakatSm: "media/plakaty/plakat-rytm-7.sm.webp",
      plakatAlt: "Karta ćwiczenia rytmicznego ze spotkania 7 — „Wystarczy, wystarczająco dobrze”",
      zdjecia: [
        { src: "media/foto/spotkanie-7-a.webp", sm: "media/foto/spotkanie-7-a.sm.webp", alt: "Trójka uczestników gra razem na handpanach przy banerze Handpanowej Łodzi" },
        { src: "media/foto/spotkanie-7-b.webp", sm: "media/foto/spotkanie-7-b.sm.webp", alt: "Dwoje uczestników gra na handpanach w jasnym, domowym wnętrzu z roślinami" }
      ],
      filmy: ["YvdoupJ6tIY"],
      podsumowanie: "Spotkanie 7 zostało poświęcone niezależności rąk — jedna ręka trzyma spokojny puls, druga prowadzi melodię lub akcent. Ćwiczyliśmy proste wzory rytmiczne, a potem rozpuściliśmy je we wspólnej improwizacji."
    }

    // Aby dodać nowe spotkanie: skopiuj jeden blok { ... } powyżej,
    // wklej go tutaj, zmień id/numer/datę/tekst i zapisz plik.
  ],

  /* Krótka notka o wcześniejszych spotkaniach (1–6),
     których wspomnień jeszcze nie opublikowaliśmy. */
  archiwumNota: "Spotkania 1–6 już za nami. Wspomnienia i zdjęcia z nich będziemy tu dodawać — {{DO_UZUPEŁNIENIA: daty i krótkie opisy spotkań 1–6}}.",

  /* ---------- ULUBIONE MIEJSCÓWKI (z plakatu „Gdzie zagramy?”) ----------
     Miejsca w Łodzi i okolicy, w których gramy lub planujemy grać. */
  miejscowki: [
    { nr: 1, nazwa: "Park Julianowski — Amfiteatr", adres: "Zgierska 139A, 91-488 Łódź" },
    { nr: 2, nazwa: "Estrada Letnia",               adres: "Plac Zwycięstwa 3, 90-312 Łódź" },
    { nr: 3, nazwa: "Molo",                         adres: "Aleja Armii Krajowej 28A, 95-100 Zgierz" },
    { nr: 4, nazwa: "Parkowa altana",               adres: "Al. Generała Gustawa Orlicz-Dreszera, 90-001 Łódź" },
    { nr: 5, nazwa: "Park im. ks. J. Poniatowskiego", adres: "Al. Adama Mickiewicza, 90-001 Łódź" },
    { nr: 6, nazwa: "Muszla Koncertowa na Zdrowiu", adres: "Konstantynowska, 94-303 Łódź" }
  ],

  /* ---------- PLAKATY Z ORGANIZACJI (galeria) ----------
     Dodatkowe plakaty, np. wybór miejscówek i głosowanie nad terminem. */
  plakatyPlanowanie: [
    { src: "media/plakaty/plakat-miejsca-7.webp", sm: "media/plakaty/plakat-miejsca-7.sm.webp", cap: "Gdzie zagramy? Wybór miejscówek Handpanowej Łodzi" },
    { src: "media/plakaty/plakat-glosowanie-7.webp", sm: "media/plakaty/plakat-glosowanie-7.sm.webp", cap: "Wybieramy termin kolejnego spotkania — głosowanie" }
  ],

  /* ---------- FILMY (YouTube) ----------
     Wpisuj sam identyfikator filmu (11 znaków z linku youtube),
     np. z linku  https://youtu.be/YvdoupJ6tIY  → "YvdoupJ6tIY". */
  filmy: [
    {
      id: "YvdoupJ6tIY",
      tytul: "Spotkanie 7 — ćwiczenie grania i niezależności rąk",
      opis: "Wspólne ćwiczenie ze spotkania 7: spokojny puls jedną ręką, akcenty drugą."
    }
    // Kolejne filmy dodawaj wg tego samego wzoru.
    // Gdy kanał się zapełni, ta sekcja wypełni się automatycznie miniaturami.
  ],

  /* ---------- NAUKA: HANDPAN DLA POCZĄTKUJĄCYCH ---------- */
  handpanABC: {
    naglowek: "Czym jest handpan?",
    lead: "Handpan to akustyczny instrument perkusyjny w kształcie dwóch połączonych, metalowych mis. Gra się na nim dłońmi i palcami. W środku, na górze, znajduje się główny dźwięk — Ding, a wokół niego, w kręgu, pola tonalne. Dźwięk jest ciepły, rezonujący i wyciszający.",
    punkty: [
      { tytul: "Grasz dłońmi", opis: "Bez pałek. Uderzasz opuszkami palców i częścią dłoni — delikatnie, bo handpan sam „oddaje” dźwięk." },
      { tytul: "Ding pośrodku", opis: "Środkowe pole to dom — punkt, do którego zawsze można wrócić. Reszta pól otacza go w kręgu." },
      { tytul: "Nie trzeba nut", opis: "Zaczyna się od słuchania i powtarzania. Melodia rodzi się sama, gdy poczujesz układ pól." },
      { tytul: "Każdy poziom mile widziany", opis: "U nas nie ma egzaminów. Początkujący i zaawansowani grają w jednym kręgu, bez presji." }
    ]
  },

  /* ---------- NAUKA: SKALA D KURD ----------
     WAŻNE: instrumenty D Kurd różnią się liczbą i układem pól.
     Poniżej podajemy TYPOWY, PRZYKŁADOWY strój „D Kurd 9”
     (9 dźwięków). Wszystkie akordy poniżej są zbudowane
     wyłącznie z tych dźwięków i zostały sprawdzone. */
  dkurd: {
    naglowek: "Skala D Kurd",
    lead: "D Kurd to jeden z najpopularniejszych strojów handpana — ciepły, lekko melancholijny, a przy tym bardzo „wdzięczny” dla początkujących. Poniższy układ to przykładowy strój D Kurd 9. Twój instrument może mieć inną liczbę pól — sprawdź go i dopasuj.",
    strojNazwa: "D Kurd 9 (przykład)",
    skalaNazwa: "d-moll naturalna (eolska)",
    charakter: "Spokojny, refleksyjny, ciepły. Łatwo brzmi „ładnie”, nawet gdy dopiero zaczynasz.",

    // Ding = środek. Pola tonalne w kręgu (ascending).
    // stopien: nazwa stopnia skali;  poz: położenie na mapie (kąt w stopniach, 0 = góra, zgodnie z ruchem wskazówek)
    ding: { nazwa: "D3", nuta: "D", stopien: "Ding (1)", opis: "Dom. Najniższy, najgłębszy dźwięk pośrodku.", freq: 146.83 },
    pola: [
      { nazwa: "A3",  nuta: "A",  stopien: "5",  poz: 200, freq: 220.00 },
      { nazwa: "Bb3", nuta: "B♭", stopien: "6",  poz: 160, freq: 233.08 },
      { nazwa: "C4",  nuta: "C",  stopien: "7",  poz: 240, freq: 261.63 },
      { nazwa: "D4",  nuta: "D",  stopien: "8 (oktawa)", poz: 120, freq: 293.66 },
      { nazwa: "E4",  nuta: "E",  stopien: "9",  poz: 290, freq: 329.63 },
      { nazwa: "F4",  nuta: "F",  stopien: "10", poz: 70,  freq: 349.23 },
      { nazwa: "G4",  nuta: "G",  stopien: "11", poz: 335, freq: 392.00 },
      { nazwa: "A4",  nuta: "A",  stopien: "12", poz: 25,  freq: 440.00 }
    ],

    // Interwały / dwudźwięki
    dwudzwieki: {
      opis: "Dwudźwięk (interwał) to dwa dźwięki zagrane razem. Sam w sobie jeszcze nie mówi „wesoło” czy „smutno” — dopiero trzeci dźwięk zamienia go w pełny akord.",
      przyklady: [
        { nazwa: "D + A", opis: "Czysta kwinta — otwarcie, przestrzeń, oparcie.", nuty: ["D", "A"] },
        { nazwa: "D + F", opis: "Tercja mała — miękki, lekko smutny kolor.", nuty: ["D", "F"] },
        { nazwa: "F + A", opis: "Tercja wielka — jaśniejszy, cieplejszy kolor.", nuty: ["F", "A"] },
        { nazwa: "A + C", opis: "Tercja mała — spokój, zaduma.", nuty: ["A", "C"] }
      ]
    },

    // Akordy (triady) — WSZYSTKIE sprawdzone: da się je zbudować z pól D Kurd 9.
    akordy: [
      { nazwa: "Dm",  pelna: "D-moll",   stopien: "i",   nuty: ["D", "F", "A"],  kolor: "dom, spokój, zaduma" },
      { nazwa: "F",   pelna: "F-dur",    stopien: "III", nuty: ["F", "A", "C"],  kolor: "jasność, otwarcie" },
      { nazwa: "Gm",  pelna: "G-moll",   stopien: "iv",  nuty: ["G", "B♭", "D"], kolor: "łagodne napięcie" },
      { nazwa: "Am",  pelna: "A-moll",   stopien: "v",   nuty: ["A", "C", "E"],  kolor: "zawieszenie, pytanie" },
      { nazwa: "B♭",  pelna: "B♭-dur",   stopien: "VI",  nuty: ["B♭", "D", "F"], kolor: "ciepło, nadzieja" },
      { nazwa: "C",   pelna: "C-dur",    stopien: "VII", nuty: ["C", "E", "G"],  kolor: "światło, ruch do przodu" }
    ],
    akordyNota: "Uwaga: w czystym D Kurd nie ma dźwięku C♯, więc akord A-dur nie jest dostępny — na piątym stopniu gramy A-moll. Akord zmniejszony E° (E-G-B♭) też jest możliwy, ale zostawiamy go na później.",

    // Progresje akordów — wszystkie z powyższych akordów.
    progresje: [
      { nazwa: "Fala", akordy: ["Dm", "C", "B♭", "C"], opis: "Hipnotyczna, spokojna pętla — świetna do transu i improwizacji." },
      { nazwa: "Podróż", akordy: ["Dm", "B♭", "F", "C"], opis: "Ciepła, „filmowa” progresja, która ładnie się rozwija." },
      { nazwa: "Powrót do domu", akordy: ["Dm", "Gm", "Am", "Dm"], opis: "Spokojne odejście i powrót do Dinga." },
      { nazwa: "Otwarcie", akordy: ["Dm", "Gm", "C", "F"], opis: "Łagodne rozjaśnianie — z cienia w światło." }
    ],

    // Ćwiczenia dla początkujących i na wspólne granie
    cwiczenia: [
      { tytul: "Puls Dinga", poziom: "start", opis: "Graj równo Ding na przemian prawą i lewą ręką: P–L–P–L. Trzymaj spokojne, oddechowe tempo. To fundament wszystkiego." },
      { tytul: "Fala kwinty", poziom: "start", opis: "Powtarzaj D–A–D–A, słuchając jak dźwięki się „kołyszą”. Dodaj pauzy — cisza też gra." },
      { tytul: "Niezależność rąk", poziom: "średni", opis: "Jedna ręka trzyma równy puls na Dingu, druga swobodnie dorzuca dźwięki z kręgu. To ćwiczenie ze spotkania 7." },
      { tytul: "Wędrówka po akordzie", poziom: "średni", opis: "Rozłóż akord Dm na pojedyncze dźwięki: D–F–A–F–D. Potem to samo z B♭ i C. Płynnie, bez pośpiechu." },
      { tytul: "Pytanie i odpowiedź", poziom: "razem", opis: "Jedna osoba gra krótką frazę (pytanie), reszta odpowiada swoją. Świetne na rozgrzewkę w kręgu." },
      { tytul: "Role w jamie", poziom: "razem", opis: "Podzielcie się rolami: ktoś trzyma puls (bas/Ding), ktoś gra harmonię (akordy), ktoś melodię. Zamieniajcie się." }
    ]
  },

  /* ---------- O NAS / ZASADY (z wiadomości powitalnej grupy) ---------- */
  onas: {
    czymJestem: "Handpanowa Łódź to oddolna, nieformalna społeczność — nie szkoła, nie firma, nie stowarzyszenie. Po prostu grupa ludzi, którzy lubią handpan i chcą wspólnie grać, jamować i się spotykać.",
    poCo: [
      "Żeby łatwo umawiać wspólne granie i jamy",
      "Żeby się spotykać, poznawać i improwizować",
      "Żeby wymieniać się inspiracjami, nagraniami i pomysłami",
      "Żeby budować lokalny, handpanowy klimat w Łodzi"
    ],
    zalozenie: "Nie jesteśmy szkołą ani biznesem. Jeśli w grę wchodzą pieniądze, to nie jest niczyj zarobek ani opłata komercyjna — służą one wyłącznie temu, żebyśmy mogli się spotykać.",
    skladka: {
      kwota: "50 zł",
      opis: "Na każde ustalone spotkanie składamy się po 50 zł od osoby. Pieniądze trafiają do wspólnej puli grupy — to nie wynagrodzenie dla kogokolwiek.",
      naCo: [
        "wynajem sali",
        "rzeczy organizacyjne i materiały, jeśli będą potrzebne",
        "zabezpieczenie kolejnych spotkań i wspólne potrzeby grupy"
      ],
      obecnosc: "Składka obowiązuje niezależnie od tego, czy danego dnia jesteś, czy nie — i nie jest to kara za nieobecność. Salę często trzeba zarezerwować i opłacić z góry, a stała pula pozwala nam spokojnie planować."
    },
    nowe: "Jeśli jesteś ciekawy/a, możesz przyjść raz próbnie, bez zobowiązań — poczuć klimat, poznać ludzi i sprawdzić, czy ta forma pasuje. Od kolejnego spotkania, jeśli chcesz grać z nami dalej, obowiązuje Cię ta sama składka co wszystkich.",
    transparentnosc: "Prowadzimy prostą ewidencję: ile wpłynęło, kto wpłacił, na co poszło i ile zostało w puli. Jedna osoba prowadzi rozliczenia, druga ma wgląd kontrolny, a raz w miesiącu wrzucamy na grupę krótkie podsumowanie.",
    domkniecie: "Gdyby kiedyś grupa się rozwiązała, a w puli zostałyby pieniądze — całą resztę przekazujemy na dom dziecka. Tak po ludzku, na dobre domknięcie wspólnej kasy.",
    zasady: [
      "Spokojny, życzliwy i wspierający klimat",
      "Szanujemy każdy poziom — początkujących i zaawansowanych, bez oceniania i presji",
      "Dzielimy się nagraniami, inspiracjami i wydarzeniami",
      "Można informować o koncertach i warsztatach (też płatnych), jeśli z wyczuciem i na temat",
      "Organizując spotkanie, jasno podajemy miejsce, godzinę i zasady",
      "Bez przepychanek i prywatnych rozliczeń na grupie — gdy coś jest niejasne, rozmawiamy spokojnie",
      "Grupę tworzymy razem — Twoje pomysły i energia są mile widziane"
    ],
    krotko: "Gramy, spotykamy się i dobrze się czujemy w swoim towarzystwie. Reszta to tylko proste zasady, żeby wszystko działało spokojnie i uczciwie. Witaj na pokładzie!"
  }
};
