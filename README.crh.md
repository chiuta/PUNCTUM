# PUNCTUM

_noqta esaslı terapiyalarnıñ atlası: akupunktur, akupressura, moksibustiya, banka, aurikulâr terapiya, refleksologiya ve daa kóp_

**Versiya 2.5 · Soñki yañartuv: 2026-11-22**

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

PUNCTUM — **oflayn** işleyici **bir fayllı HTML programmasıdır** — hesapsız, közetüvsiz, serverlersiz. `punctum.html` faylını er bir brauzerde açıñız.

## Ne ihtiva ete

- 14 meridian ve ilâve noqtalar üzerinde **410 noqta**; yeri, tesirleri, ihtarları, adınıñ manası ve tasdıq vaziyeti (JST metni / ≥2 menba / tasdıqlanmağan) ile
- **60 variant** (akupunktur, akupressura, moksibustiya, banka, gua şa, lazer, TENS, aurikulâr, refleksologiya, şiatsu, tuina, munaqaşalı amelleriyat); adımlar, devamlılıq, emniyet ve dürüst deliller seviyesi ile
- Meridian süzgeçi ve kod qıdıruvlı **interaktiv SVG haritalar** (beden, el, ayaq, qulaq)
- Tehlike alâmetleri, noqtalar ve variantlarnen **vaziyetler fihristi** (60); **şahsiy rutinler** (yaratuv, rehberli seans, basma, ihraç/ithal)
- 6 seviye / 24 dersten ibaret **kurs**, 200'den ziyade sualli **viktorina**, **aralıqlı tekrarlav kartaları** (Leitner), lügat, ölçü rehberi (sun)
- **8 til**: ro, en, fr, it, es, pt, de, hu · açıq/qaranğı tema · klaviatura ve ekran oqucı desteği · basma · quruluvğa yarağan **PWA**
- **Akupressura esas diqqat merkezidir**: yumşaq usullar ög-tanışuv boyunca kösterile; iyneler, moksa, banka ve qan alma ancaq malümat içündir, ihtarlarnen
- **Masaj**: bir vaqıtta basılğan 31 noqta birleşmesi, 13 mıntıqavıy sıra ve 14 teknika; vaqıtlı rehberli seanslar ve şerik rejimi (keri bağ ve STOP) ile
- **Yerli saqlanğan şahsiy emniyet**: emniyet profili, seanstan evel teşkerüv, “Neresi agırıy?”, evel/soñ baa jurnalı, taqvimli plan (.ics ihracı), basılırğa yarağan kartalar, haritada yer imtihanı, ses, yüksek qontrast ve malümat aktarması

## Delil ve emniyet

Bu programma **talim maqsatlıdır** ve tıbbiy teşhis yaki tedavini almaştırmay. Delil seviyeleri dürüstçe kösterile (“orta”dan “delil yoq”qa qadar); munaqaşalı amelleriyat bu türlü işaretlene. Noqta yerleri 2008 JST WPRO standartına uya, amma JST metniniñ tamamına er meridian içün irişmek mümkün olmadı; er noqtanıñ vaziyeti programmada kösterile ve **Menbalar** saifesinde hulâsa etile. Tam denetleme ve tasdıqlanmay qalğan iddialar içün `research/` papkasına baqıñız.

## Qullanuv

`dist/punctum.html` faylını açıñız (yaki programma olaraq quruvı içün `dist/pwa/` papkasını HTTPS üzerinden hızmetke berip). Ilerlev (kurs, kartalar, rutinler) brauzeriñizde yerli olaraq saqlana.

## İnkişaf

Modulyar menba `src/` içinde; `python3 build.py` bir faylnı yıya. Sınavlar: `NODE_PATH=/opt/npm-tools/node_modules node tests/run.js dist/punctum.html` (körünişler, malümat bütünligi, tiller, meymun sınavı), `tests/a11y.js`, `tests/i18n_cov.js`. PWA: `node tools/make_pwa.js <version>`.

## Lisenziya ve destek

MIT Lisenziyası · © 2026 Alexandru-Ionuț Chiuță (Alexio). Beyensañız, projeni destekley bilesiñiz: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).
