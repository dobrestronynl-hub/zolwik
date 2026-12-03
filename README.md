# Żółwik – wizualizacja strony firmy przeprowadzkowej

## Uruchomienie
Wgraj zawartość katalogu (nie sam katalog) do repozytorium `zolwik`, gałąź `main`. W GitHub Settings → Pages wybierz Deploy from a branch → main → / (root) → Save. Strona jest statyczna i używa ścieżek względnych; nie potrzebuje npm ani serwera aplikacji. Lokalnie otwórz `index.html` lub uruchom `python -m http.server 8000`.

## Status i zakres
Demo, 14 statycznych stron (home, 5 usług, 8 miast). Oryginalne logo klienta, autorska wektorowa ilustracja, responsywny układ, dwustopniowy formularz bez transmisji danych. Zakres usług proponowany, niezweryfikowany; numer i e-mail demonstracyjne. Bez fałszywych opinii, liczb, cennika, adresów i gwarancji. Celowo meta robots noindex, nofollow na wszystkich stronach, aby fikcyjna wizualizacja nie trafiła do wyszukiwarki.

## Mapa fraz (hipotezy, nie pomiar wolumenu)
| URL | Frazy główne i powiązane |
|---|---|
| / | przeprowadzki Śląsk, firma przeprowadzkowa Śląsk, przeprowadzki cała Polska, transport mebli Śląsk |
| /uslugi/przeprowadzki-mieszkan-i-domow/ | przeprowadzki mieszkań, przeprowadzki domów, przeprowadzka mieszkania Śląsk |
| /uslugi/przeprowadzki-biur-i-firm/ | przeprowadzki firm Śląsk, przeprowadzki biur, transport wyposażenia biurowego |
| /uslugi/transport-mebli/ | transport mebli Śląsk, przewóz mebli, transport AGD |
| /uslugi/pakowanie-i-zabezpieczanie/ | pakowanie przeprowadzki, zabezpieczanie mebli, pomoc przy przeprowadzce |
| /uslugi/przeprowadzki-krajowe/ | przeprowadzki krajowe, przeprowadzki cała Polska, transport mebli między miastami |
| /przeprowadzki/katowice/ | przeprowadzki Katowice, firma przeprowadzkowa Katowice, transport mebli Katowice |
| /przeprowadzki/gliwice/ | przeprowadzki Gliwice, firma przeprowadzkowa Gliwice, transport mebli Gliwice |
| /przeprowadzki/sosnowiec/ | przeprowadzki Sosnowiec, firma przeprowadzkowa Sosnowiec, transport mebli Sosnowiec |
| /przeprowadzki/tychy/ | przeprowadzki Tychy, firma przeprowadzkowa Tychy, transport mebli Tychy |
| /przeprowadzki/zabrze/ | przeprowadzki Zabrze, firma przeprowadzkowa Zabrze, transport mebli Zabrze |
| /przeprowadzki/chorzow/ | przeprowadzki Chorzów, firma przeprowadzkowa Chorzów, transport mebli Chorzów |
| /przeprowadzki/rybnik/ | przeprowadzki Rybnik, firma przeprowadzkowa Rybnik, transport mebli Rybnik |
| /przeprowadzki/bielsko-biala/ | przeprowadzki Bielsko-Biała, firma przeprowadzkowa Bielsko-Biała, transport mebli Bielsko-Biała |

## Prompt projektowy, zastosowany przy makiecie
Zaprojektuj stronę firmy Żółwik jak niezależne studio brandingu, nie jak uniwersalny generator landing page. Zbuduj własny język wizualny z logo: granat jako kolor typografii, pomarańcz jako akcent, zieleń jako detal. Zamiast typowego gradientowego hero i szeregu identycznych kart zaprojektuj asymetryczny układ edytorialowy, autorską scenę transportową, prostą linię trasy i listę usług z mocną typografią. Nie stosuj glassmorphism, gigantycznych zaokrągleń, stockowych zdjęć, przypadkowych ikonek, nieudokumentowanych statystyk, sztucznych recenzji ani marketingowych superlatyw. Animacje wolne, oszczędne, z prefers-reduced-motion. Najpierw dostępność, telefon, czytelność, wydajność i kontakt. Projekt ma wyglądać na wykonany dla konkretnego przedsiębiorcy, nie być powielanym szablonem. Pisz naturalnie po polsku, z intencją wyszukiwania i konkretną informacją przydatną klientowi. Wykorzystaj odrębne podstrony dla prawdziwych usług i lokalizacji, bez upychania słów kluczowych, fałszywych adresów ani duplikowania treści.

## Przed produkcją
1. Potwierdź dokładny zakres usług, miasta, nazwę firmy, prawdziwy kontakt, dane rejestrowe, ceny i zasady wyceny. Usuń lub połącz strony lokalne bez realnego zakresu i uzupełnij pozostałe o zweryfikowane realizacje, konkretne lokalne informacje i zdjęcia. Nie twórz stron doorway.
2. Wybierz domenę, ustaw prawidłowe absolutne canonical i og:url, wygeneruj sitemap.xml z rzeczywistymi URL i skonfiguruj robots.txt. Usuń `noindex, nofollow` dopiero w finalnej, zatwierdzonej wersji; sprawdź indeksowalność. Demo nie zawiera fikcyjnych danych schema.org. Dodaj zgodny z faktami JSON-LD Organization/MovingCompany/Service, areaServed oraz BreadcrumbList; nie podawaj fałszywego adresu. Zweryfikuj typy i wymagania Google.
3. Podłącz rzeczywisty formularz (backend, walidacja serwerowa, antyspam), politykę prywatności i odpowiednie informacje o przetwarzaniu danych. Wprowadź prawdziwy telefon z linkiem tel: i działający e-mail. Formularz demonstracyjny nie gromadzi danych kontaktowych.
4. Zbadaj popyt na frazy i konkurencję w Keyword Planner / Search Console; sprawdź Google Business Profile i lokalne sygnały, szybkość po wdrożeniu, Core Web Vitals, mobile i dostępność. Nie obiecuj pozycji.
5. Dokumentacja: https://developers.google.com/search/docs/essentials ; https://developers.google.com/search/docs/essentials/spam-policies ; https://developers.google.com/search/docs/appearance/structured-data/local-business

## Aktualizacja języka marki
Wersja 2: autorskie nagłówki i copywriting strony głównej, w tym „Ty zmieniasz adres. My dźwigamy resztę.”, „Żółwik? Tylko z nazwy.” i „Śląsk to nasz dom. Polska to nasza trasa.”. Zachowano frazy SEO w tytułach stron, nagłówkach usług i treści, a w podstronach usług dodano charakterystyczne wprowadzenia.


## Wersja 3
Podmieniono logo na zaakceptowany przez klienta geometryczny znak z żółwiem i domem. Aktualizacja obejmuje wszystkie podstrony, stopki, favicon i ilustrację pojazdu.


## Wersja 4 – preloader
Na stronie głównej dodano animowany, płaski znak żółwia w SVG: początkowo widać jedynie pomarańczowo-granatową skorupę, po czym wysuwa się głowa. Ekran płynnie znika po ok. 2,15 s. Bez zewnętrznych bibliotek, bez blokowania pobierania treści. Pomijany przy wejściu przez kotwicę, w trybie ograniczonego ruchu oraz przy powrocie z pamięci przeglądarki; można go pominąć kliknięciem lub klawiaturą. Podstrony nie mają dodatkowej animacji wejściowej.


## Wersja 5 – film i motion design
Własny 12-sekundowy film animowany (MP4/H.264, 720 × 484, 24 kl./s, bez audio, ok. 404 kB), renderowany z autorskiej sceny SVG z zatwierdzonym logo. Film jest lokalny, ma własny statyczny poster SVG, odtwarza się po preloaderze i zatrzymuje poza ekranem. Sterowanie odtwarzaniem jest dostępne z klawiatury; przy preferencji ograniczonego ruchu lub oszczędzania danych pozostaje statyczny do ręcznego uruchomienia. Źródło animacji znajduje się w `assets/hero-motion.svg`. Dodatkowe animacje przewijania działają przez IntersectionObserver na stronie głównej i podstronach, bez bibliotek zewnętrznych. Logo stopki ma zachowaną naturalną proporcję na wszystkich szerokościach. Zakres SEO, formularz i treść pozostały bez zmian.

## Wersja 6 – czysty film i indywidualne ikony
Przerenderowano film MP4 bez podpisów wewnątrz klatek (pozostawiono znak marki na samochodzie i graficzny przebieg trasy). Usunięto podpis pod filmem; odtwarzanie obsługuje dyskretny przycisk z ikoną i dostępną nazwą. Zamiast uniwersalnych strzałek wprowadzono ikony kalkulatora, mapy, pinezki, listy kontrolnej, kalendarza i potwierdzenia, zależnie od funkcji. W listach usług pozostawiono wyłącznie dedykowane ikony branżowe. Zmiany dotyczą wszystkich 14 stron.
