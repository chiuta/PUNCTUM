# PUNCTUM

_atlas bodových terapií: akupunktura, akupresura, moxování, baňkování, aurikuloterapie, reflexologie a další_

**Verze 2.5 · Poslední aktualizace: 22. 11. 2026**

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

PUNCTUM je **HTML aplikace v jediném souboru**, která funguje **offline** — bez účtu, bez sledování, bez serverů. Otevřete `punctum.html` v libovolném prohlížeči.

## Co obsahuje

- **410 bodů** na 14 meridiánech plus mimořádné body, s umístěním, účinky, upozorněními, významem názvu a stavem ověření (text WHO / ≥2 zdroje / neověřeno)
- **60 variant** (akupunktura, akupresura, moxování, baňkování, guasha, laser, TENS, aurikulární terapie, reflexologie, šiatsu, tuina, kontroverzní praktiky) s postupy, délkou trvání, bezpečností a upřímnou úrovní důkazů
- **Interaktivní SVG mapy** (tělo, ruka, chodidlo, ucho) s filtrem meridiánů a vyhledáváním podle kódu
- **Rejstřík stavů** (60) s varovnými příznaky, body a variantami; **osobní rutiny** (tvorba, vedená relace, tisk, export/import)
- **Kurz** se 6 úrovněmi / 24 lekcemi, **kvíz** s více než 200 otázkami, **kartičky s rozloženým opakováním** (Leitner), slovník, průvodce měřením (cun)
- **8 jazyků**: ro, en, fr, it, es, pt, de, hu · světlé/tmavé téma · podpora klávesnice a čteček obrazovky · tisk · instalovatelná **PWA**
- **Důraz je na akupresuře**: ve výchozím nastavení se zobrazují jemné metody; jehly, moxa, baňkování a pouštění žilou jsou uvedeny pouze pro informaci, s upozorněními
- **Masáž**: 31 kombinací bodů tlačených současně, 13 regionálních sekvencí a 14 technik, s časovanými vedenými relacemi a partnerským režimem (zpětná vazba a STOP)
- **Osobní bezpečnost, uložená lokálně**: bezpečnostní profil, kontrola před relací, „Kde vás bolí?“, deník hodnocení před/po, plán s exportem do kalendáře (.ics), tisknutelné karty, zkoušení umístění na mapě, hlas, vysoký kontrast a přenos dat

## Důkazy a bezpečnost

Tato aplikace je **vzdělávací** a nenahrazuje lékařskou diagnostiku ani léčbu. Úrovně důkazů jsou uvedeny upřímně (od „středních“ po „žádné důkazy“); kontroverzní praktiky jsou jako takové označeny. Umístění bodů vychází ze standardu WHO WPRO z roku 2008, avšak úplný text WHO se nepodařilo prostudovat pro každý meridián; stav každého bodu je zobrazen v aplikaci a shrnut na stránce **Reference**. Úplný audit a tvrzení, která zůstávají nepotvrzena, najdete v `research/`.

## Použití

Otevřete `dist/punctum.html` (nebo zpřístupněte `dist/pwa/` přes HTTPS, abyste jej mohli nainstalovat jako aplikaci). Pokrok (kurz, kartičky, rutiny) se ukládá lokálně ve vašem prohlížeči.

## Vývoj

Modulární zdrojový kód je v `src/`; `python3 build.py` sestaví jediný soubor. Testy: `NODE_PATH=/opt/npm-tools/node_modules node tests/run.js dist/punctum.html` (zobrazení, integrita dat, jazyky, opičí test), `tests/a11y.js`, `tests/i18n_cov.js`. PWA: `node tools/make_pwa.js <version>`.

## Licence a podpora

Licence MIT · © 2026 Alexandru-Ionuț Chiuță (Alexio). Pokud se vám líbí, můžete projekt podpořit: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).
