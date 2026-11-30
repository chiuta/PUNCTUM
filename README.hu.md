# PUNCTUM

_pontalapú terápiák atlasza: akupunktúra, akupresszúra, moxa, köpölyözés, fülakupunktúra, reflexológia és más_

**Verzió 2.5 · Utolsó frissítés: 2026-11-22**

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · **Magyar** · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

A PUNCTUM egy **egyetlen HTML-fájlból álló alkalmazás**, amely **offline** működik — fiók, nyomkövetés és szerver nélkül. Nyisd meg a `punctum.html` fájlt bármely böngészőben.

## Tartalom

- **410 pont** 14 meridiánon és extra pontok, elhelyezkedéssel, hatásokkal, figyelmeztetésekkel, a név jelentésével és ellenőrzési állapottal (WHO-szöveg / ≥ 2 forrás / ellenőrizetlen)
- **60 változat** (akupunktúra, akupresszúra, moxa, köpölyözés, gua sha, lézer, TENS, fülakupunktúra, reflexológia, shiatsu, tuina, vitatott gyakorlatok) lépésekkel, időtartammal, biztonsággal és őszinte bizonyítékszinttel
- **Interaktív SVG-térképek** (test, kéz, láb, fül) meridiánszűrővel és kódkereséssel
- **60 panaszt tartalmazó index** vészjelekkel, pontokkal és változatokkal; **személyes rutinok** (készítés, vezetett gyakorlás, nyomtatás, export/import)
- **Tanfolyam** 6 szinten / 24 leckével, **kvíz** 200+ kérdéssel, **szókártyák** elosztott ismétléssel (Leitner), szószedet, mérési útmutató (cun)
- **8 nyelv**: ro, en, fr, it, es, pt, de, hu · világos/sötét téma · billentyűzet és képernyőolvasó · nyomtatás · telepíthető **PWA**
- **A fókusz az akupresszúra**: alapértelmezés szerint a gyengéd módszerek láthatók; a tű, a moxa, a köpölyözés és az érvágás csak tájékoztató jellegű, figyelmeztetésekkel
- **Masszázs**: 31 egyszerre nyomott ponttársítás, 13 régiónkénti sorozat és 14 technika, időzített vezetett alkalmakkal és partner móddal (visszajelzés és STOP)
- **Személyes biztonság, helyben tárolva**: biztonsági profil, ellenőrzés az alkalom előtt, „Hol fáj?”, napló előtte/utána pontszámmal, napirend naptár-exporttal (.ics), nyomtatható kártyák, térképes helymeghatározási vizsga, hang, magas kontraszt és adatátvitel

## Bizonyítékok és biztonság

Az alkalmazás **oktatási célú**, nem helyettesíti az orvosi diagnózist vagy kezelést. A bizonyítékszintek őszintén jelennek meg („mérsékelt”-től a „nincs bizonyíték”-ig); a vitatott gyakorlatok megjelölve szerepelnek. A pontok helye a 2008-as WHO WPRO szabványt követi, de a teljes WHO-szöveg nem minden meridiánnál volt elérhető; minden pont állapota látható az appban, és a **Források** oldal összegzi. A teljes auditot és a meg nem erősített állításokat lásd a `research/` mappában.

## Használat

Nyisd meg a `dist/punctum.html` fájlt (vagy szolgáltasd a `dist/pwa/` mappát HTTPS-en az alkalmazásként való telepítéshez). A haladás (tanfolyam, szókártyák, rutinok) helyben, a böngészőben mentődik.

## Fejlesztés

Moduláris forrás a `src/` mappában; a `python3 build.py` állítja össze az egyetlen fájlt. Tesztek: `NODE_PATH=/opt/npm-tools/node_modules node tests/run.js dist/punctum.html`, `tests/a11y.js`, `tests/i18n_cov.js`. PWA: `node tools/make_pwa.js <verzió>`.

## Licenc és támogatás

MIT licenc · © 2026 Alexandru-Ionuț Chiuță (Alexio). A projekt támogatásához: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).
