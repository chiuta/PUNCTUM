# PUNCTUM

_atlas i terapive me pika: akupunkturë, akupresurë, moksibustion, kupingu, terapi aurikulare, refleksologji dhe më shumë_

**Versioni 2.5 · Përditësimi i fundit: 22.11.2026**

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

PUNCTUM është një **aplikacion HTML në një skedar të vetëm** që punon **jashtë linje** — pa llogari, pa gjurmim, pa serverë. Hapeni `punctum.html` në çdo shfletues.

## Çfarë përmban

- **410 pika** në 14 meridianë plus pika shtesë, me vendndodhjen, veprimet, paralajmërimet, kuptimin e emrit dhe një status verifikimi (teksti i OBSH-së / ≥2 burime / e paverifikuar)
- **60 variante** (akupunkturë, akupresurë, moksibustion, kupingu, gua sha, lazer, TENS, aurikulare, refleksologji, shiatsu, tuina, praktika të diskutueshme) me hapa, kohëzgjatje, siguri dhe një nivel të ndershëm provash
- **Harta SVG interaktive** (trupi, dora, këmba, veshi) me filtër meridianësh dhe kërkim sipas kodit
- **Indeksi i gjendjeve** (60) me shenja alarmi, pika dhe variante; **rutina personale** (krijim, seancë e udhëzuar, printim, eksport/import)
- **Kurs** me 6 nivele / 24 mësime, **kuiz** me mbi 200 pyetje, **kartela me përsëritje të ndarë në kohë** (Leitner), fjalor, udhëzues matjeje (cun)
- **8 gjuhë**: ro, en, fr, it, es, pt, de, hu · temë e çelët/e errët · mbështetje për tastierë dhe lexues ekrani · printim · **PWA** e instalueshme
- **Në fokus është akupresura**: metodat e buta shfaqen si parazgjedhje; gjilpërat, moksa, kupingu dhe gjakderdhja jepen vetëm si informacion, me paralajmërime
- **Masazh**: 31 kombinime pikash që shtypen njëkohësisht, 13 sekuenca rajonale dhe 14 teknika, me seanca të udhëzuara me kohëmatës dhe një mënyrë partneri (reagim dhe STOP)
- **Siguria personale, e ruajtur lokalisht**: profil sigurie, kontroll para seancës, «Ku të dhemb?», ditar vlerësimesh para/pas, plan me eksport në kalendar (.ics), karta për printim, provim vendndodhjeje në hartë, zë, kontrast i lartë dhe transferim të dhënash

## Prova dhe siguria

Ky aplikacion është **edukativ** dhe nuk zëvendëson diagnozën ose trajtimin mjekësor. Nivelet e provave shfaqen me ndershmëri (nga «e moderuar» deri te «pa prova»); praktikat e diskutueshme etiketohen si të tilla. Vendndodhjet e pikave ndjekin standardin e OBSH-së WPRO të vitit 2008, por teksti i plotë i OBSH-së nuk mund të konsultohej për çdo meridian; statusi i secilës pikë shfaqet në aplikacion dhe përmblidhet në faqen **Referencat**. Shihni `research/` për auditimin e plotë dhe pohimet që mbeten të pakonfirmuara.

## Përdorimi

Hapeni `dist/punctum.html` (ose shërbejeni `dist/pwa/` mbi HTTPS për ta instaluar si aplikacion). Përparimi (kursi, kartelat, rutinat) ruhet lokalisht në shfletuesin tuaj.

## Zhvillimi

Kodi burimor modular gjendet në `src/`; `python3 build.py` e montoi skedarin e vetëm. Testet: `NODE_PATH=/opt/npm-tools/node_modules node tests/run.js dist/punctum.html` (pamjet, integriteti i të dhënave, gjuhët, testi i majmunit), `tests/a11y.js`, `tests/i18n_cov.js`. PWA: `node tools/make_pwa.js <version>`.

## Licenca dhe mbështetja

Licenca MIT · © 2026 Alexandru-Ionuț Chiuță (Alexio). Nëse ju pëlqen, mund ta mbështesni projektin: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).
