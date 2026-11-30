# PUNCTUM

_atlas therapiarum punctalium: acupunctura, acupressio, moxibustio, cucurbitulae, therapia auricularis, reflexologia et alia_

**Versio 2.5 · Ultima renovatio: a. d. X Kal. Dec. MMXXVI (2026-11-22)**

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

PUNCTUM est **applicatio HTML in uno tabulario** quae **sine retiali nexu** operatur — sine ratione, sine vestigatione, sine servis. Aperi `punctum.html` in quolibet navigatro.

## Quid contineat

- **410 puncta** in 14 meridianis, additis punctis extraordinariis, cum situ, effectibus, cautionibus, significatione nominis et statu verificationis (textus OMS / ≥2 fontes / non verificatum)
- **60 variationes** (acupunctura, acupressio, moxibustio, cucurbitulae, gua sha, laser, TENS, auricularis, reflexologia, shiatsu, tuina, usus controversi) cum gradibus, duratione, securitate et honesto gradu testimoniorum
- **Tabulae SVG interactivae** (corpus, manus, pes, auris) cum filtro meridianorum et inquisitione per codicem
- **Index condicionum** (60) cum signis periculi, punctis et variationibus; **ordines personales** (constructio, sessio ducta, impressio, exportatio/importatio)
- **Cursus** cum 6 gradibus / 24 lectionibus, **quaestionarium** cum plus quam 200 quaestionibus, **tesserae repetitionis intervallatae** (Leitner), glossarium, ductor mensurandi (cun)
- **8 linguae**: ro, en, fr, it, es, pt, de, hu · thema clarum/obscurum · auxilium pro tastatura et lectoribus scaenae · impressio · **PWA** installabilis
- **Acupressio est in primo loco**: modi leves per defectum monstrantur; acus, moxa, cucurbitulae et sanguinis missio solum ad informationem dantur, cum monitis
- **Frictio**: 31 coniunctiones punctorum simul pressorum, 13 series regionales et 14 artes, cum sessionibus ductis ad tempus et modo sociali (responsum et STOP)
- **Securitas personalis, localiter servata**: tabella securitatis, inspectio ante sessionem, «Ubi dolet?», diarium aestimationum ante/post, consilium cum exportatione in kalendarium (.ics), chartulae imprimendae, examen situs in tabula, vox, contrastus altus et translatio datorum

## Testimonia et securitas

Haec applicatio est **educativa** nec diagnosin vel curationem medicam substituit. Gradus testimoniorum sincere monstrantur (a «moderato» ad «nullum testimonium»); usus controversi ut tales notantur. Situs punctorum normam OMS WPRO anni 2008 sequuntur, sed integer textus OMS non pro omni meridiano consuli potuit; status cuiusque puncti in applicatione monstratur et in pagina **Referentiae** summatim exponitur. Vide `research/` pro integra recognitione et affirmationibus quae non confirmatae manent.

## Usus

Aperi `dist/punctum.html` (aut praebe `dist/pwa/` per HTTPS ut tamquam applicatio installetur). Progressus (cursus, tesserae, ordines) localiter in navigatro tuo servatur.

## Evolutio

Fons modularis in `src/` est; `python3 build.py` unum tabularium conficit. Probationes: `NODE_PATH=/opt/npm-tools/node_modules node tests/run.js dist/punctum.html` (conspectus, integritas datorum, linguae, probatio simiae), `tests/a11y.js`, `tests/i18n_cov.js`. PWA: `node tools/make_pwa.js <version>`.

## Licentia et auxilium

Licentia MIT · © 2026 Alexandru-Ionuț Chiuță (Alexio). Si tibi placet, potes incepto favere: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).
