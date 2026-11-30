# PUNCTUM

_atlaso le punktoskere terapiengoro: akupunktura, akupresura, moksibustia, banki, aurikulari terapia, reflexoterapia thaj aver_

**Versia 2.5 · Palutni ammaripen: 2026-11-22**

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

PUNCTUM si jekh **aplikacia ande jekh HTML file** save kerel buti **offline** — bi konto, bi dikhipen pala tute, bi serverja. Putar `punctum.html` ando sako brauzeri.

## So si ande late

- **410 punktura** pe 14 meridijanura thaj extra punktura, save than, buti, dikhipe, o zuralipe le anavesko thaj jekh statuso le dikhipaske (lil le SZO / ≥2 izvora / na dikhlo)
- **60 variantura** (akupunktura, akupresura, moksibustia, banki, gua ša, laser, TENS, aurikulari, reflexoterapia, šiaco, tuina, kontroverzne praktikure) save pašajipe, vriama, sigurantsa thaj jekh čačipnasko nivelo le dokazengoro
- **Interaktivne SVG kartura** (trupo, vast, pjero, kan) save filtri le meridijanengiro thaj rodipe pala kodo
- **Indekso le nasvalipnengoro** (60) save phare simnaura, punktura thaj variantura; **personali rutine** (kerdipe, ghidimo sesia, printaripe, export/import)
- **Kurso** save 6 nivelura / 24 lekcie, **kviz** save maj but sar 200 pučhimata, **flashcardura le spaced-repetition** (Leitner), glosaro, ghidi le ankalaske (cun)
- **8 čhiba**: ro, en, fr, it, es, pt, de, hu · šukar/kalo tema · sprijino pala tastatura thaj ekranesko cititori · printaripe · **PWA** save šaj instalines
- **I akupresura si o centro**: o nežno metodi sikavena pe anglunes; e suve, moksa, e banki thaj o ratovo kiridipe si numaj informacia, save dikhipa
- **Masaži**: 31 kombinacie punkturenge save pherrena ando jekh vriama, 13 regionale sekvencie thaj 14 tehnici, save sesii ghidime pala o časo thaj partnerosko modo (feedback thaj STOP)
- **Personali sigurantsa, ladini lokalno**: profilo le sigurantsake, kontrola angle sesia, „Kaj dukhal?“, žurnalo le punktengoro angla/palal, plano save kalendari (export .ics), kartiče printabile, ispitos le than pe karta, glaso, bari kontrasto thaj transferi le datengoro

## Dokazi thaj sigurantsa

Kadia aplikacia si **educativi** thaj na ačhol o medicinako diagnostiko vaj o sasťaripen. O nivelura le dokazengoro si sikade čačipnasa (taro „moderato“ dži ko „bi dokazi“); e kontroverzne praktike si sikade avrisar. O thana le punkturengere džan pala o standardo SZO WPRO 2008, ama o pherdo lil le SZO či sas šaj te dikhel pala sako meridijano; o statuso sakone punktoskoro si sikado ande aplikacia thaj ramome pe pagina **Referencie**. Dikh `research/` pala o pherdo audito thaj o tvierdipa save ačhon na confirmime.

## Xasnaripen

Putar `dist/punctum.html` (vaj ladžar `dist/pwa/` pe HTTPS te instalines sar aplikacia). O progreso (kurso, flashcardura, rutine) si ladino lokalno ando tiro brauzeri.

## Dezvoltimo

Modulari kodo ande `src/`; `python3 build.py` kerel o jekh file. Testurja: `NODE_PATH=/opt/npm-tools/node_modules node tests/run.js dist/punctum.html` (dikhipa, integriteta le datengiri, čhiba, monkey test), `tests/a11y.js`, `tests/i18n_cov.js`. PWA: `node tools/make_pwa.js <version>`.

## Licenca thaj sprijino

MIT licenca · © 2026 Alexandru-Ionuț Chiuță (Alexio). Te si tut drago, šaj sprijines o proiekto: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).
