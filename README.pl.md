# PUNCTUM

_atlas terapii punktowych: akupunktura, akupresura, moksa, bańki, terapia uszna (aurikuloterapia), refleksologia i inne_

**Wersja 2.5 · Ostatnia aktualizacja: 22.11.2026**

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

PUNCTUM to **aplikacja HTML w jednym pliku**, która działa **offline** — bez konta, bez śledzenia, bez serwerów. Otwórz `punctum.html` w dowolnej przeglądarce.

## Co zawiera

- **410 punktów** na 14 meridianach oraz punkty dodatkowe, z lokalizacją, działaniem, przeciwwskazaniami, znaczeniem nazwy i statusem weryfikacji (tekst WHO / ≥2 źródła / niezweryfikowane)
- **60 wariantów** (akupunktura, akupresura, moksa, bańki, gua sha, laser, TENS, terapia uszna, refleksologia, shiatsu, tuina, praktyki kontrowersyjne) z krokami, czasem trwania, bezpieczeństwem i rzetelnym poziomem dowodów
- **Interaktywne mapy SVG** (ciało, dłoń, stopa, ucho) z filtrem meridianów i wyszukiwaniem po kodzie
- **Indeks schorzeń** (60) z objawami alarmowymi, punktami i wariantami; **osobiste rutyny** (tworzenie, sesja z przewodnikiem, drukowanie, eksport/import)
- **Kurs** z 6 poziomami / 24 lekcjami, **quiz** z ponad 200 pytaniami, **fiszki z powtórkami rozłożonymi w czasie** (Leitner), słowniczek, przewodnik po pomiarach (cun)
- **8 języków**: ro, en, fr, it, es, pt, de, hu · jasny/ciemny motyw · obsługa klawiatury i czytników ekranu · drukowanie · instalowalna **PWA**
- **Akupresura jest w centrum uwagi**: domyślnie pokazywane są łagodne metody; igły, moksa, bańki i upuszczanie krwi mają charakter wyłącznie informacyjny i opatrzone są ostrzeżeniami
- **Masaż**: 31 kombinacji punktów uciskanych jednocześnie, 13 sekwencji regionalnych i 14 technik, z odmierzanymi czasowo sesjami z przewodnikiem oraz trybem partnera (opinia zwrotna i STOP)
- **Osobiste bezpieczeństwo, przechowywane lokalnie**: profil bezpieczeństwa, kontrola przed sesją, „Gdzie boli?”, dziennik ocen przed/po, plan z eksportem do kalendarza (.ics), karty do wydruku, egzamin z lokalizacji na mapie, głos, wysoki kontrast i przenoszenie danych

## Dowody i bezpieczeństwo

Ta aplikacja ma charakter **edukacyjny** i nie zastępuje diagnozy ani leczenia medycznego. Poziomy dowodów przedstawiono rzetelnie (od „umiarkowanych” do „braku dowodów”); praktyki kontrowersyjne są oznaczone jako takie. Lokalizacje punktów są zgodne ze standardem WHO WPRO z 2008 roku, ale nie udało się zapoznać z pełnym tekstem WHO dla każdego meridianu; status każdego punktu jest pokazany w aplikacji i podsumowany na stronie **Bibliografia**. Pełny audyt oraz twierdzenia, które pozostają niepotwierdzone, znajdziesz w `research/`.

## Użycie

Otwórz `dist/punctum.html` (lub udostępnij `dist/pwa/` przez HTTPS, aby zainstalować ją jako aplikację). Postępy (kurs, fiszki, rutyny) są zapisywane lokalnie w przeglądarce.

## Rozwój

Modułowy kod źródłowy znajduje się w `src/`; `python3 build.py` składa jeden plik. Testy: `NODE_PATH=/opt/npm-tools/node_modules node tests/run.js dist/punctum.html` (widoki, integralność danych, języki, test małpy), `tests/a11y.js`, `tests/i18n_cov.js`. PWA: `node tools/make_pwa.js <version>`.

## Licencja i wsparcie

Licencja MIT · © 2026 Alexandru-Ionuț Chiuță (Alexio). Jeśli Ci się podoba, możesz wesprzeć projekt: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).
