# Pandemonium: Old World

Aplikacja: https://pandemoniumwargames.github.io/OldWorld/

Army builder do Warhammer: The Old World na telefon. Osobny projekt, z układem ekranów znanym z Pandemonium Buildera (Horus Heresy).

- `index.html`, `styl.css`, `app.js`: ekrany. Palety to zestawy zmiennych na górze `styl.css`.
- `model.js`: listy, punkty, limity, walidacja i komunikaty po polsku. Nie dotyka ekranu.
- `silnik.js`, `dane/`, `czcionki.css`, `sw.js`: tworzy je `npm run buduj`. Nie edytuj ręcznie.
- `zrodla/owb/`: kopia potrzebnych plików Old World Buildera 2.8.0 (stan z 29.12.2026). Aktualizacja danych: podmień pliki i uruchom `npm run buduj`.
- `testy/`: `npm test`, a przejście przez ekrany to `node testy/zrzuty.cjs <katalog>` (wymaga Playwright).

Zapis listy ma kształt zapisu Old World Buildera, więc aplikacja wczytuje jego pliki.

## Licencje

Dane i kod sprawdzania zasad: [Old World Builder](https://github.com/nthiebes/old-world-builder), © nthiebes i współautorzy, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Zmiany: wybrane moduły złączone w jeden plik, dane bez tłumaczeń, własne komunikaty i dodatkowe kontrole. Herby są własne. Kroje Grenze Gotisch i Alegreya Sans: SIL OFL, patrz `czcionki/LICENCJE.txt`.

Nieoficjalna, niekomercyjna aplikacja fanowska. Nie jest powiązana z Games Workshop ani przez tę firmę zatwierdzona. Nazwy i znaki towarowe należą do ich właścicieli.

## Wersja 0.2.0

- Opisy: `zrodla/opisy/*.txt`, jedna linia na opis (`#klucz tekst`). Klucz to końcówka adresu z tow.whfb.app, a grupę wyznacza nazwa pliku; w `inne.txt` klucze są pełne. Teksty są pisane własnymi słowami, bez kopiowania podręcznika. Liczby profili broni i czarów: `zrodla/profile.json`.
- `npm run buduj` składa z tego `teksty/opisy.json`. `node zrodla/pokrycie.mjs` pokazuje, czego brakuje.
- Bitwa i Ściąga: `bitwa.js`, dane w `teksty/scenariusze.json` i `teksty/sciaga.json` (od 0.3.0: `tura` to 16 podfaz przewodnika, `czary` mówi, kiedy rzuca się dany typ, `slownik` to nazwy po polsku).
- Armie z fanowskiego pakietu Renegade: opis wersji podstawowej z ostrzeżeniem albo sam odnośnik.
- Domyślna paleta: Nocna twierdza.
- Liczenie punktów (od 0.4.0): ekran `licz` w `bitwa.js`, 6 kroków. Koszt oddziałów bierze z zapisanych list, a oddziały spoza list wpisuje się ręcznie.
- Czary przed bitwą (od 0.5.0): `czary.js`. Zasady losowania z Rulebook str. 106 i wyjątki od przedmiotów i armii; testy w `testy/czary.test.mjs`. Wynik zapisany w liście jako `u.czary`.
- Wymiana list (od 0.6.0): `wymiana.js` pakuje listę do kodu w linku (`#w…`, do 128 znaków, tyle przepuszcza strona artefaktu), `qr.js` rysuje i czyta kody QR (budowany z `zrodla/qr-wejscie.js`). Kod zapisuje pozycje w `dane/`, więc po zmianie danych stare linki przestają działać; chroni przed tym suma kontrolna. Zmieniając format, podnieś `WER`. Lista przeciwnika ma `wrog:1`. Testy w `testy/wymiana.test.mjs`.
- Strona (od 0.7.0): GitHub Pages z gałęzi `main`, katalog główny. `.nojekyll` wyłącza przetwarzanie plików. Przed wgraniem uruchom `npm run buduj`, bo `sw.js` dostaje wtedy nową wersję pamięci i telefony pobiorą zmiany.
- Lista zmian (od 0.8.0): `teksty/zmiany.json`, najnowsza wersja na górze. Stąd bierze się numer w tytule, więc ma się zgadzać z `package.json`.

## Wersja angielska

Ekrany powstają po polsku. Po przełączeniu na EN moduł `jezyk.js` podmienia napisy ze słownika `zrodla/en/*.txt` (polski ⇒ angielski), a opisy zasad biorą się z `zrodla/opisy-en/*.txt` (te same klucze co w `zrodla/opisy`). Nowy polski napis trzeba dopisać do słownika. Testy sprawdzają komplet opisów i zgodność liczb, a `JEZ=en node testy/zrzuty.cjs <katalog>` wypisuje polskie napisy, które zostały na ekranach.

## Grafiki armii

`python3 zrodla/grafika.py obraz.jpg id-armii` zmniejsza obraz i zapisuje go w `grafiki/`. Budowa sama dopisuje go do spisu i do plików działających bez internetu. Armia bez obrazu ma baner z własnym godłem.
