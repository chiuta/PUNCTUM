# PUNCTUM

_atlas bodových terapií: akupunktúra, akupresúra, moxibúcia, baňkovanie, aurikuloterapia, reflexológia a ďalšie_

**Verzia 2.5 · Posledná aktualizácia: 22. 11. 2026**

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

PUNCTUM je **HTML aplikácia v jedinom súbore**, ktorá funguje **offline** — bez účtu, bez sledovania, bez serverov. Otvorte `punctum.html` v ľubovoľnom prehliadači.

## Čo obsahuje

- **410 bodov** na 14 meridiánoch plus mimoriadne body, s umiestnením, účinkami, upozorneniami, významom názvu a stavom overenia (text WHO / ≥2 zdroje / neoverené)
- **60 variantov** (akupunktúra, akupresúra, moxibúcia, baňkovanie, guasha, laser, TENS, aurikulárna terapia, reflexológia, šiatsu, tuina, kontroverzné praktiky) s postupmi, trvaním, bezpečnosťou a úprimnou úrovňou dôkazov
- **Interaktívne SVG mapy** (telo, ruka, chodidlo, ucho) s filtrom meridiánov a vyhľadávaním podľa kódu
- **Register stavov** (60) s varovnými príznakmi, bodmi a variantmi; **osobné rutiny** (tvorba, vedená relácia, tlač, export/import)
- **Kurz** so 6 úrovňami / 24 lekciami, **kvíz** s viac ako 200 otázkami, **kartičky s rozloženým opakovaním** (Leitner), slovník, sprievodca meraním (cun)
- **8 jazykov**: ro, en, fr, it, es, pt, de, hu · svetlá/tmavá téma · podpora klávesnice a čítačiek obrazovky · tlač · inštalovateľná **PWA**
- **Dôraz je na akupresúre**: štandardne sa zobrazujú jemné metódy; ihly, moxa, baňkovanie a púšťanie krvi sú uvedené len informatívne, s upozorneniami
- **Masáž**: 31 kombinácií bodov stláčaných súčasne, 13 regionálnych sekvencií a 14 techník, s časovanými vedenými reláciami a partnerským režimom (spätná väzba a STOP)
- **Osobná bezpečnosť, uložená lokálne**: bezpečnostný profil, kontrola pred reláciou, „Kde vás bolí?“, denník hodnotenia pred/po, plán s exportom do kalendára (.ics), tlačiteľné kartičky, skúšanie umiestnenia na mape, hlas, vysoký kontrast a prenos údajov

## Dôkazy a bezpečnosť

Táto aplikácia je **vzdelávacia** a nenahrádza lekársku diagnostiku ani liečbu. Úrovne dôkazov sú uvedené úprimne (od „stredných“ po „žiadne dôkazy“); kontroverzné praktiky sú ako také označené. Umiestnenie bodov vychádza zo štandardu WHO WPRO z roku 2008, no úplný text WHO sa nepodarilo preskúmať pre každý meridián; stav každého bodu je zobrazený v aplikácii a zhrnutý na stránke **Referencie**. Úplný audit a tvrdenia, ktoré zostávajú nepotvrdené, nájdete v `research/`.

## Použitie

Otvorte `dist/punctum.html` (alebo sprístupnite `dist/pwa/` cez HTTPS, aby ste ju mohli nainštalovať ako aplikáciu). Pokrok (kurz, kartičky, rutiny) sa ukladá lokálne vo vašom prehliadači.

## Vývoj

Modulárny zdrojový kód je v `src/`; `python3 build.py` zostaví jediný súbor. Testy: `NODE_PATH=/opt/npm-tools/node_modules node tests/run.js dist/punctum.html` (zobrazenia, integrita údajov, jazyky, opičí test), `tests/a11y.js`, `tests/i18n_cov.js`. PWA: `node tools/make_pwa.js <version>`.

## Licencia a podpora

Licencia MIT · © 2026 Alexandru-Ionuț Chiuță (Alexio). Ak sa vám páči, môžete projekt podporiť: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).
