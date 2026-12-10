/* Zaawansowana analiza statystyczna — fiszki do trybu Nauka (active recall).
   Na podstawie notatki na StudyZone. */
window.RECALL_DECK = {
 "meta": {
  "title": "Zaawansowana analiza statystyczna",
  "icon": "📈",
  "accent": "#a78bfa",
  "accent2": "#8b5cf6",
  "crumbs": [
   [
    "swps.html",
    "SWPS"
   ],
   [
    "swps-rok5.html",
    "Rok 5"
   ]
  ],
  "hub": "swps-statystyka.html",
  "hubName": "Zaawansowana analiza statystyczna",
  "testHref": "statystyka-testy.html",
  "key": "statystyka_recall_v1",
  "cats": [
   {
    "id": "A",
    "label": "A · Pomiar i opis danych"
   },
   {
    "id": "B",
    "label": "B · Rozkłady i wnioskowanie"
   },
   {
    "id": "C",
    "label": "C · ANOVA jednoczynnikowa"
   },
   {
    "id": "D",
    "label": "D · ANOVA dwuczynnikowa"
   },
   {
    "id": "E",
    "label": "E · Regresja liniowa"
   },
   {
    "id": "F",
    "label": "F · Który test? + symbole"
   }
  ]
 },
 "cards": [
  {
   "id": "A-1",
   "sec": "A",
   "f": "Wymień pięć filarów statystyki.",
   "b": "Pomiar, reprezentacja, wnioskowanie, modelowanie, przewidywanie."
  },
  {
   "id": "A-2",
   "sec": "A",
   "f": "Czym jest zmienna?",
   "b": "Właściwość, która może przyjmować co najmniej dwie różne wartości w danym zbiorze elementów. Coś, co się nie zmienia, to stała."
  },
  {
   "id": "A-3",
   "sec": "A",
   "f": "Wszystkie koty w grupie mają na imię Stefan. Czy imię jest tu zmienną?",
   "b": "Nie — ma tylko jedną wartość, więc jest stałą."
  },
  {
   "id": "A-4",
   "sec": "A",
   "f": "Czym różni się zmienna zależna od niezależnej?",
   "b": "Niezależna (wyjaśniająca) = „przyczyna”, którą sprawdzamy lub według której dzielimy na grupy. Zależna (wyjaśniana) = „skutek”, który mierzymy."
  },
  {
   "id": "A-5",
   "sec": "A",
   "f": "Jak nazywa się zmienną niezależną w ANOVIE?",
   "b": "Czynnik."
  },
  {
   "id": "A-6",
   "sec": "A",
   "f": "Podaj definicję pomiaru z wykładu.",
   "b": "Odwzorowanie elementów i relacji dziedziny empirycznej na elementy i relacje systemu reprezentacji — każdy obiekt dostaje jedną wartość, a relacje między liczbami oddają relacje między obiektami."
  },
  {
   "id": "A-7",
   "sec": "A",
   "f": "Czym są dziedzina i przeciwdziedzina pomiaru?",
   "b": "Dziedzina — zbiór tego, co mierzymy (np. osoby). Przeciwdziedzina — zbiór możliwych wyników (np. steny 1–10)."
  },
  {
   "id": "A-8",
   "sec": "A",
   "f": "Czy pomiar jest ateoretyczny?",
   "b": "Nie — to, co i jak mierzymy, zależy od teorii; teoria wpływa na pomiar, a wyniki pomiaru zmieniają teorię."
  },
  {
   "id": "A-9",
   "sec": "A",
   "f": "Wymień cztery właściwości relacji.",
   "b": "Zwrotna, symetryczna, antysymetryczna, przechodnia."
  },
  {
   "id": "A-10",
   "sec": "A",
   "f": "Podaj przykład relacji przechodniej i nieprzechodniej.",
   "b": "Przechodnia: „jest wyższy niż” (Ala > Basia > Celina → Ala > Celina). Nieprzechodnia: „lubi” albo papier–kamień–nożyce."
  },
  {
   "id": "A-11",
   "sec": "A",
   "f": "Jakie właściwości ma relacja ≤ między liczbami?",
   "b": "Zwrotna, antysymetryczna, przechodnia i każdą parę da się porównać — porządek liniowy."
  },
  {
   "id": "A-12",
   "sec": "A",
   "f": "Czym jest operacjonalizacja?",
   "b": "Dobranie do zmiennej wskaźnika — konkretnej „miarki” (np. głód → liczba godzin od ostatniego posiłku)."
  },
  {
   "id": "A-13",
   "sec": "A",
   "f": "Jak w SPSS nazywa się to, co w teorii jest wskaźnikiem?",
   "b": "Zmienna (kolumna w bazie danych)."
  },
  {
   "id": "A-14",
   "sec": "A",
   "f": "Wymień skale pomiarowe od najsłabszej.",
   "b": "Nominalna → porządkowa (rangowa) → przedziałowa (interwałowa) → ilorazowa (stosunkowa)."
  },
  {
   "id": "A-15",
   "sec": "A",
   "f": "Co umożliwia skala nominalna? Przykład.",
   "b": "Tylko rozróżnienie obiektów (np. kolor sierści, płeć). Liczby są etykietami."
  },
  {
   "id": "A-16",
   "sec": "A",
   "f": "Co umożliwia skala porządkowa? Przykład.",
   "b": "Uporządkowanie (wyżej–niżej), ale nie „o ile”. Np. stopień naukowy, wykształcenie."
  },
  {
   "id": "A-17",
   "sec": "A",
   "f": "Co umożliwia skala przedziałowa? Przykład.",
   "b": "Powiedzenie, o ile jedna wartość jest większa; równe odstępy, brak zera bezwzględnego. Np. temperatura w °C, skala Likerta."
  },
  {
   "id": "A-18",
   "sec": "A",
   "f": "Co umożliwia skala ilorazowa? Przykład.",
   "b": "Powiedzenie, ile razy jedna wartość jest większa — ma zero bezwzględne. Np. czas reakcji, wzrost, waga."
  },
  {
   "id": "A-19",
   "sec": "A",
   "f": "Dlaczego 20°C to nie „dwa razy cieplej” niż 10°C?",
   "b": "Bo to skala przedziałowa — zero jest umowne, nie oznacza braku temperatury."
  },
  {
   "id": "A-20",
   "sec": "A",
   "f": "Które skale są jakościowe, a które ilościowe?",
   "b": "Jakościowe: nominalna i porządkowa. Ilościowe: przedziałowa i ilorazowa (w SPSS razem jako „ilościowa”)."
  },
  {
   "id": "A-21",
   "sec": "A",
   "f": "Dlaczego skala zmiennej jest „bardzo istotna”?",
   "b": "Od skali (głównie zmiennej zależnej) zależy dobór testu statystycznego."
  },
  {
   "id": "A-22",
   "sec": "A",
   "f": "Teoria fenomenologiczna vs nomologiczno-dedukcyjna.",
   "b": "Fenomenologiczna opisuje, jakie zależności widać („jak to wygląda?”, np. Kepler). Nomologiczno-dedukcyjna wyjaśnia i pozwala przewidywać („dlaczego?”, np. Newton)."
  },
  {
   "id": "A-23",
   "sec": "A",
   "f": "Zjawiska deterministyczne vs niedeterministyczne.",
   "b": "Deterministyczne: te same warunki → zawsze ten sam wynik. Niedeterministyczne: rozkład różnych wyników, mówimy o prawdopodobieństwie (psychologia)."
  },
  {
   "id": "A-24",
   "sec": "A",
   "f": "Zdefiniuj średnią, medianę i modalną.",
   "b": "Średnia (M) — suma : liczba obserwacji. Mediana (Me) — wartość środkowa. Modalna (Mo, dominanta) — wartość najczęstsza."
  },
  {
   "id": "A-25",
   "sec": "A",
   "f": "Która miara „typowego wyniku” jest odporna na skrajne wartości?",
   "b": "Mediana (średnią ciągnie w górę jedna skrajna wartość)."
  },
  {
   "id": "A-26",
   "sec": "A",
   "f": "Pensje szczeniąt: 5000, 4200, 4200, 100 000, 5200, 7000. Ile wynoszą M, Me i Mo?",
   "b": "M = 20 933 zł, Me = 5100 zł, Mo = 4200 zł."
  },
  {
   "id": "A-27",
   "sec": "A",
   "f": "Czym jest odchylenie od średniej?",
   "b": "Wynik minus średnia (plus = powyżej, minus = poniżej)."
  },
  {
   "id": "A-28",
   "sec": "A",
   "f": "Ile wynosi zawsze suma odchyleń od średniej i dlaczego?",
   "b": "Zero — średnia jest punktem równowagi (środkiem ciężkości), minusy równoważą plusy."
  },
  {
   "id": "A-29",
   "sec": "A",
   "f": "Dlaczego odchylenia podnosimy do kwadratu?",
   "b": "Żeby się nie znosiły (znika znak); dodatkowo duże odchylenia ważą więcej."
  },
  {
   "id": "A-30",
   "sec": "A",
   "f": "Co to jest SS?",
   "b": "Suma kwadratów (sum of squares) — suma kwadratów odchyleń od średniej."
  },
  {
   "id": "A-31",
   "sec": "A",
   "f": "Jak policzyć wariancję z próby?",
   "b": "s² = SS : (n − 1)."
  },
  {
   "id": "A-32",
   "sec": "A",
   "f": "Dlaczego przy wariancji z próby dzielimy przez n − 1?",
   "b": "Próba zwykle zaniża prawdziwy rozrzut, więc to poprawka (SPSS robi to sam)."
  },
  {
   "id": "A-33",
   "sec": "A",
   "f": "Czym jest odchylenie standardowe?",
   "b": "Pierwiastek z wariancji — typowa odległość wyniku od średniej, w tych samych jednostkach co dane."
  },
  {
   "id": "A-34",
   "sec": "A",
   "f": "Wyniki 2, 4, 6. Policz średnią, SS, wariancję i SD.",
   "b": "M = 4; SS = 4 + 0 + 4 = 8; wariancja = 8 : 2 = 4; SD = 2."
  },
  {
   "id": "A-35",
   "sec": "A",
   "f": "Łańcuch od odchylenia do SD.",
   "b": "Odchylenie → kwadrat → SS → wariancja → SD."
  },
  {
   "id": "A-36",
   "sec": "A",
   "f": "Czym jest rozstęp i jaka jest jego wada?",
   "b": "Największy wynik minus najmniejszy; bardzo czuły na jeden skrajny wynik."
  },
  {
   "id": "A-37",
   "sec": "A",
   "f": "Co to jest IQR?",
   "b": "Rozstęp międzykwartylowy: Q3 − Q1, rozstęp środkowych 50% wyników; odporny na wyniki odstające."
  },
  {
   "id": "A-38",
   "sec": "A",
   "f": "Co mówi percentyl?",
   "b": "Jaki procent wyników leży poniżej danego wyniku (wynik na 90. percentylu jest lepszy niż 90% wyników)."
  },
  {
   "id": "A-39",
   "sec": "A",
   "f": "Skośność prawostronna vs lewostronna.",
   "b": "Prawostronna (dodatnia): więcej wyników niskich, ogon w prawo (np. zarobki, trudny test). Lewostronna (ujemna): więcej wysokich, ogon w lewo (łatwy test)."
  },
  {
   "id": "A-40",
   "sec": "A",
   "f": "Kurtoza leptokurtyczna vs platykurtyczna.",
   "b": "Lepto (dodatnia): wyniki skupione, smukły szczyt. Platy (ujemna): rozlane, płaski rozkład. Normalny w SPSS ma kurtozę 0."
  },
  {
   "id": "A-41",
   "sec": "A",
   "f": "Co mówi współczynnik korelacji i w jakim zakresie przyjmuje wartości?",
   "b": "Współwystępowanie dwóch zmiennych; od −1 do +1. Znak = kierunek, odległość od zera = siła."
  },
  {
   "id": "A-42",
   "sec": "A",
   "f": "Podaj progi siły korelacji z notatki.",
   "b": "0–0,30 brak/słaba; 0,31–0,50 umiarkowana; 0,51–0,70 silna; 0,71–1 bardzo silna."
  },
  {
   "id": "A-43",
   "sec": "A",
   "f": "Czy korelacja dowodzi przyczynowości?",
   "b": "Nie — to tylko współwystępowanie; może działać przypadek albo trzecia zmienna (lody i utonięcia → upał)."
  },
  {
   "id": "A-44",
   "sec": "A",
   "f": "Kiedy Pearson, a kiedy Spearman lub Kendall?",
   "b": "Pearson (parametryczny): dane ilościowe, rozkład zbliżony do normalnego, związek liniowy. Spearman ρ / Kendall τ (nieparametryczne): dane rangowe albo wyniki odstające."
  },
  {
   "id": "A-45",
   "sec": "A",
   "f": "Czy można liczyć korelację „świnka/ślimak × czas wyścigu”?",
   "b": "Nie — „świnka/ślimak” to skala nominalna; porównujemy dwie grupy testem różnic (np. test t)."
  },
  {
   "id": "A-46",
   "sec": "A",
   "f": "Ile miejsc po przecinku podajemy w APA dla statystyk i dla p?",
   "b": "Statystyki (r, t, F, M) — 2 miejsca; p — 3 miejsca; gdy p < 0,001 piszemy „p < 0,001”."
  },
  {
   "id": "A-47",
   "sec": "A",
   "f": "SPSS podaje p = ,000. Jak to zapisać?",
   "b": "p < 0,001."
  },
  {
   "id": "A-48",
   "sec": "A",
   "f": "Jak formatuje się tabelę w APA?",
   "b": "Numer pogrubiony, pod nim tytuł kursywą (bez kropek); tylko poziome linie (góra, pod nagłówkami, dół); adnotacje pod tabelą."
  },
  {
   "id": "A-49",
   "sec": "A",
   "f": "Na czym polega zasada „no taxation without representation”?",
   "b": "Nie podawaj wyników testów bez zrozumiałych statystyk opisowych (średnich, procentów); o istotności pisz dopiero po opisie średnich."
  },
  {
   "id": "A-50",
   "sec": "A",
   "f": "Co jest w jednym wierszu i jednej kolumnie bazy SPSS?",
   "b": "Wiersz = jedna osoba badana; kolumna = jedna zmienna."
  },
  {
   "id": "A-51",
   "sec": "A",
   "f": "Do czego służy pole „Wartości” w SPSS?",
   "b": "Do opisania, co znaczą liczby (np. 1 = trikolor, 2 = biały) — w SPSS wszystko kodujemy liczbami."
  },
  {
   "id": "B-1",
   "sec": "B",
   "f": "Co mówi twierdzenie Gaussa o pomiarze?",
   "b": "Przy serii niezależnych pomiarów najbardziej prawdopodobną wartością jest średnia, a odchylenia od niej mają rozkład normalny."
  },
  {
   "id": "B-2",
   "sec": "B",
   "f": "Zapisz model wyniku pomiaru.",
   "b": "Y = μ + ε — wynik = „prawdziwa” wartość (średnia) + błąd; błędy mają rozkład normalny ze średnią 0."
  },
  {
   "id": "B-3",
   "sec": "B",
   "f": "Na czym polega teza Queteleta?",
   "b": "Obserwacje różnych ludzi można traktować jak pomiary jednej wartości obarczone błędami; średnia to „prawdziwy człowiek” (szkoccy żołnierze)."
  },
  {
   "id": "B-4",
   "sec": "B",
   "f": "Zmienność międzyosobowa vs wewnątrzosobowa.",
   "b": "Międzyosobowa: różnice między ludźmi wokół średniej grupy. Wewnątrzosobowa: wahania jednej osoby wokół jej typowego poziomu."
  },
  {
   "id": "B-5",
   "sec": "B",
   "f": "Wymień cechy rozkładu normalnego.",
   "b": "Symetryczny, jednomodalny, średnia = mediana = modalna; opisują go μ i σ."
  },
  {
   "id": "B-6",
   "sec": "B",
   "f": "Reguła 68–95–99,7.",
   "b": "±1 SD → ok. 68% wyników; ±2 SD → ok. 95%; ±3 SD → ok. 99,7%."
  },
  {
   "id": "B-7",
   "sec": "B",
   "f": "IQ: M = 100, SD = 15. Jaki procent ma IQ 85–115?",
   "b": "Ok. 68% (średnia ± 1 SD)."
  },
  {
   "id": "B-8",
   "sec": "B",
   "f": "Jak liczy się wynik z i co znaczy?",
   "b": "z = (X − M) : SD — o ile odchyleń standardowych wynik leży nad lub pod średnią."
  },
  {
   "id": "B-9",
   "sec": "B",
   "f": "IQ = 130 przy M = 100 i SD = 15. Jaki wynik z?",
   "b": "z = 2."
  },
  {
   "id": "B-10",
   "sec": "B",
   "f": "Czy standaryzacja zmienia kształt rozkładu?",
   "b": "Nie — skośny zostaje skośny; reguły typu „95% między −1,96 a 1,96” działają tylko dla rozkładu normalnego."
  },
  {
   "id": "B-11",
   "sec": "B",
   "f": "Między jakimi wartościami z leży 95% wyników w rozkładzie N(0; 1)?",
   "b": "Między −1,96 a +1,96."
  },
  {
   "id": "B-12",
   "sec": "B",
   "f": "Czym jest prawdopodobieństwo w rozkładzie ciągłym?",
   "b": "Polem pod krzywą gęstości (wysokość krzywej w punkcie nie jest prawdopodobieństwem)."
  },
  {
   "id": "B-13",
   "sec": "B",
   "f": "Co to jest dystrybuanta?",
   "b": "Prawdopodobieństwo, że wynik będzie mniejszy lub równy x; rośnie od 0 do 1."
  },
  {
   "id": "B-14",
   "sec": "B",
   "f": "Co mówi błąd standardowy (SE) i jak się go liczy?",
   "b": "Jak bardzo średnia z próby zmieniałaby się przy kolejnych losowaniach; SE = SD : √n (większa próba → mniejszy SE)."
  },
  {
   "id": "B-15",
   "sec": "B",
   "f": "Co mówi centralne twierdzenie graniczne (CTG)?",
   "b": "Dla dostatecznie dużej próby rozkład średniej z próby jest w przybliżeniu normalny, niezależnie od kształtu rozkładu w populacji."
  },
  {
   "id": "B-16",
   "sec": "B",
   "f": "Czego dotyczy CTG: pojedynczych wyników czy średnich?",
   "b": "Średnich z prób."
  },
  {
   "id": "B-17",
   "sec": "B",
   "f": "Czym jest 95% przedział ufności?",
   "b": "Zakres wartości średniej w populacji zgodnych z danymi; przy wielu powtórzeniach 95% takich przedziałów obejmie prawdziwą średnią."
  },
  {
   "id": "B-18",
   "sec": "B",
   "f": "Jak w przybliżeniu policzyć 95% CI dla średniej?",
   "b": "M ± 1,96 · SE (np. M = 110, SD = 15, n = 100 → 110 ± 2,94 → [107,06; 112,94])."
  },
  {
   "id": "B-19",
   "sec": "B",
   "f": "Jak wielkość próby wpływa na przedział ufności?",
   "b": "Większa próba → mniejszy SE → węższy przedział."
  },
  {
   "id": "B-20",
   "sec": "B",
   "f": "Estymacja vs testowanie hipotez.",
   "b": "Estymacja szacuje wartość w populacji (punktowa / przedziałowa). Testowanie decyduje, czy odrzucić hipotezę."
  },
  {
   "id": "B-21",
   "sec": "B",
   "f": "Czym różni się statystyka od testu statystycznego?",
   "b": "Statystyka to liczba policzona ze wzoru (np. t = 2,35). Test to cała procedura decyzyjna, która jej używa."
  },
  {
   "id": "B-22",
   "sec": "B",
   "f": "Co mówi hipoteza zerowa?",
   "b": "„Nic się nie dzieje” — w populacji nie ma różnicy ani związku."
  },
  {
   "id": "B-23",
   "sec": "B",
   "f": "Co oznacza wartość p?",
   "b": "Prawdopodobieństwo uzyskania takiego (lub bardziej skrajnego) wyniku, gdyby H₀ była prawdziwa."
  },
  {
   "id": "B-24",
   "sec": "B",
   "f": "Czy p = 0,03 to szansa, że H₀ jest prawdziwa?",
   "b": "Nie — to szansa na takie dane przy założeniu, że H₀ jest prawdziwa."
  },
  {
   "id": "B-25",
   "sec": "B",
   "f": "Reguła decyzji przy α = 0,05.",
   "b": "p < 0,05 → odrzucamy H₀ (wynik istotny); p ≥ 0,05 → brak podstaw do odrzucenia (nie udowodniliśmy braku różnicy)."
  },
  {
   "id": "B-26",
   "sec": "B",
   "f": "Błąd I i II rodzaju.",
   "b": "I rodzaju — „fałszywy alarm”: uznajemy różnicę, której nie ma (ryzyko α). II rodzaju — „przeoczenie”: nie wykrywamy istniejącej różnicy (maleje, gdy rośnie moc)."
  },
  {
   "id": "B-27",
   "sec": "B",
   "f": "Wymień cztery kroki testowania hipotez.",
   "b": "H₀ → wybór rozkładu teoretycznego → policzenie p → decyzja."
  },
  {
   "id": "B-28",
   "sec": "B",
   "f": "Czy istotny wynik to ważny wynik?",
   "b": "Nie — w ogromnej próbie istotny bywa malutki efekt bez znaczenia praktycznego."
  },
  {
   "id": "B-29",
   "sec": "B",
   "f": "Kiedy nie testujemy istotności?",
   "b": "Gdy badamy całą populację (np. wybory) i gdy porównujemy pojedyncze obiekty, a nie próby."
  },
  {
   "id": "B-30",
   "sec": "B",
   "f": "Skąd próg 0,05?",
   "b": "Fisher (1925) uznał go za wygodną granicę (mniej więcej odchylenie większe niż 2 SD); to umowa ustalana przed badaniem."
  },
  {
   "id": "B-31",
   "sec": "B",
   "f": "Co porównuje test χ²?",
   "b": "Liczebności zaobserwowane (O) z oczekiwanymi (E) przy braku związku: χ² = Σ (O − E)² : E. Dla zmiennych jakościowych."
  },
  {
   "id": "B-32",
   "sec": "B",
   "f": "Jak liczy się df w tabeli χ²?",
   "b": "df = (liczba wierszy − 1) × (liczba kolumn − 1); tabela 2 × 2 ma 1 df, 3 × 2 ma 2 df."
  },
  {
   "id": "B-33",
   "sec": "B",
   "f": "Wynik badania Darleya i Latané.",
   "b": "χ²(2) = 7,91, p < 0,02, V = 0,39 — wielkość grupy wiąże się z reagowaniem (85% reagowało, gdy myśleli, że są sami; 31% przy 4 świadkach)."
  },
  {
   "id": "B-34",
   "sec": "B",
   "f": "Wymień cztery rozkłady testów i ich związki.",
   "b": "z (normalny) → suma kwadratów z = χ² → z : √(χ²/df) = t → iloraz dwóch przeskalowanych χ² = F."
  },
  {
   "id": "B-35",
   "sec": "B",
   "f": "Czym rozkład t różni się od normalnego?",
   "b": "Ma grubsze ogony (ostrożność, bo SD szacujemy z próby); kształt zależy od df."
  },
  {
   "id": "B-36",
   "sec": "B",
   "f": "Jakie testy korzystają z rozkładu F?",
   "b": "ANOVA, ogólny test modelu regresji, test Levene’a."
  },
  {
   "id": "B-37",
   "sec": "B",
   "f": "Z czego składa się „zaklęcie statystyczne”?",
   "b": "Nazwa testu z df, wartość statystyki, p, siła efektu — np. χ²(2) = 7,91, p < 0,02, V = 0,39."
  },
  {
   "id": "B-38",
   "sec": "B",
   "f": "Testy parametryczne vs nieparametryczne.",
   "b": "Parametryczne: wymagają rozkładu (zwykle normalnego) i danych ilościowych, wyższa moc, podatne na odstające. Nieparametryczne: mniej wymagające, odporne, niższa moc."
  },
  {
   "id": "B-39",
   "sec": "B",
   "f": "Czym jest moc statystyczna?",
   "b": "Szansa, że test wykryje różnicę/związek, który naprawdę istnieje."
  },
  {
   "id": "B-40",
   "sec": "B",
   "f": "Podaj nieparametryczne zamienniki: Pearson, t niezależne, t zależne.",
   "b": "Spearman/Kendall; U Manna-Whitneya; Wilcoxon."
  },
  {
   "id": "B-41",
   "sec": "B",
   "f": "Jak działa test t?",
   "b": "Porównuje różnicę średnich (sygnał) z błędem standardowym różnicy (szum): t = (M₁ − M₂) : SE."
  },
  {
   "id": "B-42",
   "sec": "B",
   "f": "Wynik wyścigu świnek i ślimaków.",
   "b": "t(8) = −3,57, p = 0,007 — świnki (6,55 min) istotnie szybsze od ślimaków (16,61 min)."
  },
  {
   "id": "B-43",
   "sec": "B",
   "f": "Trzy rodzaje testu t.",
   "b": "Dla prób niezależnych (dwie różne grupy), dla prób zależnych (te same osoby dwa razy), dla jednej próby (grupa vs znana wartość)."
  },
  {
   "id": "B-44",
   "sec": "B",
   "f": "Założenia testu t-Studenta.",
   "b": "Normalność rozkładu, jednorodność wariancji, równoliczność grup. Naruszone → test nieparametryczny."
  },
  {
   "id": "B-45",
   "sec": "B",
   "f": "Skąd nazwa „t-Studenta”?",
   "b": "Od pseudonimu Williama Gosseta, piwowara z browaru Guinnessa (1908)."
  },
  {
   "id": "B-46",
   "sec": "B",
   "f": "Ile osób zbadano, jeśli t(111) w teście dla jednej próby?",
   "b": "112 (df = N − 1)."
  },
  {
   "id": "C-1",
   "sec": "C",
   "f": "Do czego służy ANOVA?",
   "b": "Do porównania średnich w więcej niż dwóch grupach jednym testem (analiza wariancji)."
  },
  {
   "id": "C-2",
   "sec": "C",
   "f": "Czym są czynnik i poziomy czynnika?",
   "b": "Czynnik — zmienna niezależna dzieląca na grupy (np. gatunek). Poziomy — te grupy (np. 3 gatunki)."
  },
  {
   "id": "C-3",
   "sec": "C",
   "f": "Dlaczego nie zrobić kilku testów t zamiast ANOVY?",
   "b": "Ryzyko błędu I rodzaju rośnie: 3 testy → ok. 14%, 15 par (6 grup) → ok. 54%; ANOVA trzyma 5%."
  },
  {
   "id": "C-4",
   "sec": "C",
   "f": "Co w ANOVIE jest sygnałem, a co szumem?",
   "b": "Sygnał — zróżnicowanie międzygrupowe (różnice średnich). Szum — zróżnicowanie wewnątrzgrupowe (różnice między osobami w grupie)."
  },
  {
   "id": "C-5",
   "sec": "C",
   "f": "Jak definiuje się statystykę F?",
   "b": "F = wariancja (MS) międzygrupowa : wariancja (MS) wewnątrzgrupowa."
  },
  {
   "id": "C-6",
   "sec": "C",
   "f": "Zapisz model ANOVY.",
   "b": "Y = μ + efekt grupy + ε (wynik = średnia ogólna + efekt grupy + błąd)."
  },
  {
   "id": "C-7",
   "sec": "C",
   "f": "Przykład snu 11 000 osób: co pokazuje efekt traumy?",
   "b": "F(1, 10 998) = 48,77, p < 0,001, choć różnica to ok. 10 minut — istotny nie znaczy duży."
  },
  {
   "id": "C-8",
   "sec": "C",
   "f": "Od czego zaczynać analizę danych według wykładu?",
   "b": "Od histogramu zmiennej zależnej."
  },
  {
   "id": "C-9",
   "sec": "C",
   "f": "Co mówi twierdzenie Fishera (1918) o wariancjach?",
   "b": "Jeśli dwie zmienne losowe są niezależne, wariancja ich sumy = suma ich wariancji (dlatego zróżnicowanie da się kroić na kawałki)."
  },
  {
   "id": "C-10",
   "sec": "C",
   "f": "Kto i kiedy wprowadził MSE, odchylenie standardowe i wariancję?",
   "b": "Gauss 1816 — MSE; Pearson 1894 — σ; Fisher 1918 — wariancja σ²."
  },
  {
   "id": "C-11",
   "sec": "C",
   "f": "Czym jest kowariancja?",
   "b": "Miarą współzmienności dwóch zmiennych (od −∞ do +∞); korelacja to kowariancja przeskalowana do −1…1."
  },
  {
   "id": "C-12",
   "sec": "C",
   "f": "Gdzie i kiedy Fisher stworzył ANOVĘ?",
   "b": "Na stacji doświadczalnej Rothamsted (od 1919); pierwsza nowoczesna tabela ANOVY w 1923 (z Winifred Mackenzie) — plony ziemniaków."
  },
  {
   "id": "C-13",
   "sec": "C",
   "f": "Trzy zasady eksperymentu Fishera.",
   "b": "Randomizacja, powtórzenia (replikacja), kontrola lokalna (blokowanie)."
  },
  {
   "id": "C-14",
   "sec": "C",
   "f": "Krokodyle: jaka jest średnia ogólna i SS ogółem?",
   "b": "Średnia ogólna 4,47 m; SS ogółem = 12,6."
  },
  {
   "id": "C-15",
   "sec": "C",
   "f": "Jak liczy się SS wewnątrz grup?",
   "b": "Suma kwadratów odległości każdego wyniku od średniej SWOJEJ grupy (krokodyle: 0,99)."
  },
  {
   "id": "C-16",
   "sec": "C",
   "f": "Jak liczy się SS między grupami?",
   "b": "Suma n · (średnia grupy − średnia ogólna)² (krokodyle: 11,61)."
  },
  {
   "id": "C-17",
   "sec": "C",
   "f": "Jaka zależność łączy trzy sumy kwadratów?",
   "b": "SS ogółem = SS między + SS wewnątrz (12,6 = 11,61 + 0,99)."
  },
  {
   "id": "C-18",
   "sec": "C",
   "f": "Czym są stopnie swobody?",
   "b": "Liczba wartości, które mogą się swobodnie zmieniać, gdy coś (np. średnia) jest ustalone."
  },
  {
   "id": "C-19",
   "sec": "C",
   "f": "Wzory na df w ANOVIE jednoczynnikowej.",
   "b": "Między: k − 1; wewnątrz: N − k; ogółem: N − 1 (krokodyle: 2, 6, 8)."
  },
  {
   "id": "C-20",
   "sec": "C",
   "f": "Czym jest średni kwadrat (MS)?",
   "b": "MS = SS : df — to wariancja (międzygrupowa lub wewnątrzgrupowa)."
  },
  {
   "id": "C-21",
   "sec": "C",
   "f": "Krokodyle: MS między, MS wewnątrz i F dla gatunku.",
   "b": "MS między = 5,80; MS wewnątrz = 0,17; F(2, 6) = 35,05, p < 0,001."
  },
  {
   "id": "C-22",
   "sec": "C",
   "f": "Co znaczy F ≈ 1, F < 1 i F ≫ 1?",
   "b": "≈ 1: sygnał jak szum; < 1: różnice między grupami mniejsze niż w grupach; ≫ 1: grupy różnią się bardziej, niż dałby przypadek."
  },
  {
   "id": "C-23",
   "sec": "C",
   "f": "Dlaczego dziedzina studiów krokodyli nie różnicuje długości?",
   "b": "W każdej dziedzinie jest krokodyl mały, średni i duży — średnie prawie równe, ogromny szum: F(2, 6) = 0,06, p = 0,942."
  },
  {
   "id": "C-24",
   "sec": "C",
   "f": "Który wiersz tabeli ANOVY w SPSS czytamy?",
   "b": "„Między grupami” — F i Istotność."
  },
  {
   "id": "C-25",
   "sec": "C",
   "f": "Co znaczy istotne F w ANOVIE?",
   "b": "Że co najmniej jedna para średnich się różni — ale nie mówi która (od tego post hoc)."
  },
  {
   "id": "C-26",
   "sec": "C",
   "f": "Jaka jest wartość krytyczna F dla df = 2 i 6 przy α = 0,05?",
   "b": "Ok. 5,14."
  },
  {
   "id": "C-27",
   "sec": "C",
   "f": "Wymień założenia ANOVY.",
   "b": "Zmienna zależna ilościowa, czynnik ≥ 2 poziomy, normalność (reszt) w grupach, jednorodność wariancji, (najlepiej) równoliczność, niezależność obserwacji; przy powtarzanych pomiarach — sferyczność."
  },
  {
   "id": "C-28",
   "sec": "C",
   "f": "Jak czytać wynik testu Levene’a?",
   "b": "p > 0,05 → wariancje jednorodne (dobrze); p < 0,05 → założenie złamane. W testach założeń „istotny” = zła wiadomość."
  },
  {
   "id": "C-29",
   "sec": "C",
   "f": "Levene dla krokodyli.",
   "b": "F = 4,749, p = 0,058 → wariancje jednorodne (ledwo)."
  },
  {
   "id": "C-30",
   "sec": "C",
   "f": "Co robić, gdy wariancje są niejednorodne?",
   "b": "Test Welcha zamiast zwykłego F; do porównań — Games-Howell (albo C Dunnetta, T2 Tamhane’a)."
  },
  {
   "id": "C-31",
   "sec": "C",
   "f": "Czym są testy post hoc?",
   "b": "Porównaniami każdej pary grup z poprawką na wielokrotne porównania, robionymi zwykle po istotnym F."
  },
  {
   "id": "C-32",
   "sec": "C",
   "f": "Wynik Tukeya dla krokodyli.",
   "b": "Wszystkie pary różnią się istotnie: Różańcowe > Nilowe > Karłowate (p = 0,033; < 0,001; 0,006)."
  },
  {
   "id": "C-33",
   "sec": "C",
   "f": "Czym jest cherry-picking?",
   "b": "„Zbieranie wisienek” — liczymy wiele porównań, a opisujemy tylko te istotne."
  },
  {
   "id": "C-34",
   "sec": "C",
   "f": "Testy post hoc: liberalne vs konserwatywne.",
   "b": "Liberalne (NIR, S-N-K) łatwiej znajdują różnice; konserwatywne (Bonferroni, Tukey, Scheffé) są ostrożniejsze. Scheffé najbardziej konserwatywny."
  },
  {
   "id": "C-35",
   "sec": "C",
   "f": "Bonferroni czy Tukey?",
   "b": "Bonferroni — dobry przy małej liczbie porównań (α dzielone przez liczbę porównań); Tukey — większa moc przy wielu grupach."
  },
  {
   "id": "C-36",
   "sec": "C",
   "f": "Który post hoc przy nierównych grupach i jednorodnych wariancjach?",
   "b": "Gabriel albo GT2 Hochberga."
  },
  {
   "id": "C-37",
   "sec": "C",
   "f": "Trzy rodzaje miar wielkości efektu.",
   "b": "Miary różnic (d Cohena), miary związku (r Pearsona), miary wyjaśnionej wariancji (R², η²)."
  },
  {
   "id": "C-38",
   "sec": "C",
   "f": "Policz d: średnie 105 i 100, SD = 10.",
   "b": "d = 5 : 10 = 0,5 (pół odchylenia standardowego)."
  },
  {
   "id": "C-39",
   "sec": "C",
   "f": "Jak liczy się η² i ile wynosi dla gatunku krokodyli?",
   "b": "η² = SS między : SS ogółem = 11,61 : 12,60 = 0,92 (92%)."
  },
  {
   "id": "C-40",
   "sec": "C",
   "f": "Progi η² według wykładu.",
   "b": "0,01–0,06 niewielki; 0,06–0,15 średni; 0,15 i więcej duży."
  },
  {
   "id": "C-41",
   "sec": "C",
   "f": "Dlaczego obok p podajemy siłę efektu?",
   "b": "Bo p zależy też od liczby badanych: ten sam słaby efekt (η² = 0,02) przy 900 osobach jest istotny, przy 9 nie."
  },
  {
   "id": "C-42",
   "sec": "C",
   "f": "Zapisz wynik ANOVY dla gatunku krokodyli w APA.",
   "b": "F(2, 6) = 35,05, p < 0,001, η² = 0,92."
  },
  {
   "id": "C-43",
   "sec": "C",
   "f": "Ścieżka ANOVY jednoczynnikowej w SPSS.",
   "b": "Analiza → Porównaj średnie i proporcje → Jednoczynnikowa ANOVA; Opcje: opisowe, test jednorodności, wykres średnich; Post hoc: Tukey/Bonferroni (Games-Howell przy niejednorodnych)."
  },
  {
   "id": "C-44",
   "sec": "C",
   "f": "Kolejność czytania wydruku ANOVY.",
   "b": "Opisowe (M, SD) → Levene → ANOVA (F, p) → post hoc → wykres średnich."
  },
  {
   "id": "D-1",
   "sec": "D",
   "f": "Ile komórek ma plan 2 × 3?",
   "b": "6 (poziomy A × poziomy B)."
  },
  {
   "id": "D-2",
   "sec": "D",
   "f": "Jakie dwie przewagi ma jedna dwuczynnikowa ANOVA nad dwiema jednoczynnikowymi?",
   "b": "Widzi interakcję i ma mniej szumu (z błędu odejmuje to, co wyjaśnia drugi czynnik)."
  },
  {
   "id": "D-3",
   "sec": "D",
   "f": "Wymień cztery rodzaje planów eksperymentalnych.",
   "b": "Jednoczynnikowy, czynnikowy międzygrupowy, czynnikowy wewnątrzgrupowy (powtarzane pomiary), mieszany."
  },
  {
   "id": "D-4",
   "sec": "D",
   "f": "Plan międzygrupowy vs wewnątrzgrupowy.",
   "b": "Międzygrupowy — różni ludzie w różnych warunkach. Wewnątrzgrupowy — ci sami ludzie we wszystkich warunkach."
  },
  {
   "id": "D-5",
   "sec": "D",
   "f": "Ile efektów daje ANOVA z 3 czynnikami?",
   "b": "3 efekty główne, 3 interakcje dwuczynnikowe i 1 trójczynnikowa."
  },
  {
   "id": "D-6",
   "sec": "D",
   "f": "Jakie trzy wyniki F daje dwuczynnikowa ANOVA?",
   "b": "Efekt główny A, efekt główny B i interakcję A × B."
  },
  {
   "id": "D-7",
   "sec": "D",
   "f": "Czym jest efekt główny?",
   "b": "Wpływ jednego czynnika uśredniony po poziomach drugiego — porównujemy średnie brzegowe."
  },
  {
   "id": "D-8",
   "sec": "D",
   "f": "Czym jest interakcja?",
   "b": "Sytuacją, gdy efekt jednego czynnika zależy od poziomu drugiego („to zależy”)."
  },
  {
   "id": "D-9",
   "sec": "D",
   "f": "Kawa × sen: jaki jest efekt kawy u wyspanych i niewyspanych?",
   "b": "Wyspani +1 pkt (16 → 17), niewyspani +6 pkt (9 → 15). Interakcja F(1, 16) = 8,62, p = 0,010."
  },
  {
   "id": "D-10",
   "sec": "D",
   "f": "Dlaczego interakcję nazywa się „różnicą różnic”?",
   "b": "Bo to różnica efektów jednego czynnika na poziomach drugiego (6 − 1 = 5); bez interakcji byłoby 0."
  },
  {
   "id": "D-11",
   "sec": "D",
   "f": "Jak rozpoznać interakcję na wykresie?",
   "b": "Linie nierównoległe (zbiegają się, rozchodzą, krzyżują). Równoległe = brak interakcji. Decyduje jednak F i p."
  },
  {
   "id": "D-12",
   "sec": "D",
   "f": "Co pokazało badanie nurków (Godden i Baddeley, 1975)?",
   "b": "Pamięć zależną od kontekstu: lepiej pamiętali tam, gdzie się uczyli; efekty główne nieistotne, interakcja F(1, 12) = 22,00, p < 0,001."
  },
  {
   "id": "D-13",
   "sec": "D",
   "f": "Zapisz model dwuczynnikowej ANOVY.",
   "b": "y = μ + α + β + (αβ) + ε — średnia + efekt A + efekt B + interakcja + błąd."
  },
  {
   "id": "D-14",
   "sec": "D",
   "f": "Interakcja porządkowa vs krzyżowa.",
   "b": "Porządkowa — linie nie przecinają się w badanym zakresie. Krzyżowa — przecinają się wewnątrz zakresu."
  },
  {
   "id": "D-15",
   "sec": "D",
   "f": "Czym jest interakcja czysta?",
   "b": "Efekty główne się znoszą, a wpływ jednego czynnika całkowicie się odwraca (jak u nurków)."
  },
  {
   "id": "D-16",
   "sec": "D",
   "f": "Czym jest interakcja trójczynnikowa?",
   "b": "Interakcja dwóch czynników zależy od trzeciego."
  },
  {
   "id": "D-17",
   "sec": "D",
   "f": "Na co dzieli się SS w ANOVIE dwuczynnikowej?",
   "b": "SS ogółem = SS A + SS B + SS interakcji + SS błędu (kawa: 251,75 = 101,25 + 61,25 + 31,25 + 58)."
  },
  {
   "id": "D-18",
   "sec": "D",
   "f": "Jak liczy się df interakcji i df błędu?",
   "b": "df interakcji = df A × df B; df błędu = N − liczba komórek."
  },
  {
   "id": "D-19",
   "sec": "D",
   "f": "Plan 3 × 3, N = 90. Ile wynosi df błędu i df interakcji?",
   "b": "df błędu = 90 − 9 = 81; df interakcji = 2 × 2 = 4."
  },
  {
   "id": "D-20",
   "sec": "D",
   "f": "Co jest mianownikiem każdego F w dwuczynnikowej ANOVIE?",
   "b": "MS błędu (np. 3,625 w przykładzie z kawą, 3,956 u krokodyli)."
  },
  {
   "id": "D-21",
   "sec": "D",
   "f": "Jak nazywa się tabela dwuczynnikowej ANOVY w SPSS i które wiersze czytać?",
   "b": "„Testy efektów międzyobiektowych”; czytamy wiersze czynników i ich interakcji (A, B, A * B), Błąd jako mianownik."
  },
  {
   "id": "D-22",
   "sec": "D",
   "f": "Jak liczy się cząstkowe eta kwadrat?",
   "b": "η²p = SS efektu : (SS efektu + SS błędu)."
  },
  {
   "id": "D-23",
   "sec": "D",
   "f": "Czym η² różni się od η²p?",
   "b": "η² dzieli przez SS ogółem; η²p pomija pozostałe efekty, więc jest większe, a wartości dla efektów nie sumują się do 1."
  },
  {
   "id": "D-24",
   "sec": "D",
   "f": "Kawa: SS = 61,25, SS błędu = 58. Policz η²p.",
   "b": "61,25 : 119,25 ≈ 0,51."
  },
  {
   "id": "D-25",
   "sec": "D",
   "f": "Co robimy, gdy interakcja jest istotna?",
   "b": "Rozbieramy ją: najpierw efekty główne proste (F na każdym poziomie drugiego czynnika), potem efekty proste (pary)."
  },
  {
   "id": "D-26",
   "sec": "D",
   "f": "Efekt główny prosty vs efekt prosty.",
   "b": "Główny prosty — test F dla całego czynnika na jednym poziomie drugiego. Prosty — porównanie jednej pary grup na tym poziomie (jak post hoc)."
  },
  {
   "id": "D-27",
   "sec": "D",
   "f": "Krokodyle 3 × 3: wyniki jeziora, terapii i interakcji.",
   "b": "Jezioro F(2, 81) = 217,99; terapia F(2, 81) = 20,84; interakcja F(4, 81) = 5,36; wszystkie p < 0,001."
  },
  {
   "id": "D-28",
   "sec": "D",
   "f": "Krokodyle: w którym jeziorze rodzaj pomocy nie ma znaczenia?",
   "b": "W Turkanie: F(2, 81) = 0,54, p = 0,584 (w Kariba i Tondano ma znaczenie)."
  },
  {
   "id": "D-29",
   "sec": "D",
   "f": "Krokodyle w Tondano: wynik efektów prostych.",
   "b": "Psychoterapeuci < psycholodzy < brak pomocy — każda różnica istotna."
  },
  {
   "id": "D-30",
   "sec": "D",
   "f": "Krokodyle w Kariba: wynik efektów prostych.",
   "b": "Każda pomoc obniża depresję, psychoterapeuci i psycholodzy nie różnią się (p = 0,178)."
  },
  {
   "id": "D-31",
   "sec": "D",
   "f": "Ile procent zróżnicowania depresji krokodyli wyjaśnia cały model?",
   "b": "R² = 0,858, czyli ok. 86%."
  },
  {
   "id": "D-32",
   "sec": "D",
   "f": "Ścieżka dwuczynnikowej ANOVY w SPSS.",
   "b": "Analiza → Ogólny model liniowy → Jednej zmiennej; czynniki stałe; Średnie EM (porównaj efekty główne + proste efekty główne); Opcje (opisowe, wielkość efektu, Levene); Wykresy."
  },
  {
   "id": "D-33",
   "sec": "D",
   "f": "W jakiej tabeli SPSS są efekty główne proste, a w jakiej proste?",
   "b": "Efekty główne proste — „Testy jednej zmiennej”; efekty proste — „Porównania parami”."
  },
  {
   "id": "D-34",
   "sec": "D",
   "f": "Jaką poprawkę wybrać w porównaniach parami w Średnich EM?",
   "b": "Bonferroniego (domyślnie jest LSD — bez poprawki)."
  },
  {
   "id": "D-35",
   "sec": "D",
   "f": "Co pokazują słupki błędu (95% CI) na wykresie?",
   "b": "Zakres, w którym z dużą pewnością leży średnia populacji; CI = M ± t × SD : √n. Słupki się nie stykają → różnica prawie na pewno istotna (ale decyduje test)."
  },
  {
   "id": "D-36",
   "sec": "D",
   "f": "Kolejność raportu dwuczynnikowej ANOVY.",
   "b": "Próba → hipotezy i analiza → efekty główne → interakcja → efekty główne proste → efekty proste."
  },
  {
   "id": "D-37",
   "sec": "D",
   "f": "Jak opisywać istotną interakcję według wykładu?",
   "b": "Najpierw, krótkim zdaniem bez żargonu — o tym, co robili i jak oceniali ludzie, a nie o „czynnikach” i „poziomach”."
  },
  {
   "id": "D-38",
   "sec": "D",
   "f": "Małpy i banany (2 × 3, N = 120): df efektów.",
   "b": "Gatunek F(2, 114), banany F(1, 114), interakcja F(2, 114) — df błędu = 120 − 6 = 114."
  },
  {
   "id": "D-39",
   "sec": "D",
   "f": "Małpy: czy jedzenie Chiquity wiązało się z niższym IQ?",
   "b": "Tak, u bonobo i szympansów; nie u pawianów (p = 0,166). Jedzące M = 98,92, niejedzące M = 111,23."
  },
  {
   "id": "E-1",
   "sec": "E",
   "f": "Do czego służy regresja liniowa?",
   "b": "Do przewidywania wartości Y z jednej lub wielu zmiennych X i podania na to wzoru."
  },
  {
   "id": "E-2",
   "sec": "E",
   "f": "Jak nazywa się Y i X w regresji?",
   "b": "Y — zmienna zależna, objaśniana. X — predyktor, zmienna niezależna, objaśniająca."
  },
  {
   "id": "E-3",
   "sec": "E",
   "f": "Czym regresja różni się od korelacji?",
   "b": "Korelacja mówi tylko, czy zmienne idą w parze; regresja daje wzór do przewidywania i pozwala użyć wielu predyktorów."
  },
  {
   "id": "E-4",
   "sec": "E",
   "f": "Zapisz wzór regresji prostej.",
   "b": "Y = B × X + c."
  },
  {
   "id": "E-5",
   "sec": "E",
   "f": "Co oznacza B?",
   "b": "Nachylenie — o ile zmienia się Y, gdy X rośnie o 1 jednostkę (B > 0 w górę, B < 0 w dół, B = 0 brak przewidywania)."
  },
  {
   "id": "E-6",
   "sec": "E",
   "f": "Co oznacza c (stała)?",
   "b": "Wartość Y, gdy X = 0 — miejsce przecięcia osi Y; często bez sensu życiowego."
  },
  {
   "id": "E-7",
   "sec": "E",
   "f": "Surykatki: wzór regresji wagi od wzrostu.",
   "b": "waga = 0,062 × wzrost − 0,49 (każdy cm to ok. 62 g)."
  },
  {
   "id": "E-8",
   "sec": "E",
   "f": "Ile według modelu waży surykatka o wzroście 50 cm?",
   "b": "0,062 × 50 − 0,49 = 2,61 kg."
  },
  {
   "id": "E-9",
   "sec": "E",
   "f": "Czym jest reszta?",
   "b": "Prawdziwa wartość Y minus wartość przewidziana przez model."
  },
  {
   "id": "E-10",
   "sec": "E",
   "f": "Na czym polega metoda najmniejszych kwadratów (MNK)?",
   "b": "Wybiera prostą, dla której suma kwadratów reszt jest najmniejsza."
  },
  {
   "id": "E-11",
   "sec": "E",
   "f": "Jak dzieli się zróżnicowanie w regresji?",
   "b": "SS ogółem = SS regresji (wyjaśnione) + SS reszt (niewyjaśnione); surykatki: 4,405 = 4,008 + 0,396."
  },
  {
   "id": "E-12",
   "sec": "E",
   "f": "Jak liczy się R² i co znaczy?",
   "b": "R² = SS regresji : SS ogółem — część wariancji Y wyjaśniona przez model (surykatki: 0,91 = 91%)."
  },
  {
   "id": "E-13",
   "sec": "E",
   "f": "Czym jest R przy jednym predyktorze?",
   "b": "R = |r| — korelacja między prawdziwymi a przewidzianymi Y (surykatki: 0,954)."
  },
  {
   "id": "E-14",
   "sec": "E",
   "f": "Po co skorygowane R²?",
   "b": "Zwykłe R² rośnie po dodaniu każdego predyktora; skorygowane karze za liczbę predyktorów (względem liczby obserwacji)."
  },
  {
   "id": "E-15",
   "sec": "E",
   "f": "Kiedy patrzymy na R², a kiedy na skorygowane R²?",
   "b": "R² — regresja prosta (1 predyktor); skorygowane R² — regresja wielokrotna."
  },
  {
   "id": "E-16",
   "sec": "E",
   "f": "Co to jest błąd standardowy oszacowania?",
   "b": "Typowa wielkość reszty, √(MS reszt) — o ile model zwykle się myli (surykatki: 0,26 kg)."
  },
  {
   "id": "E-17",
   "sec": "E",
   "f": "Co sprawdza tabela ANOVA w regresji?",
   "b": "Czy model przewiduje lepiej niż sama średnia; F = MS regresji : MS reszt (surykatki F(1, 6) = 60,68, p < 0,001)."
  },
  {
   "id": "E-18",
   "sec": "E",
   "f": "df w tabeli ANOVA regresji.",
   "b": "df regresji = liczba predyktorów (k); df reszty = n − k − 1."
  },
  {
   "id": "E-19",
   "sec": "E",
   "f": "Tabela ANOVA w regresji: p = 0,34. Co dalej?",
   "b": "Nic — model nie jest lepszy od średniej, więc nie interpretujemy współczynników."
  },
  {
   "id": "E-20",
   "sec": "E",
   "f": "Co jest w tabeli „Współczynniki”?",
   "b": "B (niestandaryzowane) i ich błąd standardowy, Beta (β), t i istotność dla stałej i każdego predyktora."
  },
  {
   "id": "E-21",
   "sec": "E",
   "f": "Czym jest β (Beta)?",
   "b": "Współczynnik standaryzowany: o ile SD zmienia się Y, gdy X rośnie o 1 SD; służy do porównywania siły predyktorów (przy jednym predyktorze β = r)."
  },
  {
   "id": "E-22",
   "sec": "E",
   "f": "Jak liczy się t dla predyktora i co sprawdza?",
   "b": "t = B : SE(B); sprawdza, czy B istotnie różni się od 0."
  },
  {
   "id": "E-23",
   "sec": "E",
   "f": "Dwa predyktory: β = 0,50 i β = −0,20. Który silniejszy?",
   "b": "Pierwszy (0,50); drugi słabszy i ujemny."
  },
  {
   "id": "E-24",
   "sec": "E",
   "f": "Czym jest regresja wielokrotna?",
   "b": "Regresją z co najmniej dwoma predyktorami; każdy ma swoje B, interpretowane przy stałym poziomie pozostałych."
  },
  {
   "id": "E-25",
   "sec": "E",
   "f": "Surykatki: wzór z wzrostem i kilometrami.",
   "b": "waga = 0,054 × wzrost − 0,031 × km + 0,51; wzrost β = 0,83, km β = −0,27 (p = 0,032)."
  },
  {
   "id": "E-26",
   "sec": "E",
   "f": "Co pokazuje „Zmiana R-kwadrat” w regresji hierarchicznej?",
   "b": "O ile wzrosło R² po dodaniu bloku predyktorów i czy ten przyrost jest istotny (surykatki: +0,057, F(1, 5) = 8,61, p = 0,032)."
  },
  {
   "id": "E-27",
   "sec": "E",
   "f": "Jak w SPSS zbudować dwa modele (hierarchicznie)?",
   "b": "Analiza → Regresja → Liniowa; Blok 1 — pierwszy predyktor, „Następna”, Blok 2 — kolejny; Statystyki → ☑ Zmiana R-kwadrat."
  },
  {
   "id": "E-28",
   "sec": "E",
   "f": "Trzy kroki czytania wyników regresji.",
   "b": "ANOVA (czy model działa) → Model – podsumowanie (R² / skorygowane R²) → Współczynniki (które predyktory, kierunek, siła)."
  },
  {
   "id": "E-29",
   "sec": "E",
   "f": "Czy interpretujemy nieistotne predyktory?",
   "b": "Nie — piszemy tylko, że nie wykazano związku."
  },
  {
   "id": "E-30",
   "sec": "E",
   "f": "Z czego składa się opis regresji?",
   "b": "Jaka analiza i zmienne → dopasowanie F(k, n − k − 1), p → % wariancji (skor. R²) → β i p każdego predyktora z kierunkiem."
  },
  {
   "id": "E-31",
   "sec": "E",
   "f": "Wymień sześć metod wprowadzania predyktorów.",
   "b": "Wprowadzania, hierarchiczna, selekcji postępującej, krokowa, eliminacji wstecznej, usuwania."
  },
  {
   "id": "E-32",
   "sec": "E",
   "f": "Metoda krokowa vs postępująca.",
   "b": "Postępująca tylko dodaje istotne predyktory; krokowa dodaje, ale może też usuwać te, które straciły istotność."
  },
  {
   "id": "E-33",
   "sec": "E",
   "f": "Na czym polega eliminacja wsteczna?",
   "b": "Start ze wszystkimi predyktorami; w każdym kroku usuwa się ten z największym p (> 0,05), aż zostaną istotne."
  },
  {
   "id": "E-34",
   "sec": "E",
   "f": "Czy R² może wzrosnąć po usunięciu predyktora?",
   "b": "Nie — może tylko spaść albo zostać; skorygowane R² może wzrosnąć."
  },
  {
   "id": "E-35",
   "sec": "E",
   "f": "Którą metodę wybrać do testowania hipotez?",
   "b": "Wprowadzania (jeden model) albo hierarchiczną (porównanie modeli); automatyczne kierują się tylko p, nie teorią."
  },
  {
   "id": "E-36",
   "sec": "E",
   "f": "Regresja, ANOVA, korelacja — czym się różnią?",
   "b": "Korelacja: czy X i Y idą w parze (r). Regresja: przewidywanie Y z predyktorów (R², B, β). ANOVA: różnice średnich między grupami (F, η²). Regresja i ANOVA to ten sam model liniowy."
  },
  {
   "id": "F-1",
   "sec": "F",
   "f": "Dwie zmienne ilościowe — czy idą w parze? Jaki test?",
   "b": "Korelacja Pearsona (rozkład ≈ normalny) albo Spearmana / Kendalla."
  },
  {
   "id": "F-2",
   "sec": "F",
   "f": "Dwie zmienne jakościowe — czy są powiązane? Jaki test?",
   "b": "Test chi-kwadrat (χ²)."
  },
  {
   "id": "F-3",
   "sec": "F",
   "f": "Porównujesz dwie grupy pod względem średniej. Jaki test?",
   "b": "Test t (albo U Manna-Whitneya / Wilcoxon, gdy założenia złamane)."
  },
  {
   "id": "F-4",
   "sec": "F",
   "f": "Trzy lub więcej grup, jeden czynnik. Jaki test?",
   "b": "ANOVA jednoczynnikowa + post hoc, η²."
  },
  {
   "id": "F-5",
   "sec": "F",
   "f": "Dwa czynniki i pytanie o interakcję. Jaki test?",
   "b": "ANOVA dwuczynnikowa + efekty proste, η²p."
  },
  {
   "id": "F-6",
   "sec": "F",
   "f": "Przewidujesz wynik ilościowy z kilku zmiennych. Jaki test?",
   "b": "Regresja liniowa wielokrotna (R², β)."
  },
  {
   "id": "F-7",
   "sec": "F",
   "f": "Te same osoby przed i po treningu. Jaki test?",
   "b": "Test t dla prób zależnych (nieparametrycznie: Wilcoxon)."
  },
  {
   "id": "F-8",
   "sec": "F",
   "f": "Co oznaczają N, n i k?",
   "b": "N — wszyscy badani; n — liczba w grupie; k — liczba grup (w regresji: liczba predyktorów)."
  },
  {
   "id": "F-9",
   "sec": "F",
   "f": "Co oznaczają μ i σ?",
   "b": "Średnią i odchylenie standardowe w populacji (parametry rozkładu normalnego)."
  },
  {
   "id": "F-10",
   "sec": "F",
   "f": "Co oznaczają d, g i V?",
   "b": "d Cohena, g Hedgesa (d z poprawką na małe próby), V Cramera — miary siły efektu."
  },
  {
   "id": "F-11",
   "sec": "F",
   "f": "Co to jest ΔR²?",
   "b": "Zmiana R-kwadrat po dodaniu predyktorów (regresja hierarchiczna)."
  },
  {
   "id": "F-12",
   "sec": "F",
   "f": "Co oznacza ε w modelu wyniku?",
   "b": "Błąd (składnik losowy)."
  }
 ]
};
