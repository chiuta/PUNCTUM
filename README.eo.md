# PUNCTUM

_atlaso de punktaj terapioj: akupunkturo, akupremado, moksoterapio, vakuumaj tasoj, orelterapio, refleksologio kaj pli_

**Versio 2.5 · Lasta ĝisdatigo: 2026-11-22**

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

PUNCTUM estas **HTML-aplikaĵo en unu dosiero**, kiu funkcias **senrete** — sen konto, sen spurado, sen serviloj. Malfermu `punctum.html` en iu ajn retumilo.

## Kion ĝi enhavas

- **410 punktoj** sur 14 meridianoj plus ekstraj punktoj, kun loko, efikoj, singardoj, signifo de la nomo kaj kontrolstato (teksto de la OMS / ≥2 fontoj / nekontrolita)
- **60 variantoj** (akupunkturo, akupremado, moksoterapio, vakuumaj tasoj, gua ŝa, lasero, TENS, orelterapio, refleksologio, ŝiacuo, tujno, kontestataj praktikoj) kun paŝoj, daŭro, sekureco kaj honesta nivelo de pruvoj
- **Interagaj SVG-mapoj** (korpo, mano, piedo, orelo) kun filtrilo de meridianoj kaj serĉo laŭ kodo
- **Indekso de statoj** (60) kun alarmsignoj, punktoj kaj variantoj; **personaj rutinoj** (kreado, gvidata sesio, presado, eksportado/importado)
- **Kurso** kun 6 niveloj / 24 lecionoj, **kvizo** kun pli ol 200 demandoj, **memorkartoj kun interspaca ripetado** (Leitner), glosaro, gvidilo pri mezurado (cun)
- **8 lingvoj**: ro, en, fr, it, es, pt, de, hu · hela/malhela etoso · subteno por klavaro kaj ekranlegiloj · presado · instalebla **PWA**
- **Akupremado estas la fokuso**: mildaj metodoj montriĝas implicite; pingloj, moksao, vakuumaj tasoj kaj sangeltiro estas nur informaj, kun avertoj
- **Masaĝo**: 31 kombinoj de samtempe premataj punktoj, 13 regionaj sekvencoj kaj 14 teknikoj, kun tempomezuraj gvidataj sesioj kaj partnera reĝimo (religo kaj STOP)
- **Persona sekureco, loke konservata**: sekureca profilo, kontrolo antaŭ la sesio, „Kie doloras?“, taglibro de taksoj antaŭ/post, plano kun eksporto al kalendaro (.ics), presindaj kartoj, ekzameno de loko sur la mapo, voĉo, alta kontrasto kaj translokigo de datumoj

## Pruvoj kaj sekureco

Ĉi tiu aplikaĵo estas **eduka** kaj ne anstataŭas medicinan diagnozon aŭ traktadon. La niveloj de pruvoj estas montrataj honeste (de „modera“ ĝis „neniu pruvo“); kontestataj praktikoj estas markitaj kiel tiaj. La lokoj de la punktoj sekvas la normon WPRO de la OMS de 2008, sed la plena teksto de la OMS ne povis esti konsultita por ĉiu meridiano; la stato de ĉiu punkto estas montrata en la aplikaĵo kaj resumita sur la paĝo **Referencoj**. Vidu `research/` por la plena kontrolo kaj la asertoj, kiuj restas nekonfirmitaj.

## Uzado

Malfermu `dist/punctum.html` (aŭ servu `dist/pwa/` per HTTPS por instali ĝin kiel aplikaĵon). La progreso (kurso, memorkartoj, rutinoj) estas konservata loke en via retumilo.

## Evoluigo

La modula fontkodo troviĝas en `src/`; `python3 build.py` kunmetas la unuopan dosieron. Testoj: `NODE_PATH=/opt/npm-tools/node_modules node tests/run.js dist/punctum.html` (vidoj, integreco de datumoj, lingvoj, simia testo), `tests/a11y.js`, `tests/i18n_cov.js`. PWA: `node tools/make_pwa.js <version>`.

## Licenco kaj subteno

MIT-licenco · © 2026 Alexandru-Ionuț Chiuță (Alexio). Se vi ŝatas ĝin, vi povas subteni la projekton: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).
